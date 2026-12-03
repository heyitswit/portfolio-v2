import type { Element, ElementContent, Root, RootContent, Text } from 'hast';

type Parent = Root | Element;
type MdFile = { filename?: string; data?: { fm?: Record<string, unknown> } };

const text = (value: string): Text => ({ type: 'text', value });
const el = (tagName: string, properties: Element['properties'], children: ElementContent[]): Element => ({
	type: 'element',
	tagName,
	properties,
	children
});

/** Depth-first walk over elements; returning false from `fn` removes the node. */
function visitElements(node: Parent, fn: (el: Element) => boolean | void) {
	for (let i = 0; i < node.children.length; i++) {
		const child = node.children[i];
		if (child.type !== 'element') continue;
		if (fn(child) === false) {
			node.children.splice(i--, 1);
			continue;
		}
		visitElements(child, fn);
	}
}

const langOf = (file: MdFile) => (file.filename?.replace(/\\/g, '/').endsWith('/en.md') ? 'en' : 'fr');

/** The page renders the title itself. */
export function rehypeDropH1() {
	return (tree: Root) => visitElements(tree, (node) => node.tagName !== 'h1');
}

const CALLOUTS = {
	NOTE: { fr: 'Note', en: 'Note', cls: 'note' },
	TIP: { fr: 'Astuce', en: 'Tip', cls: 'note' },
	WARNING: { fr: 'Attention', en: 'Warning', cls: 'warn' }
} as const;

/** GitHub-style `> [!NOTE]` blockquotes. */
export function rehypeCallouts() {
	return (tree: Root, file: MdFile) => {
		const lang = langOf(file);
		visitElements(tree, (node) => {
			if (node.tagName !== 'blockquote') return;
			const first = node.children.find((c): c is Element => c.type === 'element' && c.tagName === 'p');
			const head = first?.children[0];
			const match = head?.type === 'text' ? head.value.match(/^\[!(NOTE|TIP|WARNING)\]\s*/) : null;
			if (!head || head.type !== 'text' || !match) return;
			const kind = CALLOUTS[match[1] as keyof typeof CALLOUTS];
			head.value = head.value.slice(match[0].length);
			node.tagName = 'aside';
			node.properties = { className: ['callout', kind.cls] };
			node.children.unshift(el('p', { className: ['callout-title'] }, [text(kind[lang])]));
		});
	};
}

const NO_GLOSSARY = new Set(['a', 'code', 'pre', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'button']);
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Wraps the first occurrence of each term from the `glossary` frontmatter. */
export function rehypeGlossary() {
	return (tree: Root, file: MdFile) => {
		const terms = file.data?.fm?.glossary as Record<string, string> | undefined;
		if (!terms || !Object.keys(terms).length) return;

		const pending = new Map(Object.entries(terms).map(([term, def]) => [term.toLowerCase(), def]));
		const pattern = new RegExp(
			`(^|[^\\p{L}\\p{N}_-])(${Object.keys(terms).map(escapeRe).join('|')})(?=$|[^\\p{L}\\p{N}_-])`,
			'iu'
		);

		const walk = (node: Parent) => {
			for (let i = 0; i < node.children.length && pending.size; i++) {
				const child: RootContent = node.children[i];
				if (child.type === 'element') {
					if (!NO_GLOSSARY.has(child.tagName)) walk(child);
					continue;
				}
				if (child.type !== 'text') continue;
				const m = child.value.match(pattern);
				const def = m && pending.get(m[2].toLowerCase());
				if (!m || m.index === undefined || !def) continue;
				pending.delete(m[2].toLowerCase());

				const start = m.index + m[1].length;
				const end = start + m[2].length;
				const term = el('span', { className: ['term'], tabIndex: 0 }, [
					text(child.value.slice(start, end)),
					el('span', { className: ['term-def'], role: 'tooltip' }, [text(def)])
				]);
				(node.children as ElementContent[]).splice(
					i,
					1,
					text(child.value.slice(0, start)),
					term,
					text(child.value.slice(end))
				);
				i++;
			}
		};
		walk(tree);
	};
}
