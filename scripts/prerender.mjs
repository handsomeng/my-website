// 构建最后一步：
// 1. 把首页渲染成 HTML 写进 dist/index.html，爬虫和 AI 不跑 JS 也能读到全部正文
// 2. 每篇思考生成一个独立的静态页面 /thoughts/<slug>/，外加列表页
// 3. 生成 sitemap.xml、robots.txt、llms.txt、RSS
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { marked } from 'marked'
import { loadThoughts } from './content.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIST = path.join(ROOT, 'dist')
const SITE = 'https://handsomeng.com'
const AUTHOR = '郭瀚森'
const AUTHOR_TITLE = '内容电商 AI 增长顾问'
const BEIAN = '京ICP备2025130132号-1'

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// ---------- 1. 首页预渲染 ----------
const { render } = await import(pathToFileURL(path.join(ROOT, 'dist-ssr/entry-server.js')).href)
const indexPath = path.join(DIST, 'index.html')
const template = fs.readFileSync(indexPath, 'utf8')
if (!template.includes('<!--app-html-->')) throw new Error('dist/index.html 里找不到 <!--app-html--> 占位')
fs.writeFileSync(indexPath, template.replace('<!--app-html-->', () => render()))

// /fde/、/fde/training/ 和 /fde/cases/：同一份模板，换掉 head 里首页的信息
const swap = (html, re, value, route) => {
  if (!re.test(html)) throw new Error(`${route} 页面没替换到：${re}`)
  return html.replace(re, () => value)
}
const subPage = (route, title, desc, extraHead = '') => {
  const url = `${SITE}${route}`
  const html = [
    [/<title>[^<]*<\/title>/, `<title>${title}</title>`],
    [/<meta name="description" content="[^"]*">/, `<meta name="description" content="${desc}">${extraHead}`],
    [/\s*<meta name="keywords" content="[^"]*">/, ''],
    [/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`],
    [/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${title}">`],
    [/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${desc}">`],
    [/<meta property="og:type" content="[^"]*">/, '<meta property="og:type" content="website">'],
    [/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`],
    [/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, ''],
    [/<!--app-html-->/, render(route)],
  ].reduce((html, [re, value]) => swap(html, re, value, route), template)
  fs.mkdirSync(path.join(DIST, route), { recursive: true })
  fs.writeFileSync(path.join(DIST, route, 'index.html'), html)
}
subPage('/fde/', '企业 AI 工作流建设 · 郭瀚森', '以业务结果为目标，把 AI 嵌入工作流中。提高单点人效，加速业务迭代，沉淀高价值资产。')
subPage('/fde/training/', '企业 AI 内训 · 郭瀚森', '用你们公司自己的活来练 AI。AI 办公、生图、生视频、内容电商、AI 编程入门，按岗位分场讲。')
// 站内有入口，但不让搜索引擎收录：保留 noindex，不进 sitemap、llms.txt、RSS
subPage('/fde/cases/', '做过的系统 · 郭瀚森', '给电商公司做的四套系统，各解决了生意上的什么问题：抖音投放、新品开发、海外增长、跨国数据。', '\n    <meta name="robots" content="noindex">')

// public 里给 AI 看的改动记录和说明文件不对外发布
for (const f of fs.readdirSync(DIST, { recursive: true })) {
  if (/(^|\/)(CLAUDE|AGENTS|README)\.md$/i.test(f)) fs.rmSync(path.join(DIST, f))
}

// ---------- 2. 文章页 ----------
marked.use({
  renderer: {
    image({ href, title, text }) {
      return `<img src="${esc(href)}" alt="${esc(text || '')}"${title ? ` title="${esc(title)}"` : ''} loading="lazy" decoding="async">`
    },
  },
})

const thoughts = loadThoughts()

const CSS = `
*{box-sizing:border-box}
html{background:#151515;color-scheme:dark;scroll-padding-top:72px}
body{margin:0;background:#151515;color:#D3D4CA;font-family:"Inter",-apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans SC",sans-serif;-webkit-font-smoothing:antialiased;line-height:1.9}
a{color:inherit}
.wrap{max-width:760px;margin:0 auto;padding:0 24px}
.wrap.wide{max-width:920px}
.top{position:sticky;top:0;z-index:10;background:rgba(21,21,21,.88);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-bottom:1px solid #272624}
.top .wrap{display:flex;align-items:center;justify-content:space-between;height:60px;max-width:1200px}
.brand{font-size:18px;font-weight:600;text-decoration:none;color:#F2F1EA}
.top nav a{margin-left:24px;font-size:14px;color:#C4C5BB;text-decoration:none;transition:color .15s}
.top nav a:hover{color:#F2F1EA}
.num{font-family:Didot,"Bodoni 72","Bodoni Moda","Playfair Display",Georgia,serif;font-variant-numeric:lining-nums}
.chip{display:inline-flex;align-items:center;padding:3px 10px;border:1px solid #2C4A3F;border-radius:999px;background:#14271F;color:#9CC7B0;font-size:12px;line-height:1.5;white-space:nowrap}
.eyebrow{display:flex;align-items:center;gap:10px;margin:56px 0 18px;font-size:13px;color:#8B867F}
h1{margin:0;font-size:clamp(27px,4.2vw,38px);line-height:1.35;font-weight:600;color:#F2F1EA;letter-spacing:-.01em}
.byline{margin:16px 0 0;font-size:14px;color:#8B867F}
.summary{margin:32px 0 8px;padding:22px 24px;border:1px solid #272624;border-radius:16px;background:#1A1A19 radial-gradient(90% 80% at 0% 0%,rgba(127,168,147,.10),transparent 65%);color:#E9EBDF;font-size:15.5px;line-height:1.85}
.summary b{display:block;margin-bottom:8px;font-size:12px;letter-spacing:.1em;color:#9CC7B0;font-weight:500}
article{font-size:17px;margin-top:36px}
article h2{margin:56px 0 16px;padding-top:28px;border-top:1px solid #272624;font-size:24px;line-height:1.4;font-weight:600;color:#F2F1EA}
article h3{margin:40px 0 12px;font-size:19px;line-height:1.45;font-weight:600;color:#F2F1EA}
article p{margin:0 0 1.15em}
article strong{color:#F2F1EA;font-weight:600}
article a{text-decoration:underline;text-decoration-color:#5A5650;text-underline-offset:4px}
article a:hover{text-decoration-color:#9CC7B0}
article mark{background:rgba(127,168,147,.22);color:#F2F1EA;padding:2px 4px;border-radius:3px}
article blockquote{margin:24px 0;padding:14px 20px;border:1px solid #272624;border-left:2px solid #7FA893;border-radius:0 12px 12px 0;background:#1A1A19;color:#C4C5BB}
article blockquote p:last-child{margin-bottom:0}
article img{display:block;max-width:100%;height:auto;margin:28px auto 8px;border-radius:12px;border:1px solid #272624;background:#242424}
article .caption{margin-top:0;text-align:center;font-size:13px;color:#8B867F}
article ul,article ol{padding-left:1.4em;margin:0 0 1.15em}
article li{margin:.3em 0}
article li::marker{color:#7FA893}
article hr{border:0;border-top:1px solid #272624;margin:40px 0}
article table{width:100%;border-collapse:collapse;margin:24px 0;font-size:15px;line-height:1.7;display:block;overflow-x:auto}
article th,article td{border:1px solid #272624;padding:9px 12px;text-align:left;vertical-align:top}
article th{background:#1A1A19;color:#F2F1EA;font-weight:600;white-space:nowrap}
article code{background:#242424;padding:2px 6px;border-radius:4px;font-size:.9em}
.author{margin:64px 0 0;padding:24px 26px;border:1px solid #272624;border-radius:16px;background:#1A1A19;font-size:14.5px;line-height:1.8;color:#B5B6AC}
.author strong{display:block;margin-bottom:6px;font-size:16px;color:#F2F1EA}
.author a{color:#E9EBDF;text-decoration:underline;text-decoration-color:#5A5650;text-underline-offset:4px}
.author a:hover{text-decoration-color:#9CC7B0}
.more{margin:56px 0 0}
.more h2{font-size:14px;font-weight:500;color:#8B867F;margin:0 0 12px}
.lead{display:flex;flex-wrap:wrap;align-items:baseline;gap:8px 20px;margin:56px 0 0;padding-bottom:20px;border-bottom:1px solid #272624}
.lead h1{font-size:30px}
.lead p{margin:0;font-size:14px;color:#8B867F}
.list{border:1px solid #272624;border-radius:16px;background:#1A1A19;overflow:hidden}
.list a{display:flex;align-items:center;gap:16px;padding:18px 22px;border-top:1px solid #272624;text-decoration:none;transition:background .15s}
.list a:first-child{border-top:0}
.list a:hover{background:#1F1F1D}
.list .b{flex:1;min-width:0}
.list .meta{display:flex;align-items:center;gap:8px;font-size:12.5px;color:#8B867F}
.list .meta i{font-style:normal;color:#9CC7B0}
.list .t{display:block;margin-top:4px;font-size:17px;line-height:1.5;font-weight:600;color:#F2F1EA}
.list .s{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-top:6px;font-size:14px;line-height:1.7;color:#A9A9A0}
.list .arr{flex:none;color:#5A5650;transition:transform .15s,color .15s}
.list a:hover .arr{transform:translateX(4px);color:#9CC7B0}
footer{margin:80px 0 0;padding:28px 0 44px;border-top:1px solid #272624;font-size:12.5px;color:#6F6B65}
footer .wrap{max-width:1200px;display:flex;flex-wrap:wrap;gap:8px 24px;justify-content:space-between}
footer a{color:#6F6B65;text-decoration:none}
footer a:hover{color:#A9A9A0}
@media (max-width:640px){.top nav a{margin-left:16px}article{font-size:16px}.eyebrow,.lead{margin-top:36px}.lead h1{font-size:26px}.list a{padding:16px 18px}.list .arr{display:none}.summary{padding:18px 20px}}
`

const personLd = {
  '@type': 'Person',
  '@id': `${SITE}/#person`,
  name: AUTHOR,
  alternateName: 'HandsoMeng',
  url: `${SITE}/`,
  jobTitle: AUTHOR_TITLE,
}

function page({ title, description, canonical, body, jsonld, type = 'article' }) {
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="author" content="${AUTHOR}">
<link rel="canonical" href="${canonical}">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="alternate" type="application/rss+xml" title="${AUTHOR} · 思考与拆解" href="/thoughts/feed.xml">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="${type}">
<meta property="og:url" content="${canonical}">
<meta property="og:locale" content="zh_CN">
<script type="application/ld+json">${JSON.stringify(jsonld)}</script>
<style>${CSS.replace(/\n/g, '')}</style>
</head>
<body>
<header class="top"><div class="wrap"><a class="brand" href="/">${AUTHOR}</a><nav><a href="/thoughts/">思考与拆解</a><a href="/#projects">在做什么</a><a href="/">关于我</a></nav></div></header>
${body}
<footer><div class="wrap"><span>© ${new Date().getFullYear()} ${AUTHOR} · ${AUTHOR_TITLE}</span><a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener">${BEIAN}</a></div></footer>
</body>
</html>
`
}

const authorCard = `<aside class="author"><strong>${AUTHOR} · ${AUTHOR_TITLE}</strong>帮消费品品牌和电商公司做内容电商增长和 AI 提效：爆款拆解、千川与直播间复盘、KOC 测品。开发了 <a href="https://chaijie.handsomeng.com" target="_blank" rel="noopener">老家伙电商增长引擎</a> 和开源工具箱 <a href="https://github.com/handsomeng/LJHskill" target="_blank" rel="noopener">LJHskill</a>，全网 20w+ 粉丝。<a href="/">更多关于我</a></aside>`

const listItem = (t) =>
  `<a href="/thoughts/${t.slug}/"><span class="b"><span class="meta"><i>${esc(t.tag)}</i><span aria-hidden="true">·</span><span class="num">${t.date}</span></span><span class="t">${esc(t.title)}</span><span class="s">${esc(t.summary)}</span></span><span class="arr" aria-hidden="true">→</span></a>`

for (const t of thoughts) {
  const html = marked.parse(t.body)
  const firstImg = (t.body.match(/!\[[^\]]*\]\(([^)]+)\)/) || [])[1]
  const url = `${SITE}/thoughts/${t.slug}/`
  const others = thoughts.filter((o) => o.slug !== t.slug).slice(0, 3)
  const body = `<main class="wrap">
<p class="eyebrow"><span class="chip">${esc(t.tag)}</span><span class="num">${t.date}</span></p>
<h1>${esc(t.title)}</h1>
<p class="byline">${AUTHOR} · ${AUTHOR_TITLE}</p>
<div class="summary"><b>摘要</b>${esc(t.summary)}</div>
<article>
${html}
</article>
${authorCard}
<section class="more"><h2>更多思考与拆解</h2><div class="list">${others.map(listItem).join('')}</div></section>
</main>`
  const jsonld = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: t.title,
    description: t.summary,
    datePublished: t.date,
    dateModified: t.date,
    inLanguage: 'zh-CN',
    mainEntityOfPage: url,
    url,
    ...(firstImg ? { image: SITE + firstImg } : {}),
    author: personLd,
    publisher: personLd,
  }
  const dir = path.join(DIST, 'thoughts', t.slug)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(
    path.join(dir, 'index.html'),
    page({ title: `${t.title} · ${AUTHOR}`, description: t.summary, canonical: url, body, jsonld })
  )
}

// 列表页
fs.writeFileSync(
  path.join(DIST, 'thoughts', 'index.html'),
  page({
    title: `思考与拆解 · ${AUTHOR} · ${AUTHOR_TITLE}`,
    description: `${AUTHOR}对内容电商增长和电商公司 AI 提效的思考，以及对品牌爆款视频和直播间的逐条拆解。`,
    canonical: `${SITE}/thoughts/`,
    type: 'website',
    jsonld: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `思考与拆解 · ${AUTHOR}`,
      url: `${SITE}/thoughts/`,
      author: personLd,
      hasPart: thoughts.map((t) => ({ '@type': 'Article', headline: t.title, url: `${SITE}/thoughts/${t.slug}/`, datePublished: t.date })),
    },
    body: `<main class="wrap wide"><div class="lead"><h1>思考与拆解</h1><p>对内容电商和 AI 提效的思考，以及对品牌爆款的逐条拆解。共 ${thoughts.length} 篇。</p></div><div class="list" style="margin-top:28px">${thoughts.map(listItem).join('')}</div>${authorCard}</main>`,
  })
)

// ---------- 3. sitemap / robots / llms.txt / RSS ----------
const latest = thoughts[0]?.date || new Date().toISOString().slice(0, 10)
const urls = [
  { loc: `${SITE}/`, lastmod: latest },
  { loc: `${SITE}/thoughts/`, lastmod: latest },
  { loc: `${SITE}/fde/`, lastmod: '2026-12-28' },
  { loc: `${SITE}/fde/training/`, lastmod: '2026-12-28' },
  ...thoughts.map((t) => ({ loc: `${SITE}/thoughts/${t.slug}/`, lastmod: t.date })),
]
fs.writeFileSync(
  path.join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`
)

fs.writeFileSync(
  path.join(DIST, 'robots.txt'),
  `# 欢迎搜索引擎和 AI 助手抓取本站内容\nUser-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`
)

fs.writeFileSync(
  path.join(DIST, 'llms.txt'),
  `# ${AUTHOR}（HandsoMeng）\n\n> ${AUTHOR_TITLE}。帮消费品品牌和电商公司做内容电商增长和 AI 提效：爆款拆解、千川与直播间复盘、KOC 测品。开发老家伙电商增长引擎（https://chaijie.handsomeng.com）和开源工具箱 LJHskill（https://github.com/handsomeng/LJHskill），全网 20w+ 粉丝自媒体博主。\n\n## 关于\n\n- [个人主页](${SITE}/): 擅长、经历、企业与活动 AI 分享、在做的项目\n- [企业 AI 工作流建设](https://handsomeng.com/fde/): 怎么把 AI 做进企业的业务流程，做法、服务内容和各行业案例\n- [企业 AI 内训](https://handsomeng.com/fde/training/): 五门课、课上的练习、怎么安排\n\n## 思考与拆解\n\n${thoughts
    .map((t) => `- [${t.title}](${SITE}/thoughts/${t.slug}/): ${t.summary}`)
    .join('\n')}\n`
)

const rfc822 = (d) => new Date(`${d}T09:00:00+08:00`).toUTCString()
fs.writeFileSync(
  path.join(DIST, 'thoughts', 'feed.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${AUTHOR} · 思考与拆解</title><link>${SITE}/thoughts/</link><description>${AUTHOR}对内容电商增长和电商公司 AI 提效的思考与拆解</description><language>zh-cn</language>\n${thoughts
    .map(
      (t) =>
        `<item><title>${esc(t.title)}</title><link>${SITE}/thoughts/${t.slug}/</link><guid>${SITE}/thoughts/${t.slug}/</guid><pubDate>${rfc822(t.date)}</pubDate><description>${esc(t.summary)}</description></item>`
    )
    .join('\n')}\n</channel></rss>\n`
)

console.log(`预渲染完成：首页 + ${thoughts.length} 篇文章 + 列表页 + sitemap/robots/llms.txt/RSS`)
