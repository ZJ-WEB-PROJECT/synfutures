# Vue 多语言文档站

基于 Vue 3、Vite、Vue I18n 的文档项目。保留深色三栏布局，包含简体中文、繁體中文、English 三种语言，每种语言 69 个章节。无后端、无交易连接，运行时不依赖翻译服务或外部 CDN。

## 本地运行

需要 Node.js 22.12+（本项目已在 Node.js 24 下验证）。

```sh
npm ci
npm run dev
```

打开终端显示的本地地址。默认使用端口 8765；若已被占用，可执行 `npm run dev -- --port 8766`。

```sh
npm test
npm run build
npm run preview
```

`dist/index.html` 是内联资源的正式构建，可直接用浏览器打开，也可以把整个 `dist/` 部署到静态托管服务。构建还会在项目目录的上一级生成 `vue-preview.html`，方便不用启动服务就审阅文案。页面采用 hash 路由，静态服务器不需要配置 SPA 回退。

## 修改文案

- `src/content/zh-CN.json`：简体中文章节和正文。
- `src/content/zh-TW.json`：繁体中文章节和正文，可独立编辑。
- `src/content/en.json`：完整英文章节和正文，可独立编辑。
- `src/locales/`：导航、按钮、栏目名称、项目名称等界面文案。
- `src/styles.css`：配色、排版、响应式布局。
- `src/components/`：顶部栏、章节导航、正文、页内目录和搜索组件。

每个章节包含 `id`、`title`、`group` 和 `sections`。每个段落包含 `title` 与 `html`。正文 HTML 仅用于项目维护者编辑的可信内容，不应直接接收用户输入或未清洗的远程内容。

三种语言必须保持章节顺序、`id`、`group` 和段落数量一致，以便切换语言时保留当前章节和段落。界面文案的键名也应一致，构建前会自动检查。

`#/en/vaults/1` 表示英文金库章节的第二个段落；`#/zh-TW/funding` 表示繁体中文资金费率章节。旧版的 `#funding--1` 链接仍可识别。语言偏好存于浏览器本地；链接中的语言优先，无法使用本地存储时仍可浏览。

繁体初稿通过 OpenCC 从简体转换，并保存为独立语言文件。简体文案更新后，可运行 `npm run generate:traditional` 重新生成繁体文件。此命令会覆盖繁体独立编辑的内容，执行前请保留修改；它不会自动翻译英文。

增加语言时，添加对应的正文和界面文案文件，在 `src/config.js` 的 `LANGUAGES` 中登记，并在 `src/content/index.js` 和 `src/i18n.js` 中导入。界面切换、搜索、页面语言标签和 URL 会随配置使用对应内容。

项目名称在界面语言文件的 `projectName` 中维护；正文中的“项目名称”或“Project Name”可在各语言正文文件中批量替换。英文为当前中文初稿的对应版本，后续产品文案修改应同步维护各语言。

## 检查范围

`npm test` 验证语言和段落链接、旧链接兼容、无效链接处理、各语言全文搜索及搜索排序。`npm run build` 另外验证三语章节完整性、界面翻译键、内部链接和英文未翻译文本。

参考了 Hyperliquid 文档的信息组织方式与视觉布局，正文为独立撰写的项目介绍和规则说明，未包含开发者 API 或代码教程：
https://hyperliquid.gitbook.io/hyperliquid-docs
