<script lang="ts">
	import type { PageData } from './$types';
	import SvelteSeo from 'svelte-seo';
	import PostCard from '$lib/components/blog/PostCard.svelte';
	import Rss from '@lucide/svelte/icons/rss';
	import ChevronDown from '@lucide/svelte/icons/chevron-down';

	let { data }: { data: PageData } = $props();

	const fr = $derived(data.lang === 'fr');
	const url = $derived(`https://lycia.dev/${data.lang}/blog`);
	const title = $derived(fr ? 'Blog de Lycia Dufour' : "Lycia Dufour's blog");
	const description = $derived(
		fr
			? "Articles longs quand je démonte un outil ou un format, notes courtes sur ce que j'apprends en mission."
			: 'Long-form articles where I take apart a tool or a format.'
	);
	const LIMIT = { articles: 4, notes: 6 };
	let expanded = $state({ articles: false, notes: false });
	const articles = $derived(expanded.articles ? data.articles : data.articles.slice(0, LIMIT.articles));
	const notes = $derived(expanded.notes ? data.notes : data.notes.slice(0, LIMIT.notes));
</script>

<SvelteSeo
	{title}
	{description}
	canonical={url}
	openGraph={{
		title,
		description,
		url,
		type: 'website',
		site_name: 'Lycia Dufour',
		images: [{ url: 'https://lycia.dev/og/home.png', width: 1200, height: 630 }]
	}}
	twitter={{ card: 'summary_large_image', title, description, image: 'https://lycia.dev/og/home.png' }}
/>

<svelte:head>
	<meta property="og:image" content="https://lycia.dev/og/home.png" />
	<link rel="alternate" hreflang="fr" href="https://lycia.dev/fr/blog" />
	<link rel="alternate" hreflang="en" href="https://lycia.dev/en/blog" />
	<link rel="alternate" type="application/rss+xml" title={title} href="/{data.lang}/blog/rss.xml" />
</svelte:head>

<main class="wrap">
	<header class="head">
		<div>
			<h1>Blog</h1>
			<p>{description}</p>
		</div>
		<div class="side">
			<nav class="lang" aria-label={fr ? 'Langue' : 'Language'}>
				<a href="/fr/blog" class:on={fr} hreflang="fr">FR</a>
				<a href="/en/blog" class:on={!fr} hreflang="en">EN</a>
			</nav>
			<a class="text-link rss" href="/{data.lang}/blog/rss.xml" data-sveltekit-reload><Rss size={16} strokeWidth={2.5} />{fr ? 'Flux RSS' : 'RSS feed'}</a>
		</div>
	</header>

	{#if data.notes.length}
		<nav class="jump" aria-label="Sections">
			<a href="#articles">Articles <span>{data.articles.length}</span></a>
			<a href="#notes">Notes <span>{data.notes.length}</span></a>
		</nav>
	{/if}

	<section id="articles">
		<div class="sec-h">
			<h2 class="section-title">Articles</h2>
			<span>{fr ? 'Analyses longues, en français et en anglais' : 'In-depth write-ups'}</span>
		</div>
		<div class="grid two">
			{#each articles as post (post.slug)}
				<PostCard {post} lang={data.lang} />
			{/each}
		</div>
		{#if !expanded.articles && data.articles.length > LIMIT.articles}
			<button class="more" type="button" onclick={() => (expanded.articles = true)}>
				<ChevronDown size={16} strokeWidth={2.5} />
				{fr ? 'Tous les articles' : 'All articles'} ({data.articles.length})
			</button>
		{/if}
	</section>

	{#if data.notes.length}
		<section id="notes">
			<div class="sec-h">
				<h2 class="section-title">Notes</h2>
				<span>Courtes, en français</span>
			</div>
			<div class="grid three">
				{#each notes as post (post.slug)}
					<PostCard {post} lang={data.lang} />
				{/each}
			</div>
			{#if !expanded.notes && data.notes.length > LIMIT.notes}
				<button class="more" type="button" onclick={() => (expanded.notes = true)}>
					<ChevronDown size={16} strokeWidth={2.5} />
					Toutes les notes ({data.notes.length})
				</button>
			{/if}
		</section>
	{/if}
</main>

<style>
	.head {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		gap: 24px;
		flex-wrap: wrap;
		padding-block: 40px 28px;
	}
	h1 {
		font-family: var(--f-display);
		font-weight: 400;
		font-size: clamp(2.4rem, 6vw, 4rem);
		line-height: 1;
	}
	.head p {
		max-width: 52ch;
		margin-top: 14px;
		color: var(--muted);
	}
	.side {
		display: flex;
		align-items: center;
		gap: 20px;
	}
	.lang {
		display: inline-flex;
		border: 2px solid var(--line);
	}
	.lang a {
		padding: 2px 10px;
		font-family: var(--f-mono);
		font-size: 0.78rem;
		color: var(--muted);
	}
	.lang a.on {
		background: var(--peri);
		color: #10101a;
	}
	.jump {
		display: flex;
		gap: 8px;
		margin-bottom: 36px;
	}
	.jump a,
	.more {
		padding: 6px 14px;
		font-weight: 600;
		font-size: 0.9rem;
		color: var(--muted);
		border: 2px solid var(--line);
	}
	.jump a:hover,
	.more:hover {
		color: var(--acid);
		border-color: var(--acid);
	}
	.jump span {
		margin-left: 6px;
		font-family: var(--f-mono);
		font-size: 0.78rem;
	}
	.rss {
		display: inline-flex;
		align-items: center;
		gap: 6px;
	}
	section {
		display: flex;
		flex-direction: column;
		gap: 22px;
		scroll-margin-top: 20px;
	}
	section + section {
		margin-top: 64px;
	}
	.sec-h {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 16px;
		flex-wrap: wrap;
	}
	.sec-h span {
		font-size: 0.95rem;
		color: var(--muted);
	}
	.grid {
		display: grid;
		gap: 24px;
	}
	.two {
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}
	.three {
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 20px;
	}
	.more {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		align-self: flex-start;
		background: transparent;
		cursor: pointer;
	}
	@media (max-width: 900px) {
		.three {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
	@media (max-width: 640px) {
		.two,
		.three {
			grid-template-columns: 1fr;
		}
	}
</style>
