import { error } from '@sveltejs/kit';
import type { EntryGenerator, RequestHandler } from './$types';
import { getAllPosts, plainTitle, SUPPORTED_LANGS, type Lang } from '$lib/utils/blog';

export const prerender = true;
export const entries: EntryGenerator = () => SUPPORTED_LANGS.map((lang) => ({ lang }));

const BASE_URL = 'https://lycia.dev';

const escape = (s: string) =>
	s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: RequestHandler = async ({ params }) => {
	const lang = params.lang as Lang;
	if (!SUPPORTED_LANGS.includes(lang)) throw error(404);

	const posts = await getAllPosts(lang);
	const items = posts
		.map((post) => {
			const url = `${BASE_URL}/${lang}/blog/${post.slug}`;
			return `<item>
	<title>${escape(plainTitle(post.title))}</title>
	<link>${url}</link>
	<guid>${url}</guid>
	<pubDate>${new Date(post.date).toUTCString()}</pubDate>
	<description>${escape(post.description)}</description>
	<category>${post.kind}</category>
</item>`;
		})
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
	<title>${lang === 'fr' ? 'Blog de Lycia Dufour' : "Lycia Dufour's blog"}</title>
	<link>${BASE_URL}/${lang}/blog</link>
	<atom:link href="${BASE_URL}/${lang}/blog/rss.xml" rel="self" type="application/rss+xml" />
	<description>${lang === 'fr' ? 'Articles et notes de développement web' : 'Web development articles'}</description>
	<language>${lang}</language>
${items}
</channel>
</rss>`;

	return new Response(xml, {
		headers: { 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': 'max-age=3600' }
	});
};
