<script lang="ts">
	import type { BlogPost } from '$lib/types/blog';
	import { formatDate, formatMonth, plainTitle, type Lang } from '$lib/utils/blog';
	import NoteCover from './NoteCover.svelte';
	import Sparkle from '$lib/components/ui/Sparkle.svelte';

	let { post, lang }: { post: BlogPost; lang: Lang } = $props();

	const isNote = $derived(post.kind === 'note');
	const href = $derived(`/${lang}/blog/${post.slug}`);
</script>

<a class="card" class:note={isNote} {href}>
	{#if isNote}
		<NoteCover keyword={post.cover ?? post.tags[0] ?? 'note'} />
	{:else if post.image}
		<img src={post.image} alt="" loading="lazy" />
	{:else}
		<NoteCover keyword={post.tags[0] ?? plainTitle(post.title)} />
	{/if}
	<div class="body">
		<p class="meta">
			<span>{isNote ? formatMonth(post.date, lang) : formatDate(post.date, lang)}</span>
			<Sparkle class="sep" />
			<span>{post.readingTime} min</span>
		</p>
		<h3>{plainTitle(post.title)}</h3>
		<p class="desc">{post.description}</p>
		{#if post.demo}
			<span class="demo">{lang === 'fr' ? 'Démo interactive' : 'Interactive demo'}</span>
		{/if}
	</div>
</a>

<style>
	.card {
		display: flex;
		flex-direction: column;
		min-width: 0;
		background: var(--card);
		border: var(--bw) solid var(--peri);
		box-shadow: var(--sh) var(--sh) 0 var(--shadow);
		transition:
			transform 0.12s,
			box-shadow 0.12s,
			border-color 0.12s;
	}
	.card.note {
		border-color: var(--neutral);
		box-shadow: var(--sh) var(--sh) 0 var(--shadow-dark);
	}
	.card:hover {
		transform: translate(-2px, -2px);
		border-color: var(--peri);
		box-shadow: calc(var(--sh) + 2px) calc(var(--sh) + 2px) 0 var(--shadow);
	}
	img {
		display: block;
		width: 100%;
		aspect-ratio: 16 / 8;
		object-fit: cover;
		object-position: left top;
		border-bottom: var(--bw) solid var(--peri);
		filter: brightness(0.78) saturate(0.9);
		transition: filter 0.2s;
	}
	.card:hover img {
		filter: none;
	}
	.card.note :global(.cover) {
		border-bottom: 2px solid var(--line);
	}
	.body {
		display: flex;
		flex-direction: column;
		gap: 10px;
		padding: 20px 22px 22px;
	}
	.note .body {
		gap: 8px;
		padding: 16px 18px 18px;
	}
	.meta {
		display: flex;
		align-items: center;
		gap: 10px;
		flex-wrap: wrap;
		font-family: var(--f-mono);
		font-size: 0.78rem;
		color: var(--muted);
	}
	.meta :global(.sep) {
		width: 9px;
		height: 9px;
		fill: var(--peri);
	}
	h3 {
		font-family: var(--f-display);
		font-weight: 400;
		font-size: 1.3rem;
		line-height: 1.2;
		transition: color 0.12s;
	}
	.note h3 {
		font-family: var(--f-body);
		font-weight: 700;
		font-size: 1.02rem;
		line-height: 1.3;
	}
	.card:hover h3 {
		color: var(--acid);
	}
	.desc {
		font-size: 0.95rem;
		color: var(--muted);
	}
	.note .desc {
		font-size: 0.9rem;
	}
	.demo {
		align-self: flex-start;
		padding: 1px 8px;
		font-weight: 600;
		font-size: 0.75rem;
		color: var(--acid);
		border: 2px solid var(--acid);
	}
	@media (prefers-reduced-motion: reduce) {
		.card,
		img,
		h3 {
			transition: none;
		}
	}
</style>
