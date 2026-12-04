<script lang="ts">
	import type { ToolGroup } from '$lib/types/portfolio';

	let { tools }: { tools: ToolGroup[] } = $props();
</script>

<section class="sec">
	<h2 class="section-title">Les outils que j'utilise</h2>
	<dl>
		{#each tools as group}
			<div>
				<dt>{group.label}</dt>
				<dd>
					{#each group.items as item}
						<span class="chip">{item}</span>
					{/each}
				</dd>
			</div>
		{/each}
	</dl>
</section>

<style>
	.sec {
		display: flex;
		flex-direction: column;
		gap: 26px;
		padding-block: 44px;
	}
	dl {
		display: flex;
		flex-direction: column;
		gap: 16px;
	}
	dl > div {
		display: grid;
		grid-template-columns: 130px 1fr;
		gap: 12px;
		align-items: baseline;
	}
	dt {
		font-weight: 600;
		color: var(--muted);
	}
	dd {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}
	.chip {
		font-family: var(--f-mono);
		font-size: 0.82rem;
		padding: 3px 10px;
		border: 2px solid var(--line);
	}
	@media (max-width: 820px) {
		dl > div {
			grid-template-columns: 1fr;
			gap: 6px;
		}
	}
</style>
