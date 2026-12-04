import { error } from '@sveltejs/kit';
import type { EntryGenerator, RequestHandler } from './$types';
import { allPostEntries, getMarkdown, SUPPORTED_LANGS, type Lang } from '$lib/utils/blog';

export const prerender = true;

export const entries: EntryGenerator = allPostEntries;

export const GET: RequestHandler = ({ params }) => {
	const lang = params.lang as Lang;
	if (!SUPPORTED_LANGS.includes(lang)) throw error(404);
	const markdown = getMarkdown(params.slug, lang);
	if (!markdown) throw error(404);
	return new Response(markdown, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
