<script lang="ts">
	import { onMount } from 'svelte';
	import type { Lang } from '$lib/utils/blog';
	import type { Comfort } from '$lib/types/blog';
	import ALargeSmall from '@lucide/svelte/icons/a-large-small';

	let { comfort = $bindable(), lang }: { comfort: Comfort; lang: Lang } = $props();

	const KEY = 'reading-comfort';
	const fr = $derived(lang === 'fr');
	let open = $state(false);

	const options = $derived([
		{
			key: 'size',
			label: fr ? 'Taille du texte' : 'Text size',
			values: [
				['s', fr ? 'Petit' : 'Small'],
				['m', fr ? 'Moyen' : 'Medium'],
				['l', fr ? 'Grand' : 'Large']
			]
		},
		{
			key: 'space',
			label: fr ? 'Interligne' : 'Line spacing',
			values: [
				['normal', 'Normal'],
				['large', fr ? 'Large' : 'Wide']
			]
		},
		{
			key: 'contrast',
			label: fr ? 'Contraste du texte' : 'Text contrast',
			values: [
				['normal', 'Normal'],
				['soft', fr ? 'Doux' : 'Soft']
			]
		}
	] as const);

	onMount(() => {
		try {
			const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null');
			if (saved) comfort = { ...comfort, ...saved };
		} catch {
			// Storage can be unavailable (private mode): defaults are fine.
		}
	});

	function set(key: keyof Comfort, value: string) {
		comfort = { ...comfort, [key]: value };
		try {
			localStorage.setItem(KEY, JSON.stringify(comfort));
		} catch {
			// Same as above.
		}
	}
</script>

<button class="toggle" type="button" aria-expanded={open} aria-controls="comfort" onclick={() => (open = !open)}>
	<ALargeSmall size={18} strokeWidth={2.25} />
	{fr ? 'Confort de lecture' : 'Reading comfort'}
</button>

{#if open}
	<div class="panel box" id="comfort">
		{#each options as opt (opt.key)}
			<div>
				<span>{opt.label}</span>
				<div class="seg" role="group" aria-label={opt.label}>
					{#each opt.values as [value, text] (value)}
						<button type="button" aria-pressed={comfort[opt.key] === value} onclick={() => set(opt.key, value)}>
							{text}
						</button>
					{/each}
				</div>
			</div>
		{/each}
	</div>
{/if}

<style>
	.toggle {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 5px 12px;
		font: 600 0.88rem var(--f-body);
		color: var(--ink);
		background: transparent;
		border: 2px solid var(--line);
		cursor: pointer;
	}
	.toggle[aria-expanded='true'] {
		color: var(--acid);
		border-color: var(--acid);
	}
	.panel {
		flex-basis: 100%;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 16px;
		padding: 18px;
	}
	.panel span {
		display: block;
		margin-bottom: 6px;
		font-size: 0.82rem;
		color: var(--muted);
	}
	.seg {
		display: flex;
		border: 2px solid var(--line);
	}
	.seg button {
		flex: 1;
		padding: 6px 4px;
		font: 600 0.85rem var(--f-body);
		color: var(--muted);
		background: transparent;
		border: 0;
		cursor: pointer;
	}
	.seg button + button {
		border-left: 2px solid var(--line);
	}
	.seg button[aria-pressed='true'] {
		background: var(--acid);
		color: var(--on-acid);
	}
	@media (max-width: 760px) {
		.panel {
			grid-template-columns: 1fr;
		}
	}
</style>
