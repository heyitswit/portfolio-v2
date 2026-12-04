<script lang="ts">
	import { portfolioData } from '$lib/stores/portfolio';
</script>

<footer class="foot">
	<div class="wrap row">
		<span>© {new Date().getFullYear()} {portfolioData.name}</span>
		<nav aria-label="Liens externes">
			{#each portfolioData.links as link}
				<a href={link.href} target="_blank" rel="noopener">{link.label}</a>
			{/each}
		</nav>
	</div>
</footer>

<style>
	.foot {
		border-top: var(--bw) solid var(--peri);
		margin-top: 56px;
	}
	.row {
		display: flex;
		justify-content: space-between;
		gap: 12px;
		padding-block: 22px;
		flex-wrap: wrap;
		color: var(--muted);
		font-size: 0.92rem;
	}
	nav {
		display: flex;
		gap: 18px;
	}
	a:hover {
		color: var(--acid);
	}
</style>
