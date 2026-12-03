import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import type { Element, Root } from 'hast';

type Summary = { title: string; extract: string } | null;

const CACHE_FILE = 'node_modules/.cache/wikipedia-previews.json';
const WIKI_LINK = /^https:\/\/(fr|en)\.wikipedia\.org\/wiki\/([^#?]+)/;
const MAX_LENGTH = 240;

let cache: Map<string, Summary> | undefined;

async function loadCache() {
	if (cache) return cache;
	try {
		cache = new Map(Object.entries(JSON.parse(await readFile(CACHE_FILE, 'utf8'))));
	} catch {
		cache = new Map();
	}
	return cache;
}

// Posts are processed in parallel: queue the writes so a slow one never overwrites a newer cache.
let saving = Promise.resolve();
function saveCache() {
	saving = saving.then(async () => {
		await mkdir(dirname(CACHE_FILE), { recursive: true });
		await writeFile(CACHE_FILE, JSON.stringify(Object.fromEntries(cache!), null, '\t'));
	});
	return saving;
}

/** First sentences of the extract, cut at a sentence boundary when possible. */
function shorten(extract: string) {
	if (extract.length <= MAX_LENGTH) return extract;
	const cut = extract.slice(0, MAX_LENGTH);
	const end = cut.lastIndexOf('. ');
	return end > 80 ? cut.slice(0, end + 1) : `${cut.slice(0, cut.lastIndexOf(' '))}…`;
}

async function fetchSummary(lang: string, title: string): Promise<Summary> {
	try {
		const res = await fetch(`https://${lang}.wikipedia.org/api/rest_v1/page/summary/${title}`, {
			headers: { 'User-Agent': 'lycia.dev blog build (https://lycia.dev)' },
			signal: AbortSignal.timeout(5000)
		});
		if (!res.ok) return null;
		const data = await res.json();
		if (data.type !== 'standard' || !data.extract) return null;
		return { title: data.title, extract: shorten(data.extract) };
	} catch {
		return null;
	}
}

function collectLinks(node: Root | Element, out: Element[] = []) {
	for (const child of node.children) {
		if (child.type !== 'element') continue;
		if (child.tagName === 'a' && WIKI_LINK.test(String(child.properties?.href ?? ''))) out.push(child);
		else collectLinks(child, out);
	}
	return out;
}

/**
 * Adds a hover preview to Wikipedia links, using the page summary fetched at build time.
 * Summaries are cached in node_modules/.cache; a failed request leaves the link untouched.
 */
export function rehypeWikipediaPreviews() {
	return async (tree: Root) => {
		const links = collectLinks(tree);
		if (!links.length) return;
		const summaries = await loadCache();
		let changed = false;

		for (const link of links) {
			const [, lang, title] = String(link.properties!.href).match(WIKI_LINK)!;
			const key = `${lang}:${title}`;
			if (!summaries.has(key)) {
				summaries.set(key, await fetchSummary(lang, title));
				changed = true;
			}
			const summary = summaries.get(key);
			if (!summary) continue;

			link.properties!.className = ['wiki'];
			link.children.push({
				type: 'element',
				tagName: 'span',
				properties: { className: ['wiki-preview'], ariaHidden: 'true' },
				children: [
					{ type: 'element', tagName: 'b', properties: {}, children: [{ type: 'text', value: summary.title }] },
					{ type: 'text', value: summary.extract },
					{ type: 'element', tagName: 'span', properties: { className: ['wiki-source'] }, children: [{ type: 'text', value: lang === 'fr' ? 'Wikipédia' : 'Wikipedia' }] }
				]
			});
		}

		if (changed) await saveCache();
	};
}
