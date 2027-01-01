# ATSUKO 知识库

ATSUKO 知识库是一个使用 Astro 与 Starlight 构建的简体中文知识网站，目标是对文章和专题资料进行可追溯、可维护的整理。

项目参考 Starlight Folio 的纸墨阅读体验，但只将 Folio 作为设计参考，不把它作为站点依赖。导航、主题、阅读设置和分类展示均由本项目按需实现。

## 当前状态

网站仍在建设阶段，目前包含：

- 中文知识库首页。
- 文章分类与嵌套目录。
- 文章卡片总览。
- 与文章板块对应的独立侧边栏。
- 自定义顶栏、搜索入口和分类入口。
- 纸墨风格主题与四套背景色。
- 外观与阅读设置面板。
- 正文字号、段落间距和中外文字体选择。
- 页面布局切换与本地设置记忆。

当前导航包含“文章”和“分类”。公开仓库暂不包含书籍正文或书籍资源，书籍板块将在确定合适的内容来源和存放方式后再启用。

站点规划地址为：<https://wiki.atsuko.top>。

## 主要功能

### 内容与分类

- 目录层级直接决定分类树，不再维护集中式分类 JSON。
- 每个分类通过同目录的 <code>index.md</code> 或 <code>index.mdx</code> 提供标题、简介和排序。
- 普通 Markdown 文件是所在分类的直属内容。
- 分类数量、子树累计数量和导航链接由程序自动生成。
- 缺少分类首页或目录结构不合法时，构建会给出明确错误。

### 导航与分类总览

- 顶栏提供“文章”“分类”、搜索和外观设置入口。
- 分类总览使用紧凑卡片展示文章分类及子分类。
- 文章侧栏支持多层嵌套、当前路径自动展开和展开状态记忆。
- 分类与直属内容按 frontmatter 中的 <code>sidebar.order</code> 排序。

### 外观与阅读

- 灰色、绿色、米色、深色四套背景配色。
- 中文字体与西文字体独立选择。
- 正文字号和段落间距实时调整。
- 全部显示、隐藏目录、隐藏导航、清爽模式。
- 设置保存在浏览器本地存储中。
- 首屏同步脚本在正文绘制前恢复设置，减少跨页面闪烁。

## 技术栈

- Astro 7
- Starlight
- TypeScript
- 原生 CSS 与浏览器脚本
- Pagefind 搜索
- Sharp 图片处理

## 快速开始

~~~powershell
pnpm install
pnpm run dev
~~~

开发地址默认为：<http://localhost:4321>。

正式构建：

~~~powershell
pnpm build
~~~

本地预览构建结果：

~~~powershell
pnpm preview
~~~

## 目录结构

~~~text
wiki/
├── docs/                         项目详细文档
├── public/
│   └── scripts/
│       └── apply-reading-settings.js
├── src/
│   ├── components/
│   │   ├── reading/              外观与阅读设置界面
│   │   └── wiki/                 顶栏、侧栏和分类卡片
│   ├── content/docs/             网站内容
│   ├── lib/
│   │   ├── reading-settings.ts   阅读设置定义
│   │   └── wiki/content-tree.ts  分类树生成
│   ├── scripts/
│   │   └── reading-settings.ts   阅读设置客户端交互
│   └── styles/
│       └── custom.css            全局主题变量和布局样式
├── astro.config.mjs
├── package.json
└── pnpm-lock.yaml
~~~

## 文档

- [文档目录](docs/README.md)
- [系统架构](docs/architecture.md)
- [内容与分类维护](docs/content-guide.md)
- [外观与阅读设置](docs/reading-settings.md)
- [开发与维护流程](docs/development.md)

## 内容原则

- 正式内容优先记录来源、适用范围和核对日期。
- 分类使用稳定的英文目录名，中文标题写在 frontmatter 中。
- 不把已有书籍全部转换后的正文直接加入公开仓库。
- 新增功能前先确认数据来源、保存位置和模块职责。