# 开发与维护流程

## 常用命令

~~~powershell
pnpm install
pnpm run dev
pnpm build
pnpm preview
~~~

- <code>pnpm run dev</code>：启动本地开发服务器。
- <code>pnpm build</code>：生成正式静态站点到 <code>dist/</code>。
- <code>pnpm preview</code>：本地预览正式构建。
- 项目尚未配置独立的 <code>astro check</code> 脚本；以后安装类型检查工具后再加入。

## Git 协作

- Git 提交由项目维护者自行执行。
- 每个提交只包含一个明确目标。
- 重构和功能开发分开提交。
- 依赖升级单独提交。
- 提交前查看 <code>git status</code>。
- 改动公开内容前确认版权和敏感信息。

建议提交前执行：

~~~powershell
git status --short
pnpm build
~~~

## 开发服务器缓存

Astro 组件脚本模式变化、全局样式调整或依赖变化后，HMR 可能保留旧模块。遇到旧顶栏、旧脚本或虚拟脚本地址错误时：

1. 停止开发服务器。
2. 删除可再生缓存。
3. 重新启动。
4. 强制刷新浏览器。

~~~powershell
Remove-Item -Recurse -Force .astro -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force node_modules\.vite -ErrorAction SilentlyContinue
pnpm run dev
~~~

不要删除 <code>src</code>、<code>public</code>、配置文件和锁文件来排查这类问题。

## 依赖升级

- 不在功能改造过程中顺便升级框架。
- 先查看当前版本与兼容范围。
- 单独创建升级提交。
- 升级后检查自定义 Header、Sidebar、阅读设置和构建结果。

如果默认镜像缺少新版本所需依赖：

- 暂时不升级，继续使用当前可运行版本。
- 或只为当次命令临时使用 npm 官方源。
- 不手动安装不满足版本范围的子依赖。

## 修改内容的流程

1. 确定板块和分类目录。
2. 确认分类目录已有 <code>index.md/mdx</code>。
3. 新建内容 Markdown。
4. 填写 <code>title</code>、<code>description</code>、<code>sidebar.order</code>。
5. 图片放入对应 <code>assets</code> 目录。
6. 启动开发服务器检查。
7. 运行 <code>pnpm build</code>。

## 修改代码的流程

1. 先确认数据来源和负责模块。
2. 数据计算放进 <code>src/lib</code>。
3. 浏览器交互放进 <code>src/scripts</code>。
4. Astro 组件只负责结构和展示。
5. 共享保存键、常量与类型放在单一模块。
6. 避免在一个组件中继续追加大型脚本和业务逻辑。

## 修改阅读设置的流程

同时检查：

- <code>src/lib/reading-settings.ts</code>
- <code>src/scripts/reading-settings.ts</code>
- <code>src/components/reading/ReadingSettings.astro</code>
- <code>public/scripts/apply-reading-settings.js</code>
- <code>src/styles/custom.css</code>

首屏恢复脚本与客户端脚本必须使用相同保存键和合法值。

## 修改导航或侧栏的流程

同时检查：

- <code>src/components/wiki/WikiHeader.astro</code>
- <code>src/components/wiki/WikiSidebar.astro</code>
- <code>src/components/wiki/WikiSidebarBranch.astro</code>
- <code>src/lib/wiki/content-tree.ts</code>
- <code>astro.config.mjs</code>

内容树只负责数据，组件不重复扫描目录和统计数量。

## 功能完成标准

一个功能至少满足：

- 目标只有一个且可以描述清楚。
- 页面结构、样式、数据与交互职责清楚。
- 不重复维护保存键、分类或数量。
- 桌面与窄屏都可用。
- 刷新后状态符合预期。
- <code>pnpm build</code> 成功。
- 没有把临时测试内容、版权内容或缓存文件加入 Git。