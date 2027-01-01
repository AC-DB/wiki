import {
	DEFAULT_READING_SETTINGS,
	READING_LIMITS,
	READING_SETTINGS_KEYS,
	clampNumber,
	formatGap,
	isCjkFont,
	isLatinFont,
	isPalette,
	isReadingLayout,
	parseStoredNumber,
	type CjkFont,
	type LatinFont,
	type Palette,
	type ReadingLayout,
} from '../lib/reading-settings';

const root = document.documentElement;

function readStorage(key: string): string | null {
	try {
		return window.localStorage.getItem(key);
	} catch {
		return null;
	}
}

function writeStorage(key: string, value: string): void {
	try {
		window.localStorage.setItem(key, value);
	} catch {
		// 本地存储不可用时仍保证当前页面可操作
	}
}

function removeStorage(key: string): void {
	try {
		window.localStorage.removeItem(key);
	} catch {
		// 忽略本地存储不可用
	}
}

const settingsPanel = document.querySelector<HTMLDetailsElement>(
	'[data-reading-settings]'
);

const paletteButtons = Array.from(
	document.querySelectorAll<HTMLButtonElement>('[data-palette-option]')
);

const layoutButtons = Array.from(
	document.querySelectorAll<HTMLButtonElement>('[data-layout-option]')
);

const cjkFontSelect =
	document.querySelector<HTMLSelectElement>('[data-cjk-font]');

const latinFontSelect =
	document.querySelector<HTMLSelectElement>('[data-latin-font]');

const fontSizeInput =
	document.querySelector<HTMLInputElement>('[data-reading-font-size]');

const paragraphGapInput =
	document.querySelector<HTMLInputElement>(
		'[data-reading-paragraph-gap]'
	);

const fontSizeOutput =
	document.querySelector<HTMLOutputElement>('[data-font-size-value]');

const paragraphGapOutput =
	document.querySelector<HTMLOutputElement>(
		'[data-paragraph-gap-value]'
	);

const resetButton =
	document.querySelector<HTMLButtonElement>('[data-reading-reset]');

// 首屏脚本可能已按保存值移除了栏位，因此同时检查它留下的能力标记
const canShowSidebar =
	root.dataset.wikiCanSidebar === 'true' ||
	root.hasAttribute('data-has-sidebar');

const canShowToc =
	root.dataset.wikiCanToc === 'true' ||
	root.hasAttribute('data-has-toc');

function setPressed(
	buttons: HTMLButtonElement[],
	dataKey: 'paletteOption' | 'layoutOption',
	activeValue: string
): void {
	buttons.forEach((button) => {
		button.setAttribute(
			'aria-pressed',
			String(button.dataset[dataKey] === activeValue)
		);
	});
}

function applyPalette(palette: Palette, remember = true): void {
	const theme = palette === 'dark' ? 'dark' : 'light';

	root.dataset.theme = theme;
	root.dataset.palette = palette;

	// 同步 Starlight 自己的主题键，避免下次加载时恢复成旧深浅模式
	writeStorage('starlight-theme', theme);
	if (remember) {
		writeStorage(READING_SETTINGS_KEYS.palette, palette);
	}

	setPressed(paletteButtons, 'paletteOption', palette);
}

function applyLayout(layout: ReadingLayout, remember = true): void {
	const hideSidebar = layout === 'hide-nav' || layout === 'clean';
	const hideToc = layout === 'hide-toc' || layout === 'clean';

	root.toggleAttribute(
		'data-has-sidebar',
		canShowSidebar && !hideSidebar
	);
	root.toggleAttribute('data-has-toc', canShowToc && !hideToc);
	root.dataset.readingLayout = layout;

	if (remember) {
		writeStorage(READING_SETTINGS_KEYS.layout, layout);
	}

	setPressed(layoutButtons, 'layoutOption', layout);
}

function applyCjkFont(font: CjkFont, remember = true): void {
	root.dataset.cjkFont = font;

	if (cjkFontSelect) {
		cjkFontSelect.value = font;
	}

	if (remember) {
		writeStorage(READING_SETTINGS_KEYS.cjkFont, font);
	}
}

function applyLatinFont(font: LatinFont, remember = true): void {
	root.dataset.latinFont = font;

	if (latinFontSelect) {
		latinFontSelect.value = font;
	}

	if (remember) {
		writeStorage(READING_SETTINGS_KEYS.latinFont, font);
	}
}

function applyFontSize(value: number, remember = true): void {
	const size = clampNumber(
		value,
		READING_LIMITS.fontSize.min,
		READING_LIMITS.fontSize.max
	);
	const cssValue = size + 'pt';

	root.style.setProperty('--wiki-reading-font-size', cssValue);

	if (fontSizeInput) fontSizeInput.value = String(size);
	if (fontSizeOutput) fontSizeOutput.textContent = cssValue;

	if (remember) {
		writeStorage(READING_SETTINGS_KEYS.fontSize, String(size));
	}
}

