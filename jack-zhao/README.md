# Jack Zhao · Engineering notes

本目录是 V3 的 Astro 源码。仓库根目录仍保留 V2.1，构建产物只写入本目录的 dist。不要用旧 Hexo 部署命令覆盖线上文件。

## 在 Mac 上运行

本次验证使用 Node.js 26、pnpm 11.25 和 Google Chrome。在仓库根目录执行

~~~sh
cd jack-zhao
pnpm install --frozen-lockfile
pnpm dev
~~~

打开终端显示的本地地址，页面前缀为 /。若 4321 已被预览服务占用，先执行 pnpm exec astro preview stop。开发时修改文件后浏览器会刷新。

## 跟着一篇文章读代码

1. 在 src/content/blog 新建 hello.md，复制下方示例。path 使用唯一相对路径，日期用引号包住。
2. src/content.config.ts 定义每个字段。src/posts.ts 过滤草稿并按日期倒序排列。把 draft 改为 false 后，首页、Writing、RSS 都会更新。
3. src/pages/[...path].astro 在构建时枚举路径并渲染正文。旧文章沿用原日期、大小写和中文路径。
4. src/layouts/Site.astro 管理导航、主题和页面元信息。src/styles/global.css 定义配色和断点。首页的波形由 Wave.astro 在构建时生成 SVG。
5. Writing 搜索仅匹配标题、日期及标签。旧文图片仍依赖外部图床，加载失败会显示原图链接。

~~~markdown
---
title: "Notes on testing payments"
date: "2027-01-15"
lang: en
path: writing/testing-payments
tags: Engineering
draft: true
---

What should happen when a payment times out?
~~~

## 验证发布版本

先停止开发服务，再运行

~~~sh
pnpm check
pnpm build
pnpm preview --host 127.0.0.1
pnpm test
~~~

测试要求预览服务运行在 http://127.0.0.1:4321/ 。也可设置 PREVIEW_URL 指向其他本地预览地址，末尾保留斜杠。测试拦截外部资源以验证图片失败处理。新增文章后测试根据构建产物统计文章数量。

## 发布边界

正式地址为 https://unbelievable-9.github.io/ 。PR 只执行检查。仓库改名为 unbelievable-9.github.io 并在 Settings → Pages 选择 GitHub Actions 后，master 上的推送或手动运行 Astro Pages 可发布 dist。旧前缀由 scripts/legacy.mjs 生成跳转页，旧标签、分类和分页统一转到 Writing。上线后检查首页、RSS、中文旧链接和代码复制。若需回滚，恢复原仓库名与原 Pages 发布源，原首页仍在根目录。
