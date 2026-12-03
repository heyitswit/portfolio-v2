<script lang="ts">
	import type { PortfolioData } from '$lib/types/portfolio';
	import MyImage from '$lib/images/moi.jpg?enhanced';

	let { data }: { data: PortfolioData } = $props();
</script>

<section class="sec">
	<h2 class="section-title">À propos</h2>
	<div class="about">
		<enhanced:img src={MyImage} alt={data.name} sizes="160px" />
		<div>
			<p>{data.about}</p>
			<a class="text-link cv" href="/CV-Dufour-LYCIA-CN.pdf">Télécharger mon CV</a>
		</div>
	</div>
</section>

<section class="sec" id="contact">
	<div class="contact box">
		<h2 class="section-title big">Parlons de votre projet</h2>
		<p>
			Le plus simple est de passer par mon profil Malt. La plateforme gère le contrat et le paiement.
			Vous pouvez aussi m'écrire, je vous envoie un devis après un premier échange.
		</p>
		<a class="mail" href="mailto:{data.email}">{data.email}</a>
		<a class="btn" href={data.maltUrl} target="_blank" rel="noopener">Me contacter sur Malt</a>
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
	.about {
		display: grid;
		grid-template-columns: 160px 1fr;
		gap: 28px;
		align-items: center;
	}
	.about :global(img) {
		width: 160px;
		height: 160px;
		object-fit: cover;
		border: var(--bw) solid var(--peri);
	}
	.about p {
		max-width: 60ch;
		color: var(--muted);
	}
	.cv {
		display: inline-block;
		margin-top: 14px;
	}
	.contact {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 16px;
		padding: 34px;
		border-color: var(--acid);
	}
	.big {
		font-size: clamp(1.7rem, 4vw, 2.6rem);
	}
	.contact p {
		max-width: 58ch;
		color: var(--muted);
	}
	.mail {
		font-family: var(--f-mono);
	}
	.mail:hover {
		color: var(--acid);
	}
	@media (max-width: 820px) {
		.about {
			grid-template-columns: 1fr;
		}
		.about :global(img) {
			width: 120px;
			height: 120px;
		}
	}
</style>
