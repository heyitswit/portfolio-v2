interface Service {
    title: string;
    description: string;
}

interface Testimonial {
    quote: string;
    author: string;
    role: string;
}

interface Experience {
    id: string;
    title: string;
    place?: string;
    period: string;
    tag: string;
    description: string;
	link?: string;
}

interface ToolGroup {
    label: string;
    items: string[];
}

interface Link {
    label: string;
    href: string;
}

interface PortfolioData {
	name: string;
	title: string;
	location: string;
	tagline: string;
	availability: string;
	workMode: string;
	responseTime: string;
	maltRating: string;
	freelanceSince: string;
	email: string;
	about: string;
	maltUrl: string;
	experiences: Experience[];
	services: Service[];
	method: string[];
	testimonials: Testimonial[];
	tools: ToolGroup[];
	links: Link[];
}

export type { PortfolioData, Experience, Service, Testimonial, ToolGroup, Link };