export type PostKind = 'article' | 'note';

export interface BlogMetadata {
	title: string;
	description: string;
	date: string;
	published: boolean;
	tags: string[];
	kind?: PostKind;
	image?: string;
	cover?: string;
	summary?: string[];
	writtenWith?: string;
	mission?: string;
	glossary?: Record<string, string>;
	demo?: boolean;
}

export interface BlogPost extends BlogMetadata {
	slug: string;
	kind: PostKind;
	readingTime: number;
}

export interface Heading {
	id: string;
	text: string;
}

export interface Comfort {
	size: 's' | 'm' | 'l';
	space: 'normal' | 'large';
	contrast: 'normal' | 'soft';
}
