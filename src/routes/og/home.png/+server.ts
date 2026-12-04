import type { RequestHandler } from './$types';
import { homeImage } from '$lib/server/og';
import { portfolioData } from '$lib/stores/portfolio';

export const prerender = true;

export const GET: RequestHandler = async () =>
	new Response(await homeImage({ availability: portfolioData.availability }), {
		headers: { 'Content-Type': 'image/png' }
	});
