import type { BlogMetadata, BlogPost, Heading } from '$lib/types/blog';

export type Lang = 'fr' | 'en';
export const SUPPORTED_LANGS: Lang[] = ['fr', 'en'];

export function formatDate(date: string, lang: Lang = 'fr'): string {
	return new Date(date).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-US', {
		year: 'numeric',
		month: 'long',
		day: 'numeric'
	});
}

export function formatMonth(date: string, lang: Lang = 'fr'): string {
	return new Date(date).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-US', {
		year: 'numeric',
		month: 'short'
	});
}

export const plainTitle = (title: string) => title.replace(/`/g, '');

type PostModule = { default: unknown; metadata: BlogMetadata };

const MODULES: Record<Lang, Record<string, PostModule>> = {
	fr: import.meta.glob('/src/posts/*/fr.md', { eager: true }),
	en: import.meta.glob('/src/posts/*/en.md', { eager: true })
};

const pathOf = (slug: string, lang: Lang) => `/src/posts/${slug}/${lang}.md`;
const slugOf = (path: string) => path.split('/').at(-2)!;

async function render(mod: PostModule): Promise<string> {
	const { render } = await import('svelte/server');
	try {
		return render(mod.default as any).body;
	} catch {
		return '';
	}
}

export function readingTime(html: string): number {
	const words = html.replace(/<pre[\s\S]*?<\/pre>/g, ' ').replace(/<[^>]*>/g, ' ').split(/\s+/).filter(Boolean);
	return Math.max(1, Math.round(words.length / 220));
}

export function extractHeadings(html: string): Heading[] {
	return [...html.matchAll(/<h2[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g)].map(([, id, inner]) => ({
		id,
		text: inner
			.replace(/<a[^>]*class="anchor"[\s\S]*?<\/a>/, '')
			.replace(/<[^>]*>/g, '')
			.replace(/&#39;/g, "'")
			.replace(/&quot;/g, '"')
			.replace(/&amp;/g, '&')
			.trim()
	}));
}

export async function getAllPosts(lang: Lang = 'fr'): Promise<BlogPost[]> {
	const posts = await Promise.all(
		Object.entries(MODULES[lang])
			.filter(([, mod]) => mod.metadata?.published)
			.map(async ([path, mod]) => ({
				...mod.metadata,
				slug: slugOf(path),
				kind: mod.metadata.kind ?? 'article',
				readingTime: readingTime(await render(mod))
			}))
	);
	return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function postExists(slug: string, lang: Lang): boolean {
	return !!MODULES[lang][pathOf(slug, lang)]?.metadata?.published;
}

export async function getPostMeta(slug: string, lang: Lang) {
	const mod = MODULES[lang][pathOf(slug, lang)];
	if (!mod?.metadata?.published) return null;
	const html = await render(mod);
	const post: BlogPost = {
		...mod.metadata,
		slug,
		kind: mod.metadata.kind ?? 'article',
		readingTime: readingTime(html)
	};
	return { post, headings: extractHeadings(html) };
}

const RAW: Record<string, string> = import.meta.glob('/src/posts/*/*.md', {
	query: '?raw',
	import: 'default',
	eager: true
});

/** Plain markdown version of a post, for AI assistants and the "copy as markdown" button. */
export function getMarkdown(slug: string, lang: Lang): string | null {
	const mod = MODULES[lang][pathOf(slug, lang)];
	const raw = RAW[pathOf(slug, lang)];
	if (!mod?.metadata?.published || raw === undefined) return null;

	const { title, description, date, glossary } = mod.metadata;
	const url = `https://lycia.dev/${lang}/blog/${slug}`;
	const interactive = lang === 'fr' ? `*Démo interactive disponible sur ${url}*` : `*Interactive demo available at ${url}*`;
	const body = raw
		.replace(/^---[\s\S]*?\n---\n/, '')
		.replace(/<script[\s\S]*?<\/script>\s*/g, '')
		.replace(/<[A-Z][\w.]*[^>]*\/>/g, interactive)
		.replace(/^# .*\n+/m, '')
		.replace(/\]\(\//g, '](https://lycia.dev/')
		.trim();

	const lines = [`# ${plainTitle(title)}`, '', `> ${description}`, '', `${lang === 'fr' ? 'Par' : 'By'} Lycia Dufour, ${date}. ${url}`, '', body];
	if (glossary && Object.keys(glossary).length) {
		lines.push('', lang === 'fr' ? '## Glossaire' : '## Glossary', '');
		for (const [term, def] of Object.entries(glossary)) lines.push(`- **${term}** : ${def}`);
	}
	return lines.join('\n') + '\n';
}

export function allPostEntries() {
	return SUPPORTED_LANGS.flatMap((lang) =>
		Object.entries(MODULES[lang])
			.filter(([, mod]) => mod.metadata?.published)
			.map(([path]) => ({ lang, slug: slugOf(path) }))
	);
}
