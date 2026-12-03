<script lang="ts">
	import type { PageData } from './$types';
	import SvelteSeo from 'svelte-seo';
	import PostCard from '$lib/components/blog/PostCard.svelte';
	import Rss from '@lucide/svelte/icons/rss';
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';

	let { data }: { data: PageData } = $props();

	const fr = $derived(data.lang === 'fr');
	const url = $derived(`https://lycia.dev/${data.lang}/blog`);
	const title = $derived(fr ? 'Blog de Lycia Dufour' : "Lycia Dufour's blog");
	const description = $derived(
		fr
			? "Articles longs quand je démonte un outil ou un format, notes courtes sur ce que j'apprends en mission."
			: 'Long-form articles where I take apart a tool or a format.'
	);
	const showArticles = $derived(data.showAll !== 'notes');
	const showNotes = $derived(data.showAll !== 'articles' && data.notes.length > 0);
</script>

<SvelteSeo
	{title}
	{description}
	canonical={url}
	openGraph={{ title, description, url, type: 'website', site_name: 'Lycia Dufour' }}
/>

<svelte:head>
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
			<a class="text-link rss" href="/{data.lang}/blog/rss.xml"><Rss size={16} strokeWidth={2.5} />{fr ? 'Flux RSS' : 'RSS feed'}</a>
		</div>
	</header>

	{#if data.showAll}
		<a class="back" href="/{data.lang}/blog"><ArrowLeft size={16} strokeWidth={2.5} />{fr ? 'Tout le blog' : 'Whole blog'}</a>
	{:else if showNotes}
		<nav class="jump" aria-label="Sections">
			<a href="#articles">Articles <span>{data.totals.articles}</span></a>
			<a href="#notes">Notes <span>{data.totals.notes}</span></a>
		</nav>
	{/if}

	{#if showArticles}
		<section id="articles">
			<div class="sec-h">
				<h2 class="section-title">Articles</h2>
				<span>{fr ? 'Analyses longues, en français et en anglais' : 'In-depth write-ups'}</span>
			</div>
			<div class="grid two">
				{#each data.articles as post (post.slug)}
					<PostCard {post} lang={data.lang} />
				{/each}
			</div>
			{#if !data.showAll && data.totals.articles > data.articles.length}
				<a class="text-link more" href="?tout=articles">
					{fr ? 'Tous les articles' : 'All articles'} ({data.totals.articles})
				</a>
			{/if}
		</section>
	{/if}

	{#if showNotes}
		<section id="notes">
			<div class="sec-h">
				<h2 class="section-title">Notes</h2>
				<span>Courtes, en français</span>
			</div>
			<div class="grid three">
				{#each data.notes as post (post.slug)}
					<PostCard {post} lang={data.lang} />
				{/each}
			</div>
			{#if !data.showAll && data.totals.notes > data.notes.length}
				<a class="text-link more" href="?tout=notes">Toutes les notes ({data.totals.notes})</a>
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
	.back {
		padding: 6px 14px;
		font-weight: 600;
		font-size: 0.9rem;
		color: var(--muted);
		border: 2px solid var(--line);
	}
	.jump a:hover,
	.back:hover {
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
	.back {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		margin-bottom: 36px;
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
		align-self: flex-start;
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
