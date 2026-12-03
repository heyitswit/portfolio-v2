import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { getAllPosts, SUPPORTED_LANGS, type Lang } from '$lib/utils/blog';

const LIMITS = { article: 4, note: 6 };

export const load: PageServerLoad = async ({ params, url }) => {
	const lang = params.lang as Lang;
	if (!SUPPORTED_LANGS.includes(lang)) throw error(404);

	const all = url.searchParams.get('tout');
	const posts = await getAllPosts(lang);
	const articles = posts.filter((p) => p.kind === 'article');
	const notes = lang === 'fr' ? posts.filter((p) => p.kind === 'note') : [];

	return {
		lang,
		showAll: all === 'articles' || all === 'notes' ? all : null,
		articles: all === 'articles' ? articles : articles.slice(0, LIMITS.article),
		notes: all === 'notes' ? notes : notes.slice(0, LIMITS.note),
		totals: { articles: articles.length, notes: notes.length }
	};
};
