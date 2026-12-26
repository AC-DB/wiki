import taxonomy from '../../data/wiki-taxonomy.json';

export type WikiSection = 'articles' | 'books';

export interface WikiCategory {
	path: string;
	title: string;
	order: number;
	children: WikiCategory[];
}

export const wikiTaxonomy: Record<WikiSection, WikiCategory[]> = {
	articles: taxonomy.articles,
	books: taxonomy.books,
};

export function getWikiTaxonomy(section: WikiSection): WikiCategory[] {
	return wikiTaxonomy[section];
}