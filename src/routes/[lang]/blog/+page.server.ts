import { error } from '@sveltejs/kit';
import type { EntryGenerator, PageServerLoad } from './$types';
import { getAllPosts, SUPPORTED_LANGS, type Lang } from '$lib/utils/blog';

export const entries: EntryGenerator = () => SUPPORTED_LANGS.map((lang) => ({ lang }));

export const load: PageServerLoad = async ({ params }) => {
	const lang = params.lang as Lang;
	if (!SUPPORTED_LANGS.includes(lang)) throw error(404);

	const posts = await getAllPosts(lang);
	return {
		lang,
		articles: posts.filter((p) => p.kind === 'article'),
		notes: lang === 'fr' ? posts.filter((p) => p.kind === 'note') : []
	};
};
