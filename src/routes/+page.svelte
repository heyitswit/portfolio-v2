<script lang="ts">
	import Nav from '$lib/components/ui/Nav.svelte';
	import Footer from '$lib/components/ui/Footer.svelte';
	import Marquee from '$lib/components/home/Marquee.svelte';
	import Hero from '$lib/components/home/Hero.svelte';
	import Missions from '$lib/components/home/Missions.svelte';
	import Offers from '$lib/components/home/Offers.svelte';
	import Testimonials from '$lib/components/home/Testimonials.svelte';
	import Tools from '$lib/components/home/Tools.svelte';
	import LatestPosts from '$lib/components/home/LatestPosts.svelte';
	import AboutContact from '$lib/components/home/AboutContact.svelte';
	import { portfolioData } from '$lib/stores/portfolio';
	import SvelteSeo from 'svelte-seo';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const title = 'Lycia Dufour, développeuse fullstack freelance à Lille';
	const description =
		'Je reprends des plateformes web en production sans les arrêter et je construis des applications sur mesure en SvelteKit, Next.js et Node.js, pour des PME et des indépendants.';
	const marqueeWords = [
		...portfolioData.experiences.filter((m) => m.title !== 'Projets personnels').map((m) => m.title),
		'SvelteKit',
		'Next.js',
		'Node.js'
	];
</script>

<SvelteSeo
	{title}
	{description}
	canonical="https://lycia.dev"
	openGraph={{
		title,
		description,
		url: 'https://lycia.dev',
		type: 'website',
		images: [{ url: 'https://lycia.dev/og.png', alt: 'Lycia Dufour, développeuse fullstack' }],
		site_name: 'Lycia Dufour'
	}}
	twitter={{ card: 'summary_large_image', title, description, image: 'https://lycia.dev/og.png' }}
	jsonLd={{
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: 'Lycia Dufour',
		url: 'https://lycia.dev',
		jobTitle: 'Développeuse fullstack freelance',
		address: { '@type': 'PostalAddress', addressLocality: 'Lille', addressCountry: 'FR' },
		image: 'https://lycia.dev/og.png',
		sameAs: portfolioData.links.map((l) => l.href)
	}}
/>

<svelte:head>
	<meta name="author" content="Lycia Dufour" />
	<link rel="icon" type="image/svg+xml" href="/sparkle.svg" />
</svelte:head>

<div class="site">
	<Nav />
	<Marquee words={marqueeWords} />
	<main class="wrap">
		<Hero data={portfolioData} />
		<Missions missions={portfolioData.experiences} />
		<Offers services={portfolioData.services} method={portfolioData.method} />
		<Testimonials testimonials={portfolioData.testimonials} rating={portfolioData.maltRating} />
		<Tools tools={portfolioData.tools} />
		<LatestPosts posts={data.latestPosts} />
		<AboutContact data={portfolioData} />
	</main>
	<Footer />
</div>
