<script lang="ts">
	import { page } from '$app/stores';
	import { portfolioData } from '$lib/stores/portfolio';
	import Sparkle from './Sparkle.svelte';

	const onBlog = $derived($page.url.pathname.includes('/blog'));
</script>

<header class="wrap">
	<nav class="nav" aria-label="Navigation principale">
		<a class="logo" href="/"><Sparkle class="logo-star" />{portfolioData.name}</a>
		<div class="links">
			<a class="hide-sm" href="/#missions">Missions</a>
			<a class="hide-sm" class:on={onBlog} href="/fr/blog">Blog</a>
			<a class="hide-sm" href="/#contact">Contact</a>
			<a class="btn sm" href={portfolioData.maltUrl} target="_blank" rel="noopener">Malt</a>
		</div>
	</nav>
</header>

<style>
	.nav {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 16px;
		padding-block: 22px;
		flex-wrap: wrap;
	}
	.logo {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		font-family: var(--f-display);
		font-size: 1.15rem;
	}
	.logo :global(.logo-star) {
		width: 22px;
		height: 22px;
		fill: var(--acid);
	}
	.links {
		display: flex;
		gap: 22px;
		align-items: center;
		font-weight: 600;
		font-size: 0.95rem;
	}
	.hide-sm {
		color: var(--muted);
	}
	.hide-sm:hover,
	.on {
		color: var(--ink);
	}
	.on {
		box-shadow: inset 0 -3px 0 var(--acid);
	}
	@media (max-width: 760px) {
		.hide-sm:not(.on) {
			display: none;
		}
	}
</style>
