<script lang="ts">
	let { words }: { words: string[] } = $props();

	const line = $derived(words.map((w) => `${w.toUpperCase()} ✦ `).join(''));
</script>

<div class="marquee">
	<div class="track" aria-hidden="true">{line.repeat(4)}</div>
</div>

<style>
	.marquee {
		overflow: hidden;
		white-space: nowrap;
		border-block: var(--bw) solid var(--peri);
		background: var(--acid);
		color: var(--on-acid);
		font-family: var(--f-display);
		font-size: 1rem;
		padding-block: 9px;
	}
	.track {
		display: inline-block;
		animation: slide 60s linear infinite;
	}
	.marquee:hover .track {
		animation-play-state: paused;
	}
	@keyframes slide {
		to {
			transform: translateX(-50%);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.track {
			animation: none;
		}
	}
</style>
