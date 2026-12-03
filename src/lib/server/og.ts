import { readFile } from 'node:fs/promises';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const WIDTH = 1200;
const HEIGHT = 630;
const C = {
	bg: '#17171f',
	card: '#20202b',
	ink: '#eeedf6',
	muted: '#b7b6c9',
	acid: '#a9db1c',
	onAcid: '#12160a',
	peri: '#8aa3ff',
	shadow: '#3d4785'
};
const SPARKLE =
	'M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z';

type Node = { type: string; props: Record<string, unknown> };
type Child = Node | string;

const h = (type: string, style: Record<string, unknown>, ...children: Child[]): Node => ({
	type,
	props: { style, children: children.length === 1 ? children[0] : children }
});

const sparkle = (size: number, color: string): Node => ({
	type: 'svg',
	props: {
		width: size,
		height: size,
		viewBox: '0 0 24 24',
		children: { type: 'path', props: { d: SPARKLE, fill: color } }
	}
});

let fonts: Parameters<typeof satori>[1]['fonts'] | undefined;

async function loadFonts() {
	const file = (path: string) => readFile(`node_modules/@fontsource/${path}`);
	fonts ??= [
		{ name: 'Archivo', data: await file('archivo/files/archivo-latin-400-normal.woff'), weight: 400 },
		{ name: 'Archivo', data: await file('archivo/files/archivo-latin-700-normal.woff'), weight: 700 },
		{ name: 'Archivo Black', data: await file('archivo-black/files/archivo-black-latin-400-normal.woff'), weight: 400 },
		{ name: 'JetBrains Mono', data: await file('jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff'), weight: 500 }
	];
	return fonts;
}

/** The framed card shared by every share image. */
function frame(top: Node, middle: Node, bottom: Node): Node {
	return h(
		'div',
		{ display: 'flex', width: WIDTH, height: HEIGHT, background: C.bg, position: 'relative' },
		h(
			'div',
			{
				display: 'flex',
				flexDirection: 'column',
				justifyContent: 'space-between',
				position: 'absolute',
				top: 52,
				left: 52,
				right: 74,
				bottom: 74,
				padding: 48,
				background: C.card,
				border: `8px solid ${C.peri}`,
				boxShadow: `14px 14px 0 ${C.shadow}`
			},
			top,
			middle,
			bottom
		),
		h('div', { display: 'flex', position: 'absolute', top: 18, right: 36 }, sparkle(92, C.acid))
	);
}

function signature(right: string): Node {
	return h(
		'div',
		{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 30, color: C.ink },
		h('div', { display: 'flex', alignItems: 'center', gap: 14, fontWeight: 700 }, sparkle(36, C.acid), 'Lycia Dufour'),
		h('div', { display: 'flex', fontFamily: 'JetBrains Mono', color: C.muted }, right)
	);
}

async function toPng(node: Node) {
	const svg = await satori(node as never, { width: WIDTH, height: HEIGHT, fonts: await loadFonts() });
	return new Resvg(svg).render().asPng();
}

export async function postImage(opts: { title: string; kind: 'article' | 'note'; minutes: number; lang: 'fr' | 'en' }) {
	const label = opts.kind === 'note' ? 'NOTE' : 'ARTICLE';
	const badge =
		opts.kind === 'note'
			? { color: C.acid, border: `4px solid ${C.acid}`, padding: '2px 14px' }
			: { color: C.onAcid, background: C.acid, padding: '6px 18px' };
	// One flex item per word so the title wraps like normal text; `code` parts stay green.
	const words = opts.title
		.split('`')
		.flatMap((part, i) => part.split(/\s+/).filter(Boolean).map((word) => ({ word, code: i % 2 === 1 })))
		.map(({ word, code }) =>
			h('span', code ? { fontFamily: 'JetBrains Mono', fontWeight: 500, color: C.acid, marginRight: '0.3em' } : { marginRight: '0.3em' }, word)
		);
	const fontSize = opts.title.length > 70 ? 54 : opts.title.length > 45 ? 62 : 72;

	return toPng(
		frame(
			h(
				'div',
				{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'JetBrains Mono', fontSize: 26 },
				h('div', { display: 'flex', ...badge }, label),
				h('div', { display: 'flex', color: C.muted }, `${opts.minutes} min ${opts.lang === 'fr' ? 'de lecture' : 'read'}`)
			),
			h(
				'div',
				{ display: 'flex', flexWrap: 'wrap', fontFamily: 'Archivo Black', fontSize, lineHeight: 1.1, color: C.ink },
				...words
			),
			signature('lycia.dev/blog')
		)
	);
}

export async function homeImage(opts: { availability: string }) {
	return toPng(
		frame(
			h(
				'div',
				{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 30, fontWeight: 700, color: C.ink },
				h('div', { display: 'flex', width: 20, height: 20, borderRadius: 10, background: C.acid }),
				opts.availability
			),
			h(
				'div',
				{ display: 'flex', flexDirection: 'column', fontFamily: 'Archivo Black', fontSize: 84, lineHeight: 1.02, color: C.ink },
				h('div', { display: 'flex' }, 'Développeuse fullstack'),
				h('div', { display: 'flex', color: C.acid }, 'à Lille')
			),
			signature('lycia.dev')
		)
	);
}
