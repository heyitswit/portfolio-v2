<script lang="ts">
	import RotateCcw from '@lucide/svelte/icons/rotate-ccw';

	let { lang = 'fr' }: { lang?: 'fr' | 'en' } = $props();

	const fr = $derived(lang === 'fr');
	const SAMPLE = `[
  {"profile": 1, "session": 7},
  ["Profile", 2],
  {"name": 3, "job": 4, "since": 5, "rating": 6, "bio": -1},
  "Alice",
  "full-stack",
  ["Date", "2023-06-01"],
  5,
  ["Ref", 8],
  {"token": 9, "user": 1, "self": 7},
  "abc123"
]`;
	const CIRCULAR = $derived(fr ? '↺ référence circulaire' : '↺ circular reference');
	const NEGATIVE: Record<number, unknown> = { [-1]: undefined, [-3]: NaN, [-4]: Infinity, [-5]: -Infinity, [-6]: -0 };

	let input = $state(SAMPLE);
	let justReset = $state(false);
	let textarea: HTMLTextAreaElement;

	function reset() {
		input = SAMPLE;
		textarea.scrollTop = 0;
		justReset = true;
		setTimeout(() => (justReset = false), 1500);
	}

	function decode(raw: unknown[]) {
		const cache = new Map<number, unknown>();
		const resolving = new Set<number>();
		const tags = new Set<string>();

		const value = (x: unknown): unknown => (typeof x === 'number' ? (x < 0 ? NEGATIVE[x] : resolve(x)) : x);

		function resolve(i: number): unknown {
			if (resolving.has(i)) return CIRCULAR;
			if (cache.has(i)) return cache.get(i);
			if (i >= raw.length) return `⚠ index ${i}`;
			resolving.add(i);

			const v = raw[i];
			let out: unknown;
			if (typeof v !== 'object' || v === null) out = v;
			else if (Array.isArray(v) && typeof v[0] === 'string') {
				tags.add(v[0]);
				if (v[0] === 'Date') out = `Date(${v[1]})`;
				else if (v[0] === 'Set') out = v.slice(1).map(value);
				else if (v[0] === 'BigInt') out = `${v[1]}n`;
				else if (v[0] === 'EmptyRef') out = null;
				else out = v.length > 1 ? value(v[1]) : null;
			} else if (Array.isArray(v)) out = v.map(value);
			else out = Object.fromEntries(Object.entries(v).map(([k, x]) => [k, value(x)]));

			resolving.delete(i);
			cache.set(i, out);
			return out;
		}

		return { result: resolve(0), tags: [...tags] };
	}

	const format = (v: unknown) =>
		JSON.stringify(
			v,
			(_, x) => (x === undefined ? 'undefined' : typeof x === 'number' && !Number.isFinite(x) ? String(x) : x),
			2
		);

	const output = $derived.by(() => {
		let raw: unknown;
		try {
			raw = JSON.parse(input);
		} catch {
			return { error: fr ? "Ce n'est pas du JSON valide. Vérifie les virgules et les guillemets." : 'This is not valid JSON. Check commas and quotes.' };
		}
		if (!Array.isArray(raw) || !raw.length) {
			return { error: fr ? 'Le payload doit être un tableau non vide.' : 'The payload must be a non-empty array.' };
		}
		const { result, tags } = decode(raw);
		return { text: format(result), tags };
	});
</script>

