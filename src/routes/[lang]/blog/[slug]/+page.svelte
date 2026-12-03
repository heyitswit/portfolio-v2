<script lang="ts">
	import { onMount } from 'svelte';
	import mediumZoom from 'medium-zoom';
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import ChevronDown from '@lucide/svelte/icons/chevron-down';
	import Link from '@lucide/svelte/icons/link';
	import FileText from '@lucide/svelte/icons/file-text';
	import Check from '@lucide/svelte/icons/check';
	import Sparkle from '$lib/components/ui/Sparkle.svelte';
	import SvelteSeo from 'svelte-seo';
	import type { PageData } from './$types';
	import type { Comfort } from '$lib/types/blog';
	import { formatDate, plainTitle } from '$lib/utils/blog';
	import { portfolioData } from '$lib/stores/portfolio';
	import Toc from '$lib/components/blog/Toc.svelte';
	import ReadingComfort from '$lib/components/blog/ReadingComfort.svelte';

	let { data }: { data: PageData } = $props();

	const BASE_URL = 'https://lycia.dev';
	const fr = $derived(data.lang === 'fr');
	const post = $derived(data.post);
	const url = $derived(`${BASE_URL}/${data.lang}/blog/${post.slug}`);
	const otherLang = $derived(fr ? 'en' : 'fr');
	const titleParts = $derived(post.title.split('`'));
	const ogImage = $derived(`${BASE_URL}/og/${data.lang}/${post.slug}.png`);

	let comfort: Comfort = $state({ size: 'm', space: 'normal', contrast: 'normal' });
	let body: HTMLElement;
	let copied = $state<'link' | 'markdown' | null>(null);

	async function copy(textToCopy: string) {
		try {
			await navigator.clipboard.writeText(textToCopy);
			return true;
		} catch {
			return false;
		}
	}

	async function copyAs(kind: 'link' | 'markdown') {
		const text = kind === 'link' ? url : await (await fetch(`/${data.lang}/blog/${post.slug}.md`)).text();
		if (await copy(text)) {
			copied = kind;
			setTimeout(() => (copied = null), 1800);
		}
	}

	const copyLabel = $derived(fr ? 'Copier' : 'Copy');

	// Runs again on client-side navigation between posts or languages.
	$effect(() => {
		void data.content;
		const label = copyLabel;
		body.querySelectorAll('.code-copy').forEach((b) => (b.textContent = label));
		const zoom = mediumZoom(body.querySelectorAll('img'), { margin: 24, background: 'rgba(16, 16, 22, 0.92)' });
		return () => zoom.detach();
	});

	onMount(() => {
		const onClick = async (e: MouseEvent) => {
			const button = (e.target as HTMLElement).closest<HTMLButtonElement>('.code-copy');
			if (!button) return;
			const code = button.closest('.code')?.querySelector('pre')?.innerText ?? '';
			const ok = await copy(code);
			button.textContent = ok ? (fr ? 'Copié' : 'Copied') : fr ? 'Échec' : 'Failed';
			setTimeout(() => (button.textContent = copyLabel), 1500);
		};
		body.addEventListener('click', onClick);
		return () => body.removeEventListener('click', onClick);
	});
</script>

<SvelteSeo
	title="{plainTitle(post.title)} | Lycia Dufour"
	description={post.description}
	canonical={url}
	openGraph={{
		title: plainTitle(post.title),
		description: post.description,
		url,
		type: 'article',
		images: [{ url: ogImage, width: 1200, height: 630, alt: plainTitle(post.title) }],
		site_name: 'Lycia Dufour',
		article: { published_time: post.date, author: ['Lycia Dufour'], tag: post.tags }
	}}
	twitter={{
		card: 'summary_large_image',
		title: plainTitle(post.title),
		description: post.description,
		image: ogImage
	}}
	jsonLd={{
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		headline: plainTitle(post.title),
		description: post.description,
		author: { '@type': 'Person', name: 'Lycia Dufour', url: BASE_URL },
		datePublished: post.date,
		inLanguage: data.lang,
		keywords: post.tags.join(', '),
		image: ogImage
	}}
