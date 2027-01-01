// 阅读设置保存到 localStorage 时使用的键
export const READING_SETTINGS_KEYS = {
	palette: 'wiki-appearance',
	layout: 'wiki-reading-layout',
	cjkFont: 'wiki-reading-cjk-font',
	latinFont: 'wiki-reading-latin-font',
	fontSize: 'wiki-reading-font-size',
	paragraphGap: 'wiki-reading-paragraph-gap',
} as const;

// 背景色选项
export const PALETTES = [
	{ id: 'gray', label: '灰色', swatch: '#b9c0c7' },
	{ id: 'green', label: '绿色', swatch: '#7fa58f' },
	{ id: 'paper', label: '米色', swatch: '#ead8b5' },
	{ id: 'dark', label: '深色', swatch: '#242a2f' },
] as const;

// 页面布局选项
export const LAYOUTS = [
	{ id: 'full', label: '全部显示' },
	{ id: 'hide-toc', label: '隐藏目录' },
	{ id: 'hide-nav', label: '隐藏导航' },
	{ id: 'clean', label: '清爽模式' },
] as const;

// 中文字体选项
export const CJK_FONTS = [
	{ id: 'hei', label: '黑体' },
	{ id: 'song', label: '宋体' },
	{ id: 'kai', label: '楷体' },
] as const;

// 西文字体选项
export const LATIN_FONTS = [
	{ id: 'sans', label: '无衬线' },
	{ id: 'serif', label: '衬线' },
	{ id: 'mono', label: '等宽' },
] as const;

export type Palette = (typeof PALETTES)[number]['id'];
export type ReadingLayout = (typeof LAYOUTS)[number]['id'];
export type CjkFont = (typeof CJK_FONTS)[number]['id'];
export type LatinFont = (typeof LATIN_FONTS)[number]['id'];

// 默认设置与数值范围集中定义，组件脚本不再散落魔法数字
export const DEFAULT_READING_SETTINGS = {
	palette: 'paper' as Palette,
	layout: 'full' as ReadingLayout,
	cjkFont: 'hei' as CjkFont,
	latinFont: 'sans' as LatinFont,
	fontSize: 12,
	paragraphGap: 1.3,
} as const;

export const READING_LIMITS = {
	fontSize: { min: 8, max: 20 },
	paragraphGap: { min: 0.25, max: 2.5 },
} as const;

export function isPalette(value: unknown): value is Palette {
	return (
		typeof value === 'string' &&
		PALETTES.some((option) => option.id === value)
	);
}

export function isReadingLayout(value: unknown): value is ReadingLayout {
	return (
		typeof value === 'string' &&
		LAYOUTS.some((option) => option.id === value)
	);
}

export function isCjkFont(value: unknown): value is CjkFont {
	return (
		typeof value === 'string' &&
		CJK_FONTS.some((option) => option.id === value)
	);
}

export function isLatinFont(value: unknown): value is LatinFont {
	return (
		typeof value === 'string' &&
		LATIN_FONTS.some((option) => option.id === value)
	);
}

export function clampNumber(
	value: number,
	min: number,
	max: number
): number {
	return Math.min(max, Math.max(min, value));
}

export function formatGap(value: number): string {
	return String(Number(value.toFixed(2)));
}

export function parseStoredNumber(
	raw: string | null,
	fallback: number,
	min: number,
	max: number
): number {
	if (raw === null) return fallback;

	const parsed = Number(raw);
	return Number.isFinite(parsed)
		? clampNumber(parsed, min, max)
		: fallback;
}