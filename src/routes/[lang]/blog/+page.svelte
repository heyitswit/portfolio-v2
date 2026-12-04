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

<<<<<<< Updated upstream
<div class="min-h-screen bg-[#fcf8f0]">
	<BlogNav
		href="/"
		label={data.lang === 'fr' ? 'Retour au portfolio' : 'Back to portfolio'}
		lang={data.lang}
		altHref={data.lang === 'fr' ? '/en/blog' : '/fr/blog'}
	/>
	<BlogHero lang={data.lang} />
=======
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
>>>>>>> Stashed changes

	<main class="max-w-6xl mx-auto px-5 py-16">
		{#if data.posts.length === 0}
			<div class="text-center py-20">
				<div class="relative mx-auto w-32 h-32 mb-8">
					<div class="w-32 h-32 bg-gradient-to-br from-blue-100 to-pink-100 rounded-full flex items-center justify-center shadow-lg">
						<IconPencil class="w-16 h-16 text-[#8aa3ff]" />
					</div>
					<div class="absolute -top-2 -right-2 w-8 h-8 bg-[#FF88A4] rounded-full flex items-center justify-center shadow-md">
						<span class="text-white font-bold text-sm">!</span>
					</div>
				</div>
				<h2 class="text-3xl font-bold text-[#8aa3ff] mb-6 font-playwrite">
					{data.lang === 'fr' ? 'Bientôt des articles !' : 'Coming soon!'}
				</h2>
				<p class="text-lg text-[#666] mb-8 max-w-md mx-auto leading-relaxed">
					{#if data.lang === 'fr'}
						Je prépare du contenu <strong class="text-[#8aa3ff]">passionnant</strong> pour vous. Revenez bientôt pour découvrir mes articles !
					{:else}
						I'm preparing <strong class="text-[#8aa3ff]">exciting</strong> content for you. Check back soon!
					{/if}
				</p>
				<div class="flex flex-wrap justify-center gap-4">
					<a href="/" class="inline-flex items-center gap-2 bg-[#8aa3ff] hover:bg-[#7290fd] text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 shadow-lg">
						{data.lang === 'fr' ? '← Voir mon portfolio' : '← View my portfolio'}
					</a>
					<a href="/#contact" class="inline-flex items-center gap-2 border-2 border-[#FF88A4] text-[#FF88A4] hover:bg-[#FF88A4] hover:text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105">
						{data.lang === 'fr' ? 'Me contacter' : 'Contact me'}
						<ArrowRight class="w-5 h-5" />
					</a>
				</div>
			</div>
		{:else}
			<div class="mb-12">
				<h2 class="text-3xl md:text-4xl font-bold text-[#8aa3ff] mb-4 font-playwrite text-center md:text-left">
					{data.lang === 'fr' ? 'Articles récents' : 'Recent posts'}
				</h2>
				<p class="text-lg text-[#666] mb-12 text-center md:text-left max-w-2xl">
					{#if data.lang === 'fr'}
						Découvrez mes derniers articles sur le développement web, mes projets et mes réflexions techniques.
					{:else}
						My latest articles on web development, projects and technical insights.
					{/if}
				</p>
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
