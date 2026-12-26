// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://wiki.atsuko.top',
	integrations: [
		starlight({
			title: 'ATSUKO 知识库',
			// 用自定义顶栏替换 Starlight 默认 Header
			components: {
				Header: './src/components/wiki/WikiHeader.astro',
				Sidebar: './src/components/wiki/WikiSidebar.astro',
			},
			locales: {
				root: {
					label: '简体中文',
					lang: 'zh-CN',
				},
			},
		}),
	],
});
