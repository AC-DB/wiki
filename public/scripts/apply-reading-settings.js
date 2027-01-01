(() => {
	/*
	 * 在页面首次绘制前恢复外观与阅读设置。
	 * 此文件通过 Starlight 的 head 配置同步加载。
	 */
	try {
		const root = document.documentElement;
		const storage = window.localStorage;

		// 背景配色
		const palette = storage.getItem('wiki-appearance');
		const validPalettes = ['gray', 'green', 'paper', 'dark'];

		if (palette && validPalettes.includes(palette)) {
			root.dataset.palette = palette;
			root.dataset.theme = palette === 'dark' ? 'dark' : 'light';
		}

		// 保存服务端原本具备的栏位，供设置面板稍后恢复使用
		root.dataset.wikiCanSidebar = String(
			root.hasAttribute('data-has-sidebar'),
		);
		root.dataset.wikiCanToc = String(root.hasAttribute('data-has-toc'));

		// 页面布局：根据保存设置移除不显示的栏位
		const layout = storage.getItem('wiki-reading-layout');
		const validLayouts = ['full', 'hide-toc', 'hide-nav', 'clean'];

		if (layout && validLayouts.includes(layout)) {
			const hideSidebar = layout === 'hide-nav' || layout === 'clean';
			const hideToc = layout === 'hide-toc' || layout === 'clean';

			if (hideSidebar) root.removeAttribute('data-has-sidebar');
			if (hideToc) root.removeAttribute('data-has-toc');

			root.dataset.readingLayout = layout;
		}

		// 中文字体和西文字体
		const cjkFont = storage.getItem('wiki-reading-cjk-font');
		if (cjkFont && ['hei', 'song', 'kai'].includes(cjkFont)) {
			root.dataset.cjkFont = cjkFont;
		}

		const latinFont = storage.getItem('wiki-reading-latin-font');
		if (latinFont && ['sans', 'serif', 'mono'].includes(latinFont)) {
			root.dataset.latinFont = latinFont;
		}

		// 正文字体大小：8pt 到 20pt
		const rawFontSize = storage.getItem('wiki-reading-font-size');
		if (rawFontSize !== null) {
			const fontSize = Number(rawFontSize);
			if (Number.isFinite(fontSize)) {
				const size = Math.min(20, Math.max(8, fontSize));
				root.style.setProperty('--wiki-reading-font-size', size + 'pt');
			}
		}

		// 段落间距：0.25em 到 2.5em
		const rawParagraphGap = storage.getItem('wiki-reading-paragraph-gap');
		if (rawParagraphGap !== null) {
			const paragraphGap = Number(rawParagraphGap);
			if (Number.isFinite(paragraphGap)) {
				const gap = Math.min(2.5, Math.max(0.25, paragraphGap));
				const value = String(Number(gap.toFixed(2)));
				root.style.setProperty('--wiki-paragraph-gap', value + 'em');
			}
		}
	} catch {
		// 本地存储不可用时使用 CSS 默认值
	}
})();