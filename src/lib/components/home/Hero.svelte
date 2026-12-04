<script lang="ts">
	import type { PortfolioData } from '$lib/types/portfolio';
	import Sparkle from '$lib/components/ui/Sparkle.svelte';

	let { data }: { data: PortfolioData } = $props();
</script>

<section class="hero">
	<div>
		<h1>Développeuse fullstack <em>à Lille</em></h1>
		<p class="lead">{data.tagline}</p>
		<div class="ctas">
			<a class="btn" href={data.maltUrl} target="_blank" rel="noopener">Me contacter sur Malt</a>
			<a class="btn alt" href="#missions">Voir mes missions</a>
		</div>
	</div>

	<aside class="status box" aria-label="Disponibilité">
		<Sparkle class="sticker" />
		<p class="row"><span class="dot" aria-hidden="true"></span>{data.availability}</p>
		<dl>
			<dt>Travail</dt>
			<dd>{data.workMode}</dd>
			<dt>Réponse</dt>
			<dd>{data.responseTime}</dd>
			<dt>Note Malt</dt>
			<dd>{data.maltRating}</dd>
			<dt>Freelance</dt>
			<dd>depuis {data.freelanceSince}</dd>
		</dl>
	</aside>
</section>

<style>
	.hero {
		display: grid;
		grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
		gap: 32px;
		align-items: start;
		padding-block: 40px;
	}
	h1 {
		font-family: var(--f-display);
		font-weight: 400;
		font-size: clamp(2.3rem, 6vw, 4.2rem);
		line-height: 1.02;
		letter-spacing: -0.02em;
		text-wrap: balance;
	}
	em {
		font-style: normal;
		color: var(--acid);
	}
	.lead {
		margin-top: 20px;
		max-width: 52ch;
		font-size: 1.12rem;
		color: var(--muted);
	}
	.ctas {
		display: flex;
		gap: 14px;
		flex-wrap: wrap;
		margin-top: 28px;
	}
	.status {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 14px;
		padding: 22px;
	}
	.status :global(.sticker) {
		position: absolute;
		right: -14px;
		top: -18px;
		width: 56px;
		height: 56px;
		transform: rotate(14deg);
		fill: var(--acid);
		stroke: var(--bg);
		stroke-width: 1.2;
	}
	.row {
		display: flex;
		align-items: center;
		gap: 10px;
		font-weight: 700;
		padding-right: 24px;
	}
	.dot {
		width: 12px;
		height: 12px;
		flex: none;
		border-radius: 50%;
		background: var(--acid);
	}
	dl {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 6px 14px;
		font-size: 0.93rem;
	}
	dt {
		color: var(--muted);
	}
	dd {
		font-weight: 600;
		text-align: right;
	}
	@media (max-width: 1120px) {
		.status :global(.sticker) {
			right: -6px;
		}
	}
	@media (max-width: 820px) {
		.hero {
			grid-template-columns: 1fr;
		}
	}
</style>
