# 外观与阅读设置

## 当前功能

设置面板位于顶栏“外观”按钮中，包含：

- 背景色：灰色、绿色、米色、深色。
- 页面布局：
  - 全部显示
  - 隐藏目录
  - 隐藏导航
  - 清爽模式
- 中文字体：黑体、宋体、楷体。
- 西文字体：无衬线、衬线、等宽。
- 正文字体大小：8pt 到 20pt。
- 段落间距：0.25em 到 2.5em。
- 恢复默认。

## 模块职责

### 设置定义

文件：<code>src/lib/reading-settings.ts</code>

包含：

- localStorage 保存键。
- 所有选项列表。
- 类型定义。
- 默认值。
- 字号和间距范围。
- 合法值检查和数值处理。

这里不访问 DOM。

### 客户端交互

文件：<code>src/scripts/reading-settings.ts</code>

负责：

- 查询面板控件。
- 应用根元素属性和 CSS 变量。
- 保存设置。
- 注册按钮、下拉框和滑块事件。
- 恢复默认。
- 点击外部与 Escape 关闭面板。

### 面板组件

文件：<code>src/components/reading/ReadingSettings.astro</code>

只负责：

- 面板 HTML。
- 组件自身样式。
- 导入设置选项与客户端脚本。

### 首屏恢复

文件：<code>public/scripts/apply-reading-settings.js</code>

该脚本在 Starlight 的 <code>head</code> 中同步加载，在正文首次绘制前恢复：

- 背景与深浅模式。
- 页面布局。
- 中文字体。
- 西文字体。
- 字号。
- 段落间距。

它不能直接引用 Astro 打包的 TypeScript 模块，因此会重复使用保存键。修改保存结构时必须同时检查该文件和设置定义模块。

## 本地保存键

| 设置 | 保存键 |
| --- | --- |
| 背景色 | <code>wiki-appearance</code> |
| 页面布局 | <code>wiki-reading-layout</code> |
| 中文字体 | <code>wiki-reading-cjk-font</code> |
| 西文字体 | <code>wiki-reading-latin-font</code> |
| 字号 | <code>wiki-reading-font-size</code> |
| 段落间距 | <code>wiki-reading-paragraph-gap</code> |

背景设置还会同步 Starlight 自己的 <code>starlight-theme</code> 键，避免下一次加载恢复成旧深浅模式。

## 页面根元素状态

阅读设置通过以下属性和 CSS 变量影响页面：

- <code>data-theme</code>：light 或 dark。
- <code>data-palette</code>：gray、green、paper、dark。
- <code>data-reading-layout</code>：full、hide-toc、hide-nav、clean。
- <code>data-cjk-font</code>：hei、song、kai。
- <code>data-latin-font</code>：sans、serif、mono。
- <code>--wiki-reading-font-size</code>。
- <code>--wiki-paragraph-gap</code>。

布局模式会配合 Starlight 的 <code>data-has-sidebar</code> 与 <code>data-has-toc</code> 调整正文可用宽度。

## 主题变量

全局颜色、字体与布局规则位于：

<code>src/styles/custom.css</code>

组件自己的卡片、侧栏和设置面板样式保留在对应 Astro 文件的作用域样式中。

## 增加一个新设置

按以下顺序修改：

1. 在 <code>reading-settings.ts</code> 定义保存键、类型、默认值和合法范围。
2. 在客户端脚本中实现读取、应用、保存、重置和事件监听。
3. 在 <code>ReadingSettings.astro</code> 中增加控件。
4. 如果需要避免首屏闪烁，同时更新 <code>apply-reading-settings.js</code>。
5. 在 <code>custom.css</code> 或相关组件中使用新的根属性或 CSS 变量。
6. 执行构建并测试刷新、跨页面切换和恢复默认。