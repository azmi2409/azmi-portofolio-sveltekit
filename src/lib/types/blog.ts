export interface BlogPost {
	id: string;
	readingTime: number;
	slug: string;
	title: string;
	excerpt: string;
	/** Document title when it should differ from the visible H1. */
	seoTitle?: string;
	/** Meta description when it should differ from the excerpt shown on the page. */
	seoDescription?: string;
	featuredImage?: string;
	featuredImageAlt?: string;
	featuredImageWidth?: number;
	featuredImageHeight?: number;
	categories: string[];
	tags: string[];
	status: 'draft' | 'published';
	publishedAt?: string;
	createdAt: string;
	updatedAt: string;
}

export interface BlogPostFilter {
	status?: 'draft' | 'published';
	category?: string;
	tag?: string;
	search?: string;
}
