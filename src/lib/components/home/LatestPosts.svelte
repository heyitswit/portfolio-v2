<script lang="ts">
	import type { BlogPost } from '$lib/types/blog';

	let { posts }: { posts: BlogPost[] } = $props();

	const monthYear = (date: string) =>
		new Date(date).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
</script>

{#if posts.length}
	<section class="sec">
		<div class="head">
			<h2 class="section-title">Ce que j'écris</h2>
			<a class="text-link" href="/fr/blog">Tous les articles</a>
		</div>
		<ul>
			{#each posts as post}
				<li>
					<a href="/fr/blog/{post.slug}">
						<b>{post.title.replace(/`/g, '')}</b>
						<span>{monthYear(post.date)}</span>
					</a>
				</li>
			{/each}
		</ul>
	</section>
{/if}

<style>
	.sec {
		display: flex;
		flex-direction: column;
		gap: 26px;
		padding-block: 44px;
	}
	.head {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 16px;
		flex-wrap: wrap;
	}
	ul {
		border-top: 2px solid var(--line);
	}
	li a {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 16px;
		padding: 16px 4px;
		border-bottom: 2px solid var(--line);
	}
	b {
		transition: color 0.12s;
	}
	li a:hover b {
		color: var(--acid);
	}
	span {
		flex: none;
		font-family: var(--f-mono);
		font-size: 0.8rem;
		color: var(--muted);
	}
	@media (max-width: 820px) {
		li a {
			flex-direction: column;
			align-items: flex-start;
			gap: 4px;
		}
	}
</style>
