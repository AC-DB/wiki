# 系统架构

## 总体分层

本项目采用静态内容驱动结构：

~~~text
内容目录与 frontmatter
        ↓
src/lib/wiki/content-tree.ts
        ↓
分类卡片与侧边栏
~~~

视觉设置使用另一条独立链路：

~~~text
src/lib/reading-settings.ts
        ↓
src/scripts/reading-settings.ts
        ↓
ReadingSettings.astro 与页面根元素属性
~~~

首屏绘制前还会由 <code>public/scripts/apply-reading-settings.js</code> 提前恢复保存设置。

## 内容层

网站内容位于 <code>src/content/docs</code>，由 Starlight 的文档集合加载。

当前主要板块为：

~~~text
articles/            文章板块
categories/          分类总览页面
index.mdx            知识库首页
~~~

目录嵌套就是分类嵌套：

- 分类目录中的 <code>index.md/mdx</code> 是分类节点。
- 普通 Markdown 是当前分类的直属内容。
- 子目录是子分类。
- 板块根目录的 <code>index</code> 是板块首页，不进入分类节点。

## 分类数据层

文件：<code>src/lib/wiki/content-tree.ts</code>。

职责：

- 使用 <code>getCollection('docs')</code> 读取内容集合。
- 根据文件路径判断分类首页与普通内容。
- 根据目录关系构建树形结构。
- 从 frontmatter 读取标题与 <code>sidebar.order</code>。
- 统计当前分类和所有子分类的内容数量。
- 检查普通内容是否有对应分类首页。
- 检查子分类是否有父分类首页。

组件不直接扫描内容集合，只消费这里返回的 <code>WikiCategoryNode</code>。

## 展示组件

### 顶栏

文件：<code>src/components/wiki/WikiHeader.astro</code>。

职责：

- 显示站点标题、主导航、搜索与外观设置入口。
- 响应式切换桌面导航和手机菜单。
- 不负责阅读设置的保存与业务状态。

### 分类卡片

文件：<code>src/components/wiki/CategoryCards.astro</code>。

职责：

- 展示顶层可见分类。
- 展示数量、少量子分类和分类入口。
- 不负责分类树构建。

### 侧栏

文件：

- <code>src/components/wiki/WikiSidebar.astro</code>
- <code>src/components/wiki/WikiSidebarBranch.astro</code>

职责：

- 根据当前网址选择文章板块。
- 递归展示分类与直属内容。
- 有分类首页时允许点击名称进入。
- 箭头只负责展开或折叠。
- 当前路径自动展开。
- 将展开状态保存到 <code>localStorage</code>。

## 阅读设置

阅读设置拆分为三个模块：

- <code>src/lib/reading-settings.ts</code>：保存键、类型、默认值、选项和校验。
- <code>src/scripts/reading-settings.ts</code>：页面内交互、状态应用和恢复默认。
- <code>src/components/reading/ReadingSettings.astro</code>：面板结构、样式和脚本入口。

首屏同步恢复由 <code>public/scripts/apply-reading-settings.js</code> 完成，并在 Starlight 的 <code>head</code> 配置中同步加载。

## Starlight 边界

使用 Starlight 原生能力的部分：

- 内容集合与 Markdown/MDX 路由。
- 文档布局、移动菜单容器与搜索。
- 可访问性基础、Pagefind、网站地图。

自定义的部分：

- 顶栏 <code>Header</code>。
- 侧栏 <code>Sidebar</code>。
- 分类卡片与相关页面。
- 外观和阅读设置。
- 主题变量与部分阅读样式。

升级 Starlight 前应先检查这些覆写组件是否有兼容问题。