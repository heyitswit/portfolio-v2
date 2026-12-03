<script lang="ts">
	import type { Testimonial } from '$lib/types/portfolio';

	let { testimonials, rating }: { testimonials: Testimonial[]; rating: string } = $props();
</script>

<section class="sec">
	<h2 class="section-title">Ce qu'en disent mes clients</h2>
	<div class="grid">
		{#each testimonials as t}
			<blockquote class="box">
				<p>« {t.quote} »</p>
				<cite><b>{t.author}</b>, {t.role}</cite>
			</blockquote>
		{/each}
	</div>
	<p class="note">Note de {rating} sur Malt.</p>
</section>

<style>
	.sec {
		display: flex;
		flex-direction: column;
		gap: 26px;
		padding-block: 44px;
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 22px;
	}
	blockquote {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 16px;
		padding: 26px;
	}
	blockquote p {
		font-family: var(--f-display);
		font-size: 1.05rem;
		line-height: 1.45;
	}
	cite {
		font-style: normal;
		font-weight: 600;
		font-size: 0.93rem;
		color: var(--muted);
	}
	cite b {
		color: var(--acid);
	}
	.note {
		color: var(--muted);
	}
	@media (max-width: 820px) {
		.grid {
			grid-template-columns: 1fr;
		}
	}
</style>
