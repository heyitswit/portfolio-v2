import { error } from '@sveltejs/kit';
import type { EntryGenerator, PageServerLoad } from './$types';
import { allPostEntries, getAllPosts, getPostMeta, postExists, SUPPORTED_LANGS, type Lang } from '$lib/utils/blog';
import { portfolioData } from '$lib/stores/portfolio';

export const entries: EntryGenerator = allPostEntries;

export const load: PageServerLoad = async ({ params }) => {
	const lang = params.lang as Lang;
	if (!SUPPORTED_LANGS.includes(lang)) throw error(404);
	if (!/^[a-zA-Z0-9-]+$/.test(params.slug)) throw error(404);

	const meta = await getPostMeta(params.slug, lang);
	if (!meta) throw error(404, lang === 'fr' ? 'Article introuvable' : 'Post not found');

	const sameKind = (await getAllPosts(lang)).filter((p) => p.kind === meta.post.kind);
	const index = sameKind.findIndex((p) => p.slug === params.slug);
	const next = sameKind[index + 1] ?? (index > 0 ? sameKind[0] : null);
	const mission = portfolioData.experiences.find((m) => m.id === meta.post.mission) ?? null;

	return {
		lang,
		...meta,
		next: next && { slug: next.slug, title: next.title },
		mission: mission && { id: mission.id, title: mission.title },
		hasTranslation: postExists(params.slug, lang === 'fr' ? 'en' : 'fr')
	};
};
