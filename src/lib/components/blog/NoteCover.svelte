<script lang="ts">
	import Sparkle from '$lib/components/ui/Sparkle.svelte';

	let { keyword }: { keyword: string } = $props();
</script>

<div class="cover" aria-hidden="true">
	<Sparkle class="cover-star" />
	<code>{keyword}</code>
</div>

<style>
	.cover {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
		aspect-ratio: 16 / 7;
		background-color: var(--code-bg);
		background-image:
			linear-gradient(#1d1d28 1px, transparent 1px),
			linear-gradient(90deg, #1d1d28 1px, transparent 1px);
		background-size: 18px 18px;
	}
	code {
		padding: 0 12px;
		font-family: var(--f-mono);
		font-weight: 500;
		font-size: 1.7rem;
		color: var(--acid);
		text-align: center;
		overflow-wrap: anywhere;
	}
	.cover :global(.cover-star) {
		position: absolute;
		top: 10px;
		right: 10px;
		width: 18px;
		height: 18px;
		fill: var(--peri);
	}
</style>
