<script lang="ts">
	import { onMount } from 'svelte';
	import type { Heading } from '$lib/types/blog';

	let { headings, label }: { headings: Heading[]; label: string } = $props();

	let active = $state<string>();
	let open = $state(true);

	onMount(() => {
		open = matchMedia('(min-width: 901px)').matches;
	});

	$effect(() => {
		active = headings[0]?.id;
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) if (entry.isIntersecting) active = entry.target.id;
			},
			{ rootMargin: '-80px 0px -70% 0px' }
		);
		for (const h of headings) {
			const el = document.getElementById(h.id);
			if (el) observer.observe(el);
		}
		return () => observer.disconnect();
	});
</script>

<details class="toc" bind:open>
	<summary>{label}</summary>
	{#each headings as h (h.id)}
		<a href="#{h.id}" class:on={active === h.id}>{h.text}</a>
	{/each}
</details>

<style>
	.toc {
		position: sticky;
		top: 24px;
		display: flex;
		flex-direction: column;
	}
	summary {
		margin-bottom: 8px;
		font-family: var(--f-display);
		font-size: 0.95rem;
		list-style: none;
		cursor: default;
	}
	summary::-webkit-details-marker {
		display: none;
	}
	a {
		display: block;
		padding: 5px 0 5px 12px;
		font-size: 0.9rem;
		line-height: 1.35;
		color: var(--muted);
		border-left: 3px solid var(--line);
	}
	a:hover {
		color: var(--ink);
	}
	a.on {
		font-weight: 600;
		color: var(--ink);
		border-left-color: var(--acid);
	}
	@media (max-width: 900px) {
		.toc {
			position: static;
			padding: 12px 14px;
			border: 2px solid var(--line);
		}
		summary {
			margin: 0;
			cursor: pointer;
		}
		.toc[open] summary {
			margin-bottom: 8px;
		}
	}
</style>
