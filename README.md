# handsomeng.com

郭瀚森的个人主页：内容电商 AI 增长顾问。

## 技术栈

Vite + React 18 + Tailwind CSS 4，动画用 framer-motion，图标用 lucide-react。部署在 Vercel，生产分支是 `codex/personal-homepage-abb91f4`，推送即上线。

## 常用命令

```bash
npm install
npm run dev      # 本地开发
npm run build    # 生产构建，产物在 dist/
npm run lint     # 代码检查
```

## 构建流程

`npm run build` 依次做四件事：

1. `scripts/content.mjs`：读取 `content/thoughts/*.md`，生成文章索引 `src/generated/thoughts.json`
2. `vite build`：打包前端
3. `vite build --ssr src/entry-server.jsx`：打包服务端渲染入口到 `dist-ssr/`
4. `scripts/prerender.mjs`：把首页渲染成静态 HTML，生成 `/thoughts/` 列表页和每篇文章页，以及 sitemap.xml、robots.txt、llms.txt、RSS

首页和文章页不运行 JS 也能读到全部正文，方便搜索引擎和 AI 抓取。

## 目录

```
content/thoughts/     思考与拆解文章（Markdown，带 front matter）
public/               静态资源，原样发布
  images/             头像、活动照片、logo、二维码
  thoughts-img/       文章配图
  talent-finder.html  独立页面：天赋变现挖掘器
scripts/              构建脚本
src/
  AppPortfolio.jsx    首页所有板块的数据
  portfolio/
    PortfolioApp.jsx  板块顺序
    ui.jsx            共用版式组件
    sections/         各板块组件
  components/         星空背景
  hooks/              屏幕宽度判断
docs/                 独立页面说明
```

## 加一篇文章

在 `content/thoughts/` 新建 `slug.md`，front matter 写 `title`、`slug`、`date`、`tag`、`summary`，配图放 `public/thoughts-img/slug/`，然后构建即可。首页「思考与拆解」自动显示最新几篇。

## 注意

- 改首页内容只动 `src/AppPortfolio.jsx`，改版式动 `src/portfolio/`
- `public/` 里的文件会原样发布，不要放内部记录；构建时会自动删掉其中的 CLAUDE.md、AGENTS.md、README.md
