import type { RequestHandler } from './$types';
import { getAllPosts, plainTitle } from '$lib/utils/blog';
import { portfolioData as p } from '$lib/stores/portfolio';

export const prerender = true;

const BASE_URL = 'https://lycia.dev';

// https://llmstxt.org
export const GET: RequestHandler = async () => {
	const [fr, en] = await Promise.all([getAllPosts('fr'), getAllPosts('en')]);
	const entry = (lang: string) => (post: { slug: string; title: string; description: string }) =>
		`- [${plainTitle(post.title)}](${BASE_URL}/${lang}/blog/${post.slug}.md): ${post.description}`;

	const text = `# ${p.name}

> ${p.title} à ${p.location}. ${p.tagline}

${p.availability}, ${p.workMode}. Réponse en ${p.responseTime}, note de ${p.maltRating} sur Malt. Contact : ${p.maltUrl} ou ${p.email}.

## Missions

${p.experiences.map((m) => `- **${m.title}**${m.place ? ` (${m.place})` : ''}, ${m.period} : ${m.description}`).join('\n')}

## Services

${p.services.map((s) => `- **${s.title}** : ${s.description}`).join('\n')}

## Outils

${p.tools.map((g) => `- ${g.label} : ${g.items.join(', ')}`).join('\n')}

## Blog (français)

${fr.map(entry('fr')).join('\n')}

## Blog (English)

${en.map(entry('en')).join('\n')}

## Liens

${p.links.map((l) => `- [${l.label}](${l.href})`).join('\n')}
`;

	return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