/>

<svelte:head>
	<meta property="og:image" content={ogImage} />
	<meta name="twitter:label1" content={fr ? 'Temps de lecture' : 'Reading time'} />
	<meta name="twitter:data1" content="{post.readingTime} min" />
	<link rel="alternate" hreflang={data.lang} href={url} />
	<link rel="alternate" type="text/markdown" href="/{data.lang}/blog/{post.slug}.md" />
	{#if data.hasTranslation}
		<link rel="alternate" hreflang={otherLang} href="{BASE_URL}/{otherLang}/blog/{post.slug}" />
	{/if}
</svelte:head>

<main class="wrap">
	<header class="head">
		<div class="crumbs">
			<a class="back" href="/{data.lang}/blog"><ArrowLeft size={16} strokeWidth={2.5} />Blog</a>
			<span class="when">
				{formatDate(post.date, data.lang)}
				<Sparkle class="sep" />
				{post.readingTime} min {fr ? 'de lecture' : 'read'}
			</span>
			{#if data.hasTranslation}
				<nav class="lang" aria-label={fr ? 'Langue' : 'Language'}>
					<a href="/fr/blog/{post.slug}" class:on={fr} hreflang="fr">FR</a>
					<a href="/en/blog/{post.slug}" class:on={!fr} hreflang="en">EN</a>
				</nav>
			{/if}
		</div>

		<h1>
			{#each titleParts as part, i}{#if i % 2}<code>{part}</code>{:else}{part}{/if}{/each}
		</h1>
		<p class="desc">{post.description}</p>

		<div class="tags">
			{#each post.tags.slice(0, 4) as tag}
				<span class="tag">{tag}</span>
			{/each}
		</div>

		<div class="tools">
			{#if post.writtenWith}
				<span class="written">{fr ? 'Écrit avec' : 'Written with'} {post.writtenWith}</span>
			{/if}
			<ReadingComfort bind:comfort lang={data.lang} />
		</div>

		{#if post.summary?.length}
			<details class="summary" open>
				<summary><ChevronDown class="chev" size={18} strokeWidth={2.5} />{fr ? 'En bref' : 'In short'}</summary>
				<ul>
					{#each post.summary as line}
						<li>{line}</li>
					{/each}
				</ul>
			</details>
		{/if}
	</header>

	<div class="layout" class:no-toc={data.headings.length < 2}>
		{#if data.headings.length >= 2}
			<Toc headings={data.headings} label={fr ? 'Sommaire' : 'Contents'} />
		{/if}

		<div>
			<article
				class="post-body"
				bind:this={body}
				data-size={comfort.size}
				data-space={comfort.space}
				data-contrast={comfort.contrast}
			>
				<data.content />
			</article>

			<footer class="end">
				<div class="share">
					<button type="button" class="btn alt sm" onclick={() => copyAs('link')}>
						{#if copied === 'link'}<Check size={16} strokeWidth={2.5} />{:else}<Link size={16} strokeWidth={2.5} />{/if}
						{copied === 'link' ? (fr ? 'Lien copié' : 'Link copied') : fr ? 'Copier le lien' : 'Copy link'}
					</button>
					<button type="button" class="btn alt sm" onclick={() => copyAs('markdown')}>
						{#if copied === 'markdown'}<Check size={16} strokeWidth={2.5} />{:else}<FileText size={16} strokeWidth={2.5} />{/if}
						{copied === 'markdown' ? (fr ? 'Markdown copié' : 'Markdown copied') : fr ? 'Copier en markdown' : 'Copy as markdown'}
					</button>
				</div>

				<div class="cta box">
					{#if data.mission}
						<p class="mission">
							{fr ? 'Lié à la mission' : 'Related project'}
							<a href="/#mission-{data.mission.id}">{data.mission.title}</a>
						</p>
					{/if}
					<h2>{fr ? 'Un projet qui demande ce genre de travail ?' : 'Need this kind of work on your project?'}</h2>
					<p>
						{fr
							? 'Intégrer une source de données sans API, reprendre un format mal documenté, fiabiliser un outil existant. Je travaille en freelance via Malt.'
							: 'Integrating data without an API, taking over a poorly documented format, making an existing tool reliable. I freelance through Malt.'}
					</p>
					<a class="btn" href={portfolioData.maltUrl} target="_blank" rel="noopener">
						{fr ? 'Me contacter sur Malt' : 'Contact me on Malt'}
					</a>
				</div>

				{#if data.next}
					<a class="next" href="/{data.lang}/blog/{data.next.slug}">
						<span>{fr ? 'À lire ensuite' : 'Read next'}</span>
						<b>{plainTitle(data.next.title)}</b>
					</a>
				{/if}
			</footer>
		</div>
	</div>
</main>

<style>
	.head {
		display: flex;
		flex-direction: column;
		gap: 16px;
		max-width: 820px;
		padding-block: 36px 40px;
	}
	.crumbs {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 10px 14px;
		font-size: 0.9rem;
		color: var(--muted);
	}
	.back {
		display: inline-flex;
		align-items: center;
		gap: 4px;
		font-weight: 700;
		color: var(--acid);
	}
	.when {
		display: inline-flex;
		align-items: center;
		gap: 10px;
	}
	.when :global(.sep) {
		width: 10px;
		height: 10px;
		fill: var(--peri);
	}
	.lang {
		display: inline-flex;
		margin-left: auto;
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
	h1 {
		font-family: var(--f-display);
		font-weight: 400;
		font-size: clamp(1.9rem, 4.6vw, 3.1rem);
		line-height: 1.08;
		text-wrap: balance;
		overflow-wrap: anywhere;
	}
	h1 code {
		font-family: var(--f-mono);
		font-size: 0.9em;
		color: var(--acid);
	}
	.desc {
		max-width: 62ch;
		font-size: 1.1rem;
		color: var(--muted);
	}
	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		margin-top: 4px;
	}
	.tools {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 14px 24px;
	}
	.written {
		font-family: var(--f-mono);
		font-size: 0.78rem;
		color: var(--acid);
	}
	.summary {
		margin-block: 16px 12px;
		max-width: 68ch;
		padding: 16px 20px;
		border-left: var(--bw) solid var(--acid);
		background: var(--card);
	}
	.summary summary {
		display: flex;
		align-items: center;
		gap: 8px;
		font-family: var(--f-display);
		list-style: none;
		cursor: pointer;
	}
	.summary summary::-webkit-details-marker {
		display: none;
	}
	.summary :global(.chev) {
		color: var(--acid);
		transform: rotate(-90deg);
		transition: transform 0.15s;
	}
	.summary[open] :global(.chev) {
		transform: none;
	}
	.summary ul {
		display: flex;
		flex-direction: column;
		gap: 6px;
		margin-top: 10px;
	}
	.summary li {
		display: flex;
		gap: 10px;
		color: var(--muted);
	}
	.summary li::before {
		content: '';
		flex: none;
		width: 8px;
		height: 8px;
		margin-top: 0.6em;
		background: var(--acid);
	}

	.layout {
		display: grid;
		grid-template-columns: 220px minmax(0, 1fr);
		gap: 56px;
		align-items: start;
	}
	.layout.no-toc {
		grid-template-columns: minmax(0, 1fr);
	}

	.post-body {
		--fs: 18px;
		--lh: 1.75;
		--p-ink: var(--ink);
		display: flex;
		flex-direction: column;
		gap: 1.2em;
		max-width: 68ch;
		min-width: 0;
		font-size: var(--fs);
		line-height: var(--lh);
		color: var(--p-ink);
	}
	.post-body[data-size='s'] {
		--fs: 16px;
	}
	.post-body[data-size='l'] {
		--fs: 20.5px;
	}
	.post-body[data-space='large'] {
		--lh: 2;
	}
	.post-body[data-contrast='soft'] {
		--p-ink: #cfcedc;
	}
	.post-body :global(h2) {
		position: relative;
		margin-top: 1.4em;
		font-family: var(--f-display);
		font-weight: 400;
		font-size: 1.55em;
		line-height: 1.2;
		scroll-margin-top: 24px;
	}
	.post-body :global(h3) {
		margin-top: 0.8em;
		font-weight: 700;
		font-size: 1.15em;
	}
	.post-body :global(.anchor) {
		position: absolute;
		left: -1.1em;
		color: var(--line);
		opacity: 0;
		transition: opacity 0.12s;
	}
	.post-body :global(h2:hover .anchor) {
		opacity: 1;
		color: var(--acid);
	}
	.post-body :global(a:not(.anchor)) {
		box-shadow: inset 0 -2px 0 var(--peri);
	}
	.post-body :global(a:not(.anchor):hover) {
		color: var(--acid);
		box-shadow: inset 0 -2px 0 var(--acid);
	}
	.post-body :global(strong) {
		font-weight: 700;
	}
	.post-body :global(em) {
		font-style: italic;
	}
	.post-body :global(:not(pre) > code) {
		padding: 1px 5px;
		font-family: var(--f-mono);
		font-size: 0.86em;
		background: #2a2a38;
	}
	.post-body :global(ul),
	.post-body :global(ol) {
		display: flex;
		flex-direction: column;
		gap: 0.4em;
		padding-left: 1.3em;
	}
	.post-body :global(ul) {
		list-style: square;
	}
	.post-body :global(ol) {
		list-style: decimal;
	}
	.post-body :global(li::marker) {
		color: var(--acid);
	}
	.post-body :global(hr) {
		border: 0;
		border-top: 2px solid var(--line);
	}
	.post-body :global(img) {
		max-width: 100%;
		height: auto;
		border: 2px solid var(--line);
		filter: brightness(0.88);
		transition: filter 0.2s;
	}
	.post-body :global(img:hover) {
		filter: none;
	}
	.post-body :global(table) {
		display: block;
		overflow-x: auto;
		border-collapse: collapse;
		font-size: 0.92em;
	}
	.post-body :global(th),
	.post-body :global(td) {
		padding: 8px 12px;
		text-align: left;
		border: 2px solid var(--line);
	}
	.post-body :global(blockquote) {
		padding-left: 16px;
		color: var(--muted);
		border-left: var(--bw) solid var(--line);
	}

	.post-body :global(.code) {
		font-size: 0.82rem;
		background: var(--code-bg);
		border: 2px solid var(--line);
	}
	.post-body :global(.code-h) {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 4px 4px 4px 12px;
		font-family: var(--f-mono);
		font-size: 0.76rem;
		color: var(--muted);
		border-bottom: 2px solid var(--line);
	}
	.post-body :global(.code-copy) {
		padding: 2px 10px;
		font: 600 0.76rem var(--f-body);
		color: var(--ink);
		background: transparent;
		border: 2px solid var(--line);
		cursor: pointer;
	}
	.post-body :global(.code-copy:hover) {
		color: var(--acid);
		border-color: var(--acid);
	}
	.post-body :global(pre.shiki) {
		margin: 0;
		padding: 14px 0;
		overflow-x: auto;
		font-family: var(--f-mono);
		line-height: 1.65;
		background: transparent !important;
	}
	.post-body :global(pre.shiki .line) {
		display: inline-block;
		min-width: 100%;
		padding: 0 16px;
	}
	.post-body :global(pre.shiki .line.hl) {
		background: rgba(169, 219, 28, 0.12);
		box-shadow: inset 3px 0 0 var(--acid);
	}

	.post-body :global(.callout) {
		display: flex;
		flex-direction: column;
		gap: 6px;
		padding: 16px 18px;
		font-size: 0.95em;
		background: var(--card);
		border: var(--bw) solid var(--peri);
		box-shadow: 4px 4px 0 var(--shadow);
	}
	.post-body :global(.callout.warn) {
		border-color: var(--acid);
		box-shadow: 4px 4px 0 #4a600f;
	}
	.post-body :global(.callout-title) {
		font-family: var(--f-display);
	}

	.post-body :global(a.wiki) {
		position: relative;
	}
	.post-body :global(.wiki-preview) {
		position: absolute;
		left: 0;
		bottom: calc(100% + 10px);
		z-index: 5;
		display: flex;
		flex-direction: column;
		gap: 6px;
		width: min(340px, 80vw);
		padding: 12px 14px;
		font-size: 0.85rem;
		font-weight: 400;
		font-style: normal;
		line-height: 1.5;
		color: var(--muted);
		background: var(--card);
		border: 2px solid var(--peri);
		box-shadow: 4px 4px 0 var(--shadow);
		visibility: hidden;
		opacity: 0;
		pointer-events: none;
		transition:
			opacity 0.15s,
			visibility 0.15s;
	}
	.post-body :global(.wiki-preview b) {
		font-family: var(--f-display);
		font-weight: 400;
		color: var(--ink);
	}
	.post-body :global(.wiki-source) {
		font-family: var(--f-mono);
		font-size: 0.72rem;
		color: var(--peri);
	}
	@media (hover: hover) {
		.post-body :global(a.wiki:hover .wiki-preview),
		.post-body :global(a.wiki:focus-visible .wiki-preview) {
			visibility: visible;
			opacity: 1;
			transition-delay: 0.35s;
		}
	}
	.post-body :global(.term) {
		position: relative;
		text-decoration: underline dotted var(--peri) 2px;
		text-underline-offset: 4px;
		cursor: help;
	}
	.post-body :global(.term-def) {
		position: absolute;
		left: 50%;
		bottom: calc(100% + 10px);
		z-index: 5;
		width: max-content;
		max-width: min(320px, 80vw);
		padding: 10px 12px;
		font-size: 0.85rem;
		line-height: 1.45;
		color: var(--ink);
		background: var(--card);
		border: 2px solid var(--peri);
		box-shadow: 4px 4px 0 var(--shadow);
		transform: translateX(-50%);
		visibility: hidden;
		opacity: 0;
		transition: opacity 0.12s;
	}
	.post-body :global(.term:hover .term-def),
	.post-body :global(.term:focus .term-def) {
		visibility: visible;
		opacity: 1;
	}

	.end {
		display: flex;
		flex-direction: column;
		gap: 26px;
		max-width: 68ch;
		margin-top: 48px;
	}
	.share {
		display: flex;
		flex-wrap: wrap;
		gap: 14px;
	}
	.cta {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 12px;
		padding: 24px;
		border-color: var(--acid);
	}
	.cta h2 {
		font-family: var(--f-display);
		font-weight: 400;
		font-size: 1.35rem;
		line-height: 1.2;
	}
	.cta p {
		color: var(--muted);
	}
	.mission a {
		font-weight: 700;
		color: var(--acid);
	}
	.next {
		display: flex;
		flex-direction: column;
		gap: 2px;
		padding-block: 16px;
		border-block: 2px solid var(--line);
	}
	.next span {
		font-size: 0.85rem;
		color: var(--muted);
	}
	.next:hover b {
		color: var(--acid);
	}

	@media (max-width: 900px) {
		.layout {
			grid-template-columns: minmax(0, 1fr);
			gap: 24px;
		}
		.post-body :global(.anchor) {
			display: none;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.post-body :global(img),
		.post-body :global(.term-def),
		.post-body :global(.wiki-preview) {
			transition: none;
		}
	}
</style>
