import { error } from '@sveltejs/kit';
import type { EntryGenerator, RequestHandler } from './$types';
import { postImage } from '$lib/server/og';
import { allPostEntries, getPostMeta, SUPPORTED_LANGS, type Lang } from '$lib/utils/blog';

export const prerender = true;
export const entries: EntryGenerator = allPostEntries;

export const GET: RequestHandler = async ({ params }) => {
	const lang = params.lang as Lang;
	if (!SUPPORTED_LANGS.includes(lang)) throw error(404);
	const meta = await getPostMeta(params.slug, lang);
	if (!meta) throw error(404);

	const { title, kind, readingTime } = meta.post;
	return new Response(await postImage({ title, kind, minutes: readingTime, lang }), {
		headers: { 'Content-Type': 'image/png' }
	});
};