<div class="demo">
	<div class="demo-h">
		<b>{fr ? 'Démo interactive' : 'Interactive demo'}</b>
		<button type="button" onclick={reset} disabled={input === SAMPLE && !justReset}>
			<RotateCcw class="reset-icon {justReset ? 'spin' : ''}" size={14} strokeWidth={2.5} />
			{#if justReset}{fr ? 'Exemple remis' : 'Example restored'}{:else}{fr ? "Remettre l'exemple" : 'Reset example'}{/if}
		</button>
	</div>
	<div class="demo-b">
		<div>
			<label for="nuxt-payload">Payload <code>__NUXT_DATA__</code></label>
			<textarea id="nuxt-payload" spellcheck="false" bind:value={input} bind:this={textarea}></textarea>
		</div>
		<div>
			<span class="lab">{fr ? 'Résultat décodé (depuis l’index 0)' : 'Decoded result (from index 0)'}</span>
			<output for="nuxt-payload" class:err={output.error} aria-live="polite">{output.error ?? output.text}</output>
			{#if output.tags}
				<span class="lab">{fr ? 'Types trouvés' : 'Types found'}</span>
				<div class="found">
					{#each output.tags as tag}
						<span>{tag}</span>
					{:else}
						<span class="none">{fr ? 'aucun' : 'none'}</span>
					{/each}
				</div>
			{/if}
		</div>
	</div>
	<p class="demo-f">
		{fr
			? "Le code de cette démo est celui de l'article, il tourne entièrement dans ton navigateur."
			: "This demo runs the article's code, entirely in your browser."}
	</p>
</div>

<style>
	.demo {
		display: flex;
		flex-direction: column;
		font-size: 0.95rem;
		line-height: 1.55;
		background: var(--card);
		border: var(--bw) solid var(--acid);
		box-shadow: var(--sh) var(--sh) 0 #4a600f;
	}
	.demo-h {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: center;
		gap: 10px;
		padding: 10px 14px;
		color: var(--on-acid);
		background: var(--acid);
	}
	.demo-h b {
		font-family: var(--f-display);
		font-weight: 400;
	}
	.demo-h button {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		padding: 4px 10px;
		font: 700 0.8rem var(--f-body);
		color: var(--acid);
		background: var(--on-acid);
		border: 0;
		cursor: pointer;
	}
	.demo-h :global(.reset-icon) {
		transition: transform 0.25s;
	}
	.demo-h button:not(:disabled):hover :global(.reset-icon) {
		transform: rotate(-45deg);
	}
	.demo-h :global(.reset-icon.spin) {
		animation: spin 0.5s ease-out;
	}
	@keyframes spin {
		from {
			transform: rotate(0deg);
		}
		to {
			transform: rotate(-360deg);
		}
	}
	.demo-h button:disabled {
		opacity: 0.45;
		cursor: default;
	}
	.demo-b {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}
	.demo-b > div {
		display: flex;
		flex-direction: column;
		gap: 8px;
		min-width: 0;
		padding: 14px;
	}
	.demo-b > div + div {
		border-left: 2px solid var(--line);
	}
	label,
	.lab {
		font-weight: 600;
		font-size: 0.8rem;
		color: var(--muted);
	}
	textarea,
	output {
		display: block;
		width: 100%;
		min-height: 220px;
		padding: 10px;
		font: 0.8rem/1.6 var(--f-mono);
		color: #d6d5e4;
		background: var(--code-bg);
		border: 2px solid var(--line);
	}
	textarea {
		resize: vertical;
	}
	textarea:focus {
		outline: none;
		border-color: var(--acid);
	}
	output {
		white-space: pre-wrap;
		overflow-wrap: anywhere;
	}
	output.err {
		color: #ffb3b3;
	}
	.found {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	.found span {
		padding: 0 6px;
		font: 0.72rem var(--f-mono);
		color: var(--peri);
		border: 2px solid var(--peri);
	}
	.found .none {
		color: var(--muted);
		border-style: dashed;
		border-color: var(--line);
	}
	.demo-f {
		padding: 10px 14px;
		font-size: 0.82rem;
		color: var(--muted);
		border-top: 2px solid var(--line);
	}
	@media (prefers-reduced-motion: reduce) {
		.demo-h :global(.reset-icon) {
			transition: none;
			animation: none;
		}
	}
	@media (max-width: 760px) {
		.demo-b {
			grid-template-columns: 1fr;
		}
		.demo-b > div + div {
			border-left: 0;
			border-top: 2px solid var(--line);
		}
	}
</style>
