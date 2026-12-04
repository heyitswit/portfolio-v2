import type { PortfolioData } from '$lib/types/portfolio';

export const portfolioData: PortfolioData = {
	name: 'Lycia Dufour',
	title: 'Développeuse fullstack freelance',
	location: 'Lille, France',
	tagline:
		"Je reprends des plateformes web déjà en production et je les fais évoluer sans les arrêter. Je construis aussi des applications complètes à partir de zéro, en SvelteKit, Next.js et Node.js.",
	availability: 'Disponible à temps plein',
	workMode: 'en télétravail',
	responseTime: 'moins de 2 h',
	maltRating: '5 sur 5',
	freelanceSince: '2023',
	email: 'lycia.dufour@gmail.com',
	about:
		"J'habite à Lille et je travaille à distance. Je suis freelance depuis 2023, après un BTS SIO option développement. Je travaille surtout avec des PME et des indépendants. Je parle français, et je lis et j'écris l'anglais technique.",
	maltUrl: 'https://www.malt.fr/profile/lyciadufour',
	experiences: [
		{
			id: 'inserm',
			title: 'INSERM',
			tag: 'santé',
			period: 'mars – mai 2026',
			description:
				"Outils de collecte de données pour une étude clinique. J'ai fait évoluer le pipeline qui extrait les réponses des participants et maintenu le questionnaire interactif en production, sans régression sur des données de santé."
		},
		{
			id: 'arobace',
			title: 'AROBACE',
			tag: 'banque',
			place: 'Lille',
			period: 'mars 2026',
			description:
				"Formulaires pour la banque et extracteur de données pour la santé. J'ai repris le code d'un autre développeur, corrigé l'extracteur et proposé une architecture plus facile à maintenir."
		},
		{
			id: 'meaty-sa',
			title: 'Meaty SA',
			tag: 'e-commerce',
			place: 'Genève',
			period: 'sept. 2025 – févr. 2026',
			description:
				"Place de marché de vente directe de viande, en SvelteKit. Des boucheries et des producteurs y vendent aux particuliers. J'ai migré tout le code vers Svelte 5 et refait le design system interne. Le site a continué à prendre des commandes pendant toute la migration."
		},
		{
			id: 'seektrace',
			title: 'SeekTrace',
			tag: 'OSINT',
			period: 'déc. 2024 – mars 2025',
			description:
				"Plateforme d'enquête en sources ouvertes (OSINT), conçue de zéro. Interface en SvelteKit, API en NestJS, exports en PDF, CSV et Markdown. Les données sensibles sont chiffrées."
		},
		{
			id: 'anhost',
			title: 'Anhost',
			tag: 'jeux vidéo',
			period: 'juin 2023 – déc. 2024',
			description:
				"Site d'un hébergeur de serveurs de jeux. Il est relié à l'API Proxmox et affiche l'état des serveurs en temps réel."
		},
		{
			id: 'projets-perso',
			title: 'Projets personnels',
			tag: '2026',
			period: 'juin – nov. 2026',
			description:
				"Fenêtre, un outil de prise de rendez-vous synchronisé avec Google Agenda, écrit en SvelteKit avec PostgreSQL et déployé avec Docker. Une plateforme de veille qui rassemble des informations de plusieurs sources et les résume avec des modèles d'IA.",
			link: 'https://fenetre.lycia.dev'
		}
	],
	services: [
		{
			title: 'Faire évoluer une plateforme existante',
			description:
				'Votre site ou votre application tourne déjà et doit changer. Migration, refonte ou nouvelles fonctionnalités, je livre par étapes sans couper le service.'
		},
		{
			title: 'Construire une application de zéro',
			description:
				"Boutique en ligne, SaaS, MVP ou outil interne. Je m'occupe de la conception, du code et de la mise en ligne."
		},
		{
			title: 'Créer des outils métier',
			description:
				"Formulaires, extraction de données, connexion entre vos logiciels par leurs API. J'ai déjà travaillé sur des données de santé et des données bancaires."
		}
	],
	method: [
		"J'écris en TypeScript strict.",
		'Je documente le code et je le fais relire.',
		"Je livre par petites étapes plutôt qu'en une seule bascule.",
		"Je vous préviens dès qu'un délai ou un risque change."
	],
	testimonials: [
		{
			quote:
				"Lycia a fait preuve d'un grand professionnalisme tout au long de la mission. Elle a su reprendre au pied levé le travail d'un autre développeur, se l'approprier efficacement et intervenir sur des corrections complexes avec sérieux et méthode.",
			author: 'Elodie Butler',
			role: 'cheffe de projet chez AROBACE'
		},
		{
			quote:
				'La prestation de Lycia fut de grande qualité. Compétente et réactive, Lycia a mené à bien ce projet de manière très professionnelle, sans perte de temps.',
			author: 'Client Malt',
			role: 'septembre 2025'
		}
	],
	tools: [
		{ label: 'Interfaces', items: ['Svelte', 'SvelteKit', 'React', 'Next.js'] },
		{ label: 'Serveur', items: ['Node.js', 'NestJS', 'Go'] },
		{ label: 'Données', items: ['PostgreSQL', 'MySQL', 'Prisma', 'Drizzle'] },
		{ label: 'Déploiement', items: ['Docker', 'Vercel'] }
	],
	links: [
		{ label: 'GitHub', href: 'https://github.com/heyitswit' },
		{ label: 'LinkedIn', href: 'https://fr.linkedin.com/in/lycia-dufour-3ab8302b3' },
		{ label: 'Malt', href: 'https://www.malt.fr/profile/lyciadufour' }
	]
};
