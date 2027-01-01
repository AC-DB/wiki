# 内容与分类维护

## 基本模型

内容位于 <code>src/content/docs</code>。目录层级直接决定分类层级，不再维护集中式分类 JSON。

基本规则：

- 分类目录必须有 <code>index.md</code> 或 <code>index.mdx</code>。
- 分类首页的 <code>title</code> 是侧栏和卡片中的显示名称。
- 分类首页的 <code>description</code> 用于摘要与页面描述。
- <code>sidebar.order</code> 控制同级顺序，数字越小越靠前。
- 普通 Markdown 是所在分类的直属内容。
- 普通内容所在目录没有分类首页时，构建会报错。
- 子分类必须具有完整的父级分类首页链。

## 当前目录示例

~~~text
src/content/docs/
├── index.mdx
├── articles/
│   ├── index.mdx
│   └── postgraduate-exam/
│       ├── index.mdx
│       └── mathematics/
│           ├── index.mdx
│           └── 2025/
│               ├── index.mdx
│               ├── multiple-choice.md
│               ├── fill-in-the-blank.md
│               └── free-response.md
└── categories/
    └── index.mdx
~~~

对应侧栏层级：

~~~text
文章首页
考研真题
└── 考研数学
    └── 2025 年
        ├── 选择题
        ├── 填空题
        └── 大题
~~~

## 分类首页

在分类目录中创建 <code>index.mdx</code>：

~~~mdx
---
title: 考研数学
description: 考研数学真题与复习资料。
sidebar:
  order: 10
---

这里汇总考研数学的分类和文章。
~~~

- <code>title</code> 必填。
- <code>description</code> 可选。
- <code>sidebar.order</code> 可选；未填写时排在最后。
- 分类首页本身不计入文章数量。

## 普通内容

普通文章使用 <code>.md</code>，不需要填写分类、父级或 slug：

~~~md
---
title: 选择题
description: 2025 年考研数学选择题资料。
sidebar:
  order: 10
---

这里整理选择题的题目、答案和解析。
~~~

文件的位置决定：

- 所属板块。
- 所属分类。
- 页面网址。
- 在侧栏中的父节点。

文件名使用小写英文、数字和连字符，中文标题写在 frontmatter 中。

## 排序

同级分类与直属内容使用同一个排序序列：

1. <code>sidebar.order</code> 较小的排在前面。
2. 排序值相同时按标题排序。
3. 仍然相同时分类排在直属内容前面。
4. 没有填写排序值的内容排在最后。

文件系统顺序和 Git 目录顺序不作为显示顺序。

## 数量与可见性

- 普通内容计入数量。
- 分类首页不计入数量。
- 父分类数量包含所有子分类的累计内容。
- 每个分类都有首页，所以当前模型中没有“只有分组、没有首页”的分类节点。

## 图片

每篇文章或书籍的图片可以放在所属内容目录的 <code>assets</code> 子目录：

~~~text
articles/
└── example/
    ├── index.mdx
    ├── chapter.md
    └── assets/
        └── figures/
            └── figure-01.jpg
~~~

Markdown 中使用相对路径：

~~~md
![变量在内存中的表示](./assets/figures/figure-01.jpg)
~~~

格式建议：

- 照片、书封：JPG 源图。
- 含文字截图：PNG 或高压缩质量 WebP。
- 图标和可重画的结构图：SVG。
- 不把大图放进 <code>public/</code>，除非明确不需要 Astro 优化。
- 图片名称使用稳定英文短名，中文说明写在替代文字和图注中。

## 语言范围

当前站点为简体中文单语：

- 中文使用根路径。
- 暂不创建英文站和语言切换。
- 以后需要英文时，再增加独立语言目录，不提前维护空内容。

## 书籍与版权

公开仓库当前不包含书籍正文、章节图片或转换后的电子书全文。

以后启用书籍板块时，应分别确认：

- 内容是否有权放入公开仓库。
- 全文阅读是否应放进需要登录的私人书架。
- 大型图片和章节是否适合进入公开静态构建。

书目页、个人阅读笔记和受版权保护的电子书全文属于不同范围。