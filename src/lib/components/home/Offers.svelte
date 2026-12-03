<script lang="ts">
	import type { Service } from '$lib/types/portfolio';

	let { services, method }: { services: Service[]; method: string[] } = $props();
</script>

<section class="sec">
	<h2 class="section-title">Ce que je peux faire pour vous</h2>
	<div class="offers box">
		{#each services as s}
			<div>
				<h3>{s.title}</h3>
				<p>{s.description}</p>
			</div>
		{/each}
	</div>
</section>

<section class="sec">
	<h2 class="section-title">Comment je travaille</h2>
	<ul class="method">
		{#each method as line}
			<li>{line}</li>
		{/each}
	</ul>
</section>

<style>
	.sec {
		display: flex;
		flex-direction: column;
		gap: 26px;
		padding-block: 44px;
	}
	.offers {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
	}
	.offers > div {
		display: flex;
		flex-direction: column;
		gap: 10px;
		min-width: 0;
		padding: 24px;
	}
	.offers > div + div {
		border-left: 2px solid var(--line);
	}
	h3 {
		font-family: var(--f-display);
		font-weight: 400;
		font-size: 1.2rem;
		line-height: 1.2;
	}
	p {
		font-size: 0.95rem;
		color: var(--muted);
	}
	.method {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 16px 32px;
	}
	.method li {
		display: flex;
		gap: 12px;
		align-items: baseline;
	}
	.method li::before {
		content: '';
		width: 12px;
		height: 12px;
		flex: none;
		background: var(--acid);
		transform: translateY(1px);
	}
	@media (max-width: 820px) {
		.offers,
		.method {
			grid-template-columns: 1fr;
		}
		.offers > div + div {
			border-left: 0;
			border-top: 2px solid var(--line);
		}
	}
</style>