function applyParagraphGap(value: number, remember = true): void {
	const gap = clampNumber(
		value,
		READING_LIMITS.paragraphGap.min,
		READING_LIMITS.paragraphGap.max
	);
	const cssValue = formatGap(gap) + 'em';

	root.style.setProperty('--wiki-paragraph-gap', cssValue);

	if (paragraphGapInput) paragraphGapInput.value = String(gap);
	if (paragraphGapOutput) paragraphGapOutput.textContent = cssValue;

	if (remember) {
		writeStorage(READING_SETTINGS_KEYS.paragraphGap, String(gap));
	}
}

function getInitialPalette(): Palette {
	const saved = readStorage(READING_SETTINGS_KEYS.palette);
	if (isPalette(saved)) return saved;

	return readStorage('starlight-theme') === 'dark' ? 'dark' : 'paper';
}

function getInitialLayout(): ReadingLayout {
	const saved = readStorage(READING_SETTINGS_KEYS.layout);
	return isReadingLayout(saved)
		? saved
		: DEFAULT_READING_SETTINGS.layout;
}

function getInitialCjkFont(): CjkFont {
	const saved = readStorage(READING_SETTINGS_KEYS.cjkFont);
	return isCjkFont(saved) ? saved : DEFAULT_READING_SETTINGS.cjkFont;
}

function getInitialLatinFont(): LatinFont {
	const saved = readStorage(READING_SETTINGS_KEYS.latinFont);
	return isLatinFont(saved) ? saved : DEFAULT_READING_SETTINGS.latinFont;
}

function getInitialFontSize(): number {
	return parseStoredNumber(
		readStorage(READING_SETTINGS_KEYS.fontSize),
		DEFAULT_READING_SETTINGS.fontSize,
		READING_LIMITS.fontSize.min,
		READING_LIMITS.fontSize.max
	);
}

function getInitialParagraphGap(): number {
	return parseStoredNumber(
		readStorage(READING_SETTINGS_KEYS.paragraphGap),
		DEFAULT_READING_SETTINGS.paragraphGap,
		READING_LIMITS.paragraphGap.min,
		READING_LIMITS.paragraphGap.max
	);
}

// 页面加载后同步一次，确保 DOM 控件与服务端首屏设置一致
applyPalette(getInitialPalette());
applyLayout(getInitialLayout());
applyCjkFont(getInitialCjkFont());
applyLatinFont(getInitialLatinFont());
applyFontSize(getInitialFontSize());
applyParagraphGap(getInitialParagraphGap());

paletteButtons.forEach((button) => {
	button.addEventListener('click', () => {
		const palette = button.dataset.paletteOption ?? null;
		if (isPalette(palette)) applyPalette(palette);
	});
});

layoutButtons.forEach((button) => {
	button.addEventListener('click', () => {
		const layout = button.dataset.layoutOption ?? null;
		if (isReadingLayout(layout)) applyLayout(layout);
	});
});

cjkFontSelect?.addEventListener('change', () => {
	const font = cjkFontSelect.value;
	if (isCjkFont(font)) applyCjkFont(font);
});

latinFontSelect?.addEventListener('change', () => {
	const font = latinFontSelect.value;
	if (isLatinFont(font)) applyLatinFont(font);
});

fontSizeInput?.addEventListener('input', () => {
	applyFontSize(Number(fontSizeInput.value));
});

paragraphGapInput?.addEventListener('input', () => {
	applyParagraphGap(Number(paragraphGapInput.value));
});

resetButton?.addEventListener('click', () => {
	Object.values(READING_SETTINGS_KEYS).forEach(removeStorage);

	applyPalette(DEFAULT_READING_SETTINGS.palette, false);
	applyLayout(DEFAULT_READING_SETTINGS.layout, false);
	applyCjkFont(DEFAULT_READING_SETTINGS.cjkFont, false);
	applyLatinFont(DEFAULT_READING_SETTINGS.latinFont, false);
	applyFontSize(DEFAULT_READING_SETTINGS.fontSize, false);
	applyParagraphGap(DEFAULT_READING_SETTINGS.paragraphGap, false);
});

// 点击面板外部时收起
document.addEventListener('click', (event) => {
	if (!(event.target instanceof Node)) return;

	if (
		settingsPanel &&
		settingsPanel.open &&
		!settingsPanel.contains(event.target)
	) {
		settingsPanel.open = false;
	}
});

// Escape 收起并把焦点还给入口按钮
document.addEventListener('keydown', (event) => {
	if (event.key !== 'Escape' || !settingsPanel?.open) return;

	settingsPanel.open = false;
	settingsPanel.querySelector('summary')?.focus();
});