// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://wiki.atsuko.top',
	integrations: [
		starlight({
			title: 'ATSUKO 知识库',

			// 在正文首次绘制前恢复本地阅读设置，避免字号闪烁
			head: [
				{
					tag: 'script',
					attrs: {
						src: '/scripts/apply-reading-settings.js',
					},
				},
			],
			// 加载纸墨主题颜色
			customCss: ['./src/styles/custom.css'],
			// 替换 Starlight 默认 Header 和 Sidebar 组件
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
