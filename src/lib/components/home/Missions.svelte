<script lang="ts">
	import type { Experience } from '$lib/types/portfolio';

	let { missions }: { missions: Experience[] } = $props();
</script>

<section class="sec" id="missions">
	<h2 class="section-title">Mes missions récentes</h2>
	<div class="grid">
		{#each missions as m}
			<article class="card" id="mission-{m.id}">
				<div class="top">
					<h3>{m.title}{#if m.place}<span>{m.place}</span>{/if}</h3>
					<span class="tag">{m.tag}</span>
				</div>
				<span class="when">{m.period}</span>
				<p>{m.description}</p>
				{#if m.link}
					<a class="more" href={m.link} target="_blank" rel="noopener">Voir le projet</a>
				{/if}
			</article>
		{/each}
	</div>
</section>

<style>
	.sec {
		display: flex;
		flex-direction: column;
		gap: 26px;
		padding-block: 44px;
		scroll-margin-top: 20px;
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 22px;
	}
	.card {
		scroll-margin-top: 20px;
		display: flex;
		flex-direction: column;
		gap: 10px;
		min-width: 0;
		padding: 20px;
		background: var(--card);
		border: var(--bw) solid var(--neutral);
		box-shadow: var(--sh) var(--sh) 0 var(--shadow-dark);
		transition:
			transform 0.12s,
			box-shadow 0.12s,
			border-color 0.12s;
	}
	.card:hover {
		transform: translate(-2px, -2px);
		border-color: var(--peri);
		box-shadow: calc(var(--sh) + 2px) calc(var(--sh) + 2px) 0 var(--shadow);
	}
	.card:hover h3 {
		color: var(--acid);
	}
	.top {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 10px;
	}
	h3 {
		font-family: var(--f-display);
		font-weight: 400;
		font-size: 1.25rem;
		line-height: 1.15;
		transition: color 0.12s;
	}
	h3 span {
		margin-left: 6px;
		font-family: var(--f-body);
		font-weight: 500;
		font-size: 0.95rem;
		color: var(--muted);
	}
	.when {
		font-family: var(--f-mono);
		font-size: 0.78rem;
		color: var(--muted);
	}
	p {
		font-size: 0.95rem;
		color: var(--muted);
	}
	.more {
		margin-top: auto;
		align-self: flex-start;
		font-weight: 700;
		font-size: 0.9rem;
		color: var(--acid);
		border-bottom: 2px solid var(--acid);
	}
	@media (max-width: 820px) {
		.grid {
			grid-template-columns: 1fr;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.card,
		h3 {
			transition: none;
		}
	}
</style>
