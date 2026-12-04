import adapter from '@sveltejs/adapter-netlify';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { mdsvex } from 'mdsvex';
import { createHighlighter } from 'shiki';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import { rehypeCallouts, rehypeDropH1, rehypeGlossary } from './src/lib/markdown/rehype.ts';
import { rehypeWikipediaPreviews } from './src/lib/markdown/wikipedia.ts';

const highlighter = await createHighlighter({
	themes: ['github-dark'],
	langs: ['javascript', 'typescript', 'html', 'css', 'svelte', 'bash', 'json', 'go']
});

const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

// Code fence meta, e.g. ```ts title="resolve.ts" {2,5-7}
function parseMeta(meta = '') {
	const title = meta.match(/title="([^"]+)"/)?.[1];
	const lines = new Set();
	for (const part of meta.match(/\{([\d,\s-]+)\}/)?.[1].split(',') ?? []) {
		const [a, b = a] = part.trim().split('-').map(Number);
		for (let n = a; n <= b; n++) lines.add(n);
	}
	return { title, lines };
}

function highlight(code, lang, meta) {
	const { title, lines } = parseMeta(meta ?? '');
	const html = highlighter.codeToHtml(code, {
		lang: lang || 'text',
		theme: 'github-dark',
		transformers: [
			{
				line(node, n) {
					if (lines.has(n)) this.addClassToHast(node, 'hl');
				}
			}
		]
	});
	const label = escapeHtml(title ?? lang ?? 'texte');
	return `<div class="code"><div class="code-h"><span>${label}</span><button class="code-copy" type="button">Copier</button></div>${html}</div>`
		.replace(/\{/g, '&#123;')
		.replace(/\}/g, '&#125;')
		.replace('tabindex="0"', '');
}

/** @type {import('@sveltejs/kit').Config} */
const config = {
	extensions: ['.svelte', '.md'],

	preprocess: [
		vitePreprocess(),
		mdsvex({
			extensions: ['.md'],
			remarkPlugins: [remarkGfm],
			rehypePlugins: [
				rehypeDropH1,
				rehypeCallouts,
				rehypeGlossary,
				rehypeWikipediaPreviews,
				rehypeSlug,
				[
					rehypeAutolinkHeadings,
					{
						behavior: 'prepend',
						properties: { className: ['anchor'], ariaHidden: 'true', tabIndex: -1 },
						content: { type: 'text', value: '#' }
					}
				]
			],
			highlight: { highlighter: highlight }
		})
	],

	kit: {
		adapter: adapter()
	}
};

export default config;
