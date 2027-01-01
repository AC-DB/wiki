import { getCollection } from 'astro:content';

export type WikiSection = 'articles' | 'books';

export interface WikiEntry {
	title: string;
	href: string;
	order: number;
}

export interface WikiCategoryNode {
	path: string;
	title: string;
	order: number;
	href: string | null;
	items: WikiEntry[];
	children: WikiCategoryNode[];
	totalCount: number;
	visible: boolean;
}

interface MutableCategory {
	id: string;
	path: string;
	title: string;
	order: number;
	href: string;
	items: WikiEntry[];
	children: Map<string, MutableCategory>;
}

const INDEX_FILE_PATTERN = /^index\.(md|mdx|mdoc)$/i;
const LAST_ORDER = Number.MAX_SAFE_INTEGER;

function isIndexFile(filePath: string | undefined): boolean {
	if (!filePath) return false;

	const fileName =
		filePath.replace(/\\/g, '/').split('/').pop() ?? '';

	return INDEX_FILE_PATTERN.test(fileName);
}

function getParentId(id: string): string {
	const slashIndex = id.lastIndexOf('/');
	return slashIndex >= 0 ? id.slice(0, slashIndex) : '';
}

function getPathSegment(id: string): string {
	const slashIndex = id.lastIndexOf('/');
	return slashIndex >= 0 ? id.slice(slashIndex + 1) : id;
}

function getOrder(data: {
	sidebar?: { order?: number };
}): number {
	return data.sidebar?.order ?? LAST_ORDER;
}

function compareOrdered(
	a: { order: number; title: string; href: string | null },
	b: { order: number; title: string; href: string | null }
): number {
	if (a.order !== b.order) return a.order - b.order;

	const titleResult = a.title.localeCompare(b.title, 'zh-CN');
	if (titleResult !== 0) return titleResult;

	return (a.href ?? '').localeCompare(b.href ?? '');
}

export async function getWikiCategoryTree(
	section: WikiSection
): Promise<WikiCategoryNode[]> {
	const docs = await getCollection(
		'docs',
		({ id }) => id === section || id.startsWith(section + '/')
	);

	const categories = new Map<string, MutableCategory>();
	const contentEntries = [];

	for (const entry of docs) {
		// 板块根目录的 index 是板块首页，不属于分类节点
		if (entry.id === section) continue;

		if (isIndexFile(entry.filePath)) {
			categories.set(entry.id, {
				id: entry.id,
				path: getPathSegment(entry.id),
				title: entry.data.title,
				order: getOrder(entry.data),
				href: '/' + entry.id + '/',
				items: [],
				children: new Map(),
			});
		} else {
			contentEntries.push(entry);
		}
	}

	// 普通内容直接挂在所在目录的分类 index 上
	for (const entry of contentEntries) {
		const parentId = getParentId(entry.id);
		const parent = categories.get(parentId);

		if (!parent) {
			throw new Error(
				'[wiki] 内容 "' +
					entry.id +
					'" 所在目录缺少 index.md 或 index.mdx'
			);
		}

		parent.items.push({
			title: entry.data.title,
			href: '/' + entry.id + '/',
			order: getOrder(entry.data),
		});
	}

	// 把分类 index 按目录层级连接成树
	const roots: MutableCategory[] = [];

	for (const category of categories.values()) {
		const parentId = getParentId(category.id);

		if (parentId === section) {
			roots.push(category);
			continue;
		}

		const parent = categories.get(parentId);
		if (!parent) {
			throw new Error(
				'[wiki] 分类目录 "' +
					parentId +
					'" 缺少 index.md 或 index.mdx'
			);
		}

		parent.children.set(category.path, category);
	}

	function finish(category: MutableCategory): WikiCategoryNode {
		const children = [...category.children.values()]
			.map(finish)
			.sort(compareOrdered);

		const items = [...category.items].sort(compareOrdered);

		const totalCount =
			items.length +
			children.reduce(
				(total, child) => total + child.totalCount,
				0
			);

		return {
			path: category.path,
			title: category.title,
			order: category.order,
			href: category.href,
			items,
			children,
			totalCount,
			visible: true,
		};
	}

	return roots.map(finish).sort(compareOrdered);
}