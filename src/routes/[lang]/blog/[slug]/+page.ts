import { error } from '@sveltejs/kit';
import type { Component } from 'svelte';
import type { PageLoad } from './$types';

const posts = import.meta.glob<{ default: Component }>('/src/posts/*/*.md');

// The markdown component is loaded here rather than rendered to HTML on the server,
// so that Svelte components inside articles (demos) hydrate.
export const load: PageLoad = async ({ data, params }) => {
	const importer = posts[`/src/posts/${params.slug}/${params.lang}.md`];
	if (!importer) throw error(404);
	const { default: content } = await importer();
	return { ...data, content };
};
