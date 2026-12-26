import { getCollection } from 'astro:content';
import {
    getWikiTaxonomy,
    type WikiCategory,
    type WikiSection,
} from './taxonomy';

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

    // 当前分类是否应该出现在公开界面中
    visible: boolean;
}

export async function getWikiCategoryTree(
    section: WikiSection
): Promise<WikiCategoryNode[]> {
    const docs = await getCollection('docs', ({ id }) =>
        id.startsWith(`${section}/`)
    );

    // 当前板块的原始分类配置
    const categories = getWikiTaxonomy(section);

    // 收集所有已经登记的分类 ID，同时检查 JSON 本身是否有重复项
    const categoryIds = new Set<string>();

    function collectCategoryIds(
        nodes: WikiCategory[],
        parentPath = ''
    ): void {
        // 只在同一个父分类下检查重复 path
        const siblingPaths = new Set<string>();

        for (const node of nodes) {
            // path 只能是当前层级的单个片段，不能包含斜杠
            if (!node.path || node.path.includes('/')) {
                throw new Error(
                    `[wiki] 分类 path 必须是非空目录名: "${node.path}"`
                );
            }

            if (siblingPaths.has(node.path)) {
                throw new Error(
                    `[wiki] 同一父分类下存在重复 path: "${node.path}"`
                );
            }

            // 记录当前父级中已经出现的 path
            siblingPaths.add(node.path);

            const fullPath = parentPath
                ? `${parentPath}/${node.path}`
                : node.path;

            const categoryId = `${section}/${fullPath}`;

            categoryIds.add(categoryId);

            // 继续登记子分类
            collectCategoryIds(node.children, fullPath);
        }
    }

    collectCategoryIds(categories);

    // 每篇普通文档的父目录必须是已经登记的分类
    for (const entry of docs) {
        // 与分类节点 ID 相同的是分类首页 index.md
        if (categoryIds.has(entry.id)) continue;

        // 去掉最后的文件名，得到所属分类 ID
        const slashIndex = entry.id.lastIndexOf('/');
        const parentId =
            slashIndex >= 0 ? entry.id.slice(0, slashIndex) : '';

        if (!categoryIds.has(parentId)) {
            throw new Error(
                `[wiki] 文档 "${entry.id}" 所属分类 "${parentId}" 未在 wiki-taxonomy.json 中登记`
            );
        }
    }

    function build(
        categories: WikiCategory[],
        parentPath = ''
    ): WikiCategoryNode[] {
        return categories.map((category) => {
            const fullPath = parentPath
                ? `${parentPath}/${category.path}`
                : category.path;

            const categoryId = `${section}/${fullPath}`;
            const prefix = `${categoryId}/`;

            const hasHomepage = docs.some((entry) => entry.id === categoryId);

            const items = docs
                // 排除整个分类树中的所有分类首页
                // 例如 2025/index.mdx 属于分类节点，不是普通文章
                .filter((entry) => !categoryIds.has(entry.id))
                .filter((entry) => entry.id.startsWith(prefix))
                .filter(
                    (entry) => !entry.id.slice(prefix.length).includes('/')
                )
                .map((entry) => ({
                    title: entry.data.title,
                    href: `/${entry.id}/`,
                    order:
                        entry.data.sidebar?.order ??
                        Number.MAX_SAFE_INTEGER,
                }))
                .sort((a, b) => a.order - b.order);

            const children = build(category.children, fullPath);

            const totalCount =
                items.length +
                children.reduce(
                    (total, child) => total + child.totalCount,
                    0
                );

            // 有首页、有直属内容，或者至少有一个可见子分类时，当前分类才显示
            const visible =
                hasHomepage ||
                items.length > 0 ||
                children.some((child) => child.visible);

            return {
                path: category.path,
                title: category.title,
                order: category.order,
                href: hasHomepage ? `/${categoryId}/` : null,
                items,
                children,
                totalCount,
                visible,
            };
        });
    }

    return build(categories);
}
