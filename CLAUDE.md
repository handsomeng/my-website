2026-03-10 22:45 已扁平化目录到根级，并补全全局深色背景，修复底部滚动露白。
2026-03-10 23:03 已创建并链接 Vercel 项目 `my-website`，连接 GitHub 仓库 `handsomeng/my-website`，将 `handsomeng.com` 与 `www.handsomeng.com` 绑定到当前个人主页分支 `codex/personal-homepage-abb91f4`。
2026-03-10 23:24 已删除 Vercel 全量 SPA 重写规则，避免 `/assets/*.js` 被回写到 `index.html` 导致线上 MIME 报错；同时关闭项目 SSO 保护，允许个人主页公开访问。
2026-04-18 新增政企培训版个人介绍：`src/AppPortfolioGov.jsx`；`main.jsx` 按 `window.location.pathname` 切换版本（`/gov` 路径走政企版）；`vercel.json` 为 `/gov` 精准添加 rewrite，避免再次污染 `/assets/*`。新版补充敞开酒馆 10+ 场 AI 编程分享、西湖 OpenClaw 150 人、水裹 2 场、杭州百人电商培训、上海又名科技等经历。
2026-04-18 拆分政企版「分享」与「项目」：`PortfolioGallery` 新增 `title`/`subtitle` props；`PortfolioApp` 新增可选 `speakingData` 入口，传入后在「在做的项目」之前独立渲染「企业 / 活动 AI 分享」区；政企版新增第 6 条——杭州某创业公司产品 / AI 顾问。
2026-04-18 BioHeader 新增 `taglineTags` 数组入口，主 tagline 保持 1.6rem 大字号，次要身份以 flex-wrap 小字号标签行呈现（B+D 组合），解决长 tagline 折行难看的问题。默认版 tagline 改为「互联网 / 电商增长专家」+ [独立开发 / 20w 粉博主 / 敞开酒馆合伙人]。
2026-04-18 合并政企版到主页：`AppPortfolio.jsx` 集成 `speakingData`（6 条企业/活动 AI 分享）并透传；时间线当前职位改写为「独立开发者 · AI 应用培训讲师 · 企业顾问」，并入 20+ 场线下培训描述；次要标签「20w 粉博主」→「20w 粉自媒体博主」。删除 `AppPortfolioGov.jsx`、`main.jsx` 的路径切换逻辑、`vercel.json` 的 `/gov` rewrite。现在主页一套内容同时服务个人粉丝与政企/B 端受众。
2026-04-18 speaking 模块下新增活动现场缩略图平铺区：`PortfolioApp` 新增 `eventPhotos` 可选 prop，桌面 1 排 9 张（`grid-cols-9`），移动端 3 排 3 张（`grid-cols-3`），`aspect-[4/3]` + `object-cover`；照片放在 `public/images/events/event-1..9.jpg`。
2026-04-18 `PortfolioGallery` 移动端改为手风琴：默认折叠只显示 icon + 标题 + 副标题 + 精选角标 + 展开按钮（ChevronDown 旋转 180°）；点击后 AnimatePresence 展开描述和技术标签。桌面端保持常显不变。卡片内边距、图标、字号也做了移动端压缩。实测单卡高度由 ~600px 降到 ~130-160px。
2026-04-18 `BioHeader` 移动端三处修复：1) 头像 `w-64 h-80` → `w-44 h-56` / `sm:w-52 h-64`，边框 4px → 2px，避免占满屏；2) `taglineTags` 移动端渲染为圆角 chip（有边框），桌面端保持内联 `·` 分隔，彻底消除"行尾孤立分隔符"问题；3) 理念文案 `想用语言和产品...` 字号 1.25rem → 1.05rem + `text-wrap: balance`，消除「感」单字落行。
2026-10-18 阿里云备案核查整改：页脚显示「京ICP备2025130132号-1」并链接 https://beian.miit.gov.cn/（AppPortfolio.jsx 填 beianInfo，GlobalFooter.jsx 包 a 标签）。
2026-12-07 19:10 定位改为内容电商 AI 增长顾问：重写擅长/分享/项目，新增思考（content/thoughts 10 篇）与认可板块，构建时预渲染首页并生成文章页、sitemap、robots、llms.txt；首屏未动。项目从 Mini 归档拉回 Air。
2026-12-07 18:58 终审修复：public/CLAUDE.md 移出发布目录，构建时删掉 dist 内所有 CLAUDE/AGENTS/README.md；导航名字改 span，sameAs 只留 GitHub；文章去掉合作方相关图文。
2026-12-07 19:40 首屏以下 UI 重做：各板块换成各自版式（数字条加卡片、横向时间轴、照片排加两列小格、主卡加小卡、头条加列表），去掉进场动画，文章页和列表页样式同步；未提交未推送。
2026-12-08 15:19 擅长数字条 495 条换成单年操盘 1 亿 GMV，495 案例降为卡片里的举例。
2026-12-08 15:28 首屏头像换成 avatar-2026.jpg（新照片裁 2:3），数字条改为 10 年增长负责人经验。
2026-12-08 15:38 首屏和导航去掉等脚本的入场淡入（initial={false}），网页一到就显示；右侧悬浮联系栏保留原动画。
2026-12-08 15:47 清理代码库：删旧入口、演示页、设计系统、旧服务与头像组件、14 张无用图、Netlify/Cloudflare 配置、5 个无用依赖；屏宽 hook 移到 src/hooks；重写 README。首页产物不变。
2026-12-08 15:51 删除天赋变现挖掘器页面（内嵌过 DeepSeek 密钥）及说明，删除星空背景组件；代码检查零警告。
2026-12-08 motion-samples 分支做 A/B 动效样张：FxLayer.jsx 加 fx.css，网址带 ?fx=a 或 ?fx=b 生效，左下角可切换；未推送未合并。
2026-12-08 16:58 动效定稿（motion-samples 分支）：首屏流动光晕加名字扫光，以下为克制版；去掉 fx 参数和切换器，手机首屏降级；未推送未合并。
2026-12-08 16:59 动效定稿从 motion-samples 压缩合并到生产分支（63554ef），未推送。
2026-12-25 12:35 新增阿里云发布：deploy/deploy.sh（构建、上传、核对，不通换回上一版）和 nginx 配置。因 Vercel 入口国内连不上；13:45 已切域名和 www，更新主页跑该脚本，光推送只更新 Vercel 备用版。
2026-12-28 11:40 分享区新增腾讯云社区 AI 公开课西安站（排第一，配现场照，照片改一排 4 张，末条单数时占满整行）；首屏标签、页脚、页面描述加「腾讯云官方合作 AI 讲师」（瀚森哥定：要带 AI）。已发阿里云。
2026-12-28 14:00 /fde/ 改用主页组件（FdePage.jsx，prerender.mjs 生成），客户只写行业类型；修好带锚点跳回主页停在页顶（main.jsx、data-smooth）。已发阿里云。
2026-12-28 14:35 新增 /fde/cases/（CasesPage.jsx，noindex、无入口）；prerender 二级页抽成 subPage。图片由仓库外脚本生成。未提交。
2026-12-28 14:39 /fde/cases/ 修箭头切线角、去掉结尾按钮、同步文案和真图；Navigation 加 currentIsParent，本页点「企业 AI」回 /fde/。未提交。
2026-12-28 14:43 /fde/cases/ 循环那句改为「两周统计，账户新素材消耗超过 15% 来自它」（口径是新素材消耗，别写成总消耗）。未提交。
2026-12-28 15:05 /fde/cases/ 截图和文字换成食品行业演示数据；/fde/ 首个案例只写「消费品集团」。已发阿里云，GitHub 等瀚森哥看过线上再推。
2026-12-28 15:07 新增 /fde/training/ 企业内训页（TrainingPage.jsx），/fde/ 全天内训卡加入口，路由、预渲染、sitemap、llms.txt 同步。已发阿里云。
2026-12-28 15:20 主页与 /fde/ 三页打通：ui.jsx 加 Crumbs 路径条和 NextPages 底部导航；/fde/cases/ 从此站内有入口，仍 noindex。已发阿里云，GitHub 未推。
2026-12-28 15:56 /fde/cases/ 改为讲意义：四格索引替换数字、每节加意义大字和原来/现在两卡、全页文案更新，两页底部说明同步。已发阿里云，GitHub 未推。
