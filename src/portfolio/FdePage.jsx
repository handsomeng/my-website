import { Section, SectionHeader, CARD, STRIP, CELL, Chips, Points, Em, ArrowLink, Crumbs, NextPages } from './ui.jsx';
import { FxLayer } from './FxLayer.jsx';
import { Navigation, FloatingSocial, GlobalFooter } from './sections';
import { socialLinks, footerInfo } from './siteData.js';

/**
 * FdePage - 二级页 /fde/：企业 AI 工作流建设
 * 和主页用同一套导航、页脚、动效和版式零件。案例只写行业类型（本仓库公开）。
 */

const goals = [
  { title: '提高单点人效，放大员工优势', text: '重复、机械的部分交给 AI，让员工把时间花在判断、创意和客户身上。一个人能干的事变多，强项也更突出。' },
  { title: '加速业务迭代，更快拿到结果', text: '调研、出方案、做内容、复盘这些环节提速，一轮测试的周期变短，同样的时间能多试几次，结果来得更快。' },
  { title: '沉淀高价值资产，规避离职风险', text: '把骨干脑子里的经验写成规则、知识库和工具。新人接得住，核心员工走了，方法还留在公司。' },
];

const reasons = [
  {
    title: '懂增长',
    points: [
      <><Em>互联网公司业务负责人</Em>，独角兽与 E 轮公司带过增长和业务团队</>,
      <><Em>20w 粉丝自媒体博主</Em>，内容和流量自己一线在做</>,
      '懂业务，每个 AI 工具都要对得上业务指标',
    ],
  },
  {
    title: '懂 AI',
    points: [
      <><Em>独立开发 3 款 App</Em>，从想法到上线自己用 AI 写完</>,
      <><Em>几十个业务提效 skill</Em>，覆盖选品、内容、投放、招聘等流程</>,
      <><Em>腾讯云官方合作 AI 讲师</Em>，20+ 场企业与政府培训</>,
    ],
  },
  {
    title: '懂组织',
    points: ['知道怎么在一个陌生组织里找到突破口：先从哪条流程切、找谁先用、怎么让团队愿意改'],
    note: '这恰恰是 AI 落地最大的难点。工具好做，让组织真正用起来才难。',
    highlight: true,
  },
];

const steps = [
  { title: '梳理业务流程，挖掘提效空间', text: '和一线团队一起把现有流程摊开，找出最耗人、最依赖个人经验、最影响结果的环节。', output: '流程地图、提效机会清单' },
  { title: '对齐目标，先做 demo', text: '和负责人对齐改哪一环、做到什么程度算成功，再用真实业务数据快速做出 demo 试用。', output: '可试用的 demo、验收标准' },
  { title: 'demo 跑通，再放大', text: 'demo 在真实任务里跑通以后，复制到更多岗位和流程，配套培训和使用规范，让团队自己用起来。', output: 'AI 工作流、岗位 SOP、团队培训' },
];

const plans = [
  {
    title: '单次咨询',
    spec: '2 小时 · 线上或线下',
    rows: [
      ['适合', '想知道自家哪个环节最值得先上 AI，或手上有个 AI 项目想找人把关'],
      ['你会拿到', '业务卡点判断、AI 场景优先级、下一步行动建议'],
    ],
  },
  {
    title: '全天内训',
    spec: '1 天 · 10 至 30 人',
    rows: [
      ['适合', '团队还停在「会聊天」，想让大家真正用 AI 干活，包括零基础学 AI 编程'],
      ['你会拿到', '围绕团队真实任务现场实操，每人带走一个能用的小工作流'],
    ],
    link: { href: '/fde/training/', text: '看内训讲什么' },
  },
  {
    title: 'AI 工作流诊断 + 落地',
    spec: '按季度合作',
    rows: [
      ['先诊断', '梳理核心业务流程，选出最值得改的几个环节，做出第一个 demo'],
      ['再落地', 'demo 跑通后逐条放大到更多流程，配套内训，定期复盘数据'],
      ['你会拿到', '一套跑在你业务上的 AI 工作流、岗位 SOP，加一个会用、会改的团队'],
    ],
    highlight: true,
    link: { href: '/fde/cases/', text: '看做过的系统' },
  },
];

const featuredCase = {
  title: '消费品集团',
  text: '从组织诊断切入，把各岗位的工作流程梳理清楚，再把最核心的几条业务线做成 AI 工作流，交给团队日常使用。',
  points: [
    '全岗位工作流梳理，建立跨岗位协作 SOP 和会议机制',
    '内容生产环节 Agent 化，进入团队日常工作',
    '新品开发流程系统化，关键节点自动流转、可追溯',
    '海外业务拓展流程自动化，竞品研究沉淀成知识库',
    '多场全员 AI 内训，让工具真正用起来',
  ],
};

const cases = [
  {
    title: '老字号食品品牌',
    text: '和团队一起梳理用户链路，建立统一的内容判断标准，再把这套标准做成 AI 体检工具。编导写完先过一遍，内容更贴近目标用户，返工更少。',
    tags: ['用户链路', '内容标准', 'AI 质检工具'],
  },
  {
    title: '乳品品牌',
    text: '为内容团队做 AI 内训，并搭好两条工作流：AI 生图出产品场景图，短视频脚本生成 skill 按品牌卖点和人群批量出稿。团队学完当天就能接着用，素材产能和出稿速度都上了一个台阶。',
    tags: ['AI 内训', 'AI 生图工作流', '脚本生成 skill'],
  },
  {
    title: '知识付费公司',
    text: '用 AI 参与产品设计与用户运营，帮助团队搭建新产品线，并建立数据看板，让增长决策有据可依。',
    tags: ['产品设计', '用户运营', '数据看板'],
  },
  {
    title: '精酿酒馆 · 社群空间',
    text: '担任运营合伙人，做增长诊断和活动运营提效，并持续举办 AI 编程主题分享，连接本地创业者与 AI 创作者。',
    tags: ['增长诊断', '活动提效', 'AI 社群'],
  },
  {
    title: '个人与团队学员',
    text: '带零基础学员用 AI 写出自己的工具。课上讲的都是自己开发 App、做业务工具时踩过的坑，学完就能用到工作里。',
    tags: ['AI 编程', '零基础', '实战'],
  },
];

const photos = [
  { src: '/images/fde/event-1.webp', width: 720, height: 539, alt: '分享现场交流' },
  { src: '/images/fde/event-3.webp', width: 720, height: 540, alt: '企业内训现场' },
  { src: '/images/fde/event-5.webp', width: 720, height: 405, alt: 'AI 编程分享现场' },
  { src: '/images/fde/event-7.webp', width: 720, height: 540, alt: 'AI 分享现场' },
];

const nextPages = [
  { label: '接着看', title: '做过的系统', text: '四条业务线的系统，每张界面截图都能点开看', href: '/fde/cases/' },
  { label: '接着看', title: '企业 AI 内训', text: '五门课、课上的练习、怎么安排', href: '/fde/training/' },
];

/** 高亮卡片左上角的绿色渐变 */
const Glow = () => (
  <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_0%_0%,rgba(127,168,147,0.11),transparent_65%)]" />
);

const Num = ({ i }) => <span className="font-numeral text-[15px] text-[#7FA893]">{String(i + 1).padStart(2, '0')}</span>;

const Hero = () => (
  <section id="home" className="px-6 pb-8 pt-28 md:pb-12 md:pt-40">
    <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-7">
        <Crumbs items={[{ label: '主页', href: '/' }]} current="企业 AI 工作流建设" />
        <h1 className="mt-5 text-[clamp(1.5rem,8.2vw,2.125rem)] font-semibold leading-[1.2] tracking-[-0.02em] text-[#F2F1EA] md:text-[3rem] lg:text-[3.25rem]">
          <span className="block whitespace-nowrap">以业务结果为目标，</span>
          {/* 首屏标题的扫光把文字填充设成了透明，这一行单独指定填充色保住绿色 */}
          <span className="block whitespace-nowrap text-[#9CC7B0] [-webkit-text-fill-color:#9CC7B0]">把 AI 嵌入工作流中。</span>
        </h1>
        <p className="mt-6 max-w-[38rem] text-[15px] leading-[1.85] text-[#B5B6AC] md:text-[16px]">
          很多企业买了 AI 工具、开了培训，几周后又回到老样子。问题出在 AI 没进到每天真正在跑的那条流程里。我从你的业务目标倒推：先看清团队现在怎么干活，再找到 AI 最该接手的环节，做成员工天天在用的工具。
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href="#contact" className="inline-flex items-center rounded-full bg-[#E9EBDF] px-6 py-2.5 text-[14px] font-medium text-[#151515] transition-colors hover:bg-[#9CC7B0]">
            聊聊你的业务
          </a>
          <ArrowLink href="/fde/cases/">看做过的系统</ArrowLink>
          <ArrowLink href="/fde/training/">看内训讲什么</ArrowLink>
        </div>
      </div>
      <figure className="lg:col-span-5">
        <picture className="block aspect-[3/2] overflow-hidden rounded-2xl border border-[#272624] bg-[#242424]">
          <source srcSet="/images/events/web/event-tencent-800.webp 800w, /images/events/web/event-tencent-909.webp 909w" sizes="(min-width: 1024px) 460px, 100vw" type="image/webp" />
          <img
            src="/images/events/web/event-tencent-909.webp"
            alt="郭瀚森在腾讯云社区 AI 公开课西安站演讲"
            width={909}
            height={606}
            decoding="async"
            className="h-full w-full object-cover"
          />
        </picture>
        <figcaption className="mt-3 text-[12.5px] text-[#8B867F]">20+ 场企业、政府与行业活动 AI 培训现场</figcaption>
      </figure>
    </div>
  </section>
);

const Goals = () => (
  <div className="px-6">
    <ul className={`${STRIP} mx-auto max-w-6xl md:grid-cols-3`}>
      {goals.map((g, i) => (
        <li key={g.title} className={`${CELL} p-5 md:p-6`}>
          <Num i={i} />
          <h3 className="mt-2 text-[17px] font-semibold leading-snug text-[#F2F1EA]">{g.title}</h3>
          <p className="mt-2 text-[14px] leading-[1.75] text-[#A9A9A0]">{g.text}</p>
        </li>
      ))}
    </ul>
  </div>
);

const Why = () => (
  <Section id="why">
    <SectionHeader index="01" title="为什么是我" subtitle="AI 落地要同时懂三件事，缺一件都容易做成摆设" />
    <div className="grid gap-4 md:grid-cols-3">
      {reasons.map((r) => (
        <article key={r.title} className={`${CARD} relative flex flex-col overflow-hidden p-5 md:p-7`}>
          {r.highlight && <Glow />}
          <h3 className="relative text-[1.25rem] font-semibold leading-snug text-[#F2F1EA]">{r.title}</h3>
          <div className="relative mt-3.5 flex-1 border-t border-[#272624] pt-3.5 md:mt-4 md:pt-4">
            <Points items={r.points} />
          </div>
          {r.note && (
            <p className="relative mt-4 border-t border-[#272624] pt-4 text-[14px] leading-[1.75] text-[#9CC7B0]">{r.note}</p>
          )}
        </article>
      ))}
    </div>
  </Section>
);

const Method = () => (
  <Section id="method">
    <SectionHeader index="02" title="怎么做" subtitle="小步验证，跑通一条再放大" />
    <ol className="fx-timeline grid lg:grid-cols-3">
      {steps.map((s, i) => (
        <li
          key={s.title}
          className="relative border-l border-[#33312E] pb-9 pl-6 last:pb-0 lg:border-l-0 lg:border-t lg:pb-0 lg:pl-0 lg:pr-8 lg:pt-7"
        >
          <span
            aria-hidden="true"
            className={`fx-tl-dot absolute -left-[5px] top-1 h-[9px] w-[9px] rounded-full lg:-top-[5px] lg:left-0 ${
              i === 0 ? 'bg-[#7FA893] shadow-[0_0_0_4px_rgba(127,168,147,0.18)]' : 'border border-[#5A5650] bg-[#151515]'
            }`}
          />
          <p className={`font-numeral text-[15px] leading-none ${i === 0 ? 'text-[#9CC7B0]' : 'text-[#8B867F]'}`}>
            {String(i + 1).padStart(2, '0')}
          </p>
          <h3 className="mt-3 text-[1.125rem] font-semibold leading-snug text-[#F2F1EA]">{s.title}</h3>
          <p className="mt-3 text-[14px] leading-[1.75] text-[#A9A9A0]">{s.text}</p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-[12.5px] text-[#8B867F]">产出</span>
            <Chips items={s.output.split('、')} tone={i === 0 ? 'accent' : 'default'} />
          </div>
        </li>
      ))}
    </ol>
  </Section>
);

const Plans = () => (
  <Section id="plans">
    <SectionHeader index="03" title="服务内容" subtitle="从一次对话开始，按需要往深走" />
    <div className="grid gap-4 lg:grid-cols-3">
      {plans.map((p, i) => (
        <article key={p.title} className={`${CARD} relative flex flex-col overflow-hidden p-5 md:p-7`}>
          {p.highlight && <Glow />}
          <div className="relative flex items-baseline gap-3">
            <Num i={i} />
            <h3 className="text-[1.25rem] font-semibold leading-snug text-[#F2F1EA]">{p.title}</h3>
          </div>
          <p className="relative mt-2 text-[13px] text-[#9CC7B0]">{p.spec}</p>
          <dl className="relative mt-4 space-y-3.5 border-t border-[#272624] pt-4">
            {p.rows.map(([term, text]) => (
              <div key={term}>
                <dt className="text-[12.5px] text-[#8B867F]">{term}</dt>
                <dd className="mt-1 text-[14.5px] leading-[1.7] text-[#C4C5BB]">{text}</dd>
              </div>
            ))}
          </dl>
          {p.link && (
            <div className="relative mt-auto pt-5">
              <ArrowLink href={p.link.href}>{p.link.text}</ArrowLink>
            </div>
          )}
        </article>
      ))}
    </div>
  </Section>
);

const Cases = () => (
  <Section id="cases">
    <SectionHeader index="04" title="服务过的企业" subtitle="按行业列出，合作方名称不公开" />

    <article className={`${CARD} relative grid gap-5 overflow-hidden p-6 md:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-center lg:gap-10`}>
      <Glow />
      <div className="relative">
        <h3 className="text-[1.25rem] font-semibold leading-snug text-[#F2F1EA]">{featuredCase.title}</h3>
        <p className="mt-3 text-[14.5px] leading-[1.8] text-[#B5B6AC]">{featuredCase.text}</p>
      </div>
      <div className="relative border-t border-[#272624] pt-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
        <Points items={featuredCase.points} />
      </div>
    </article>

    <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
      {cases.map((c, i) => (
        <article
          key={c.title}
          className={`${CARD} flex flex-col p-5 md:p-6 ${i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'} ${i === cases.length - 1 ? 'md:col-span-2' : ''}`}
        >
          <h3 className="text-[1.125rem] font-semibold leading-snug text-[#F2F1EA]">{c.title}</h3>
          <p className="mt-3 flex-1 text-[14px] leading-[1.75] text-[#A9A9A0]">{c.text}</p>
          <div className="mt-4">
            <Chips items={c.tags} />
          </div>
        </article>
      ))}
    </div>

    <div className="fx-rise fx-photos no-scrollbar -mx-6 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 md:mx-0 md:grid md:grid-cols-2 md:gap-4 md:overflow-visible md:px-0 lg:grid-cols-4">
      {photos.map((p) => (
        <picture key={p.src} className="fx-photo block aspect-[3/2] w-[84%] flex-none snap-center overflow-hidden rounded-2xl bg-[#242424] md:w-auto">
          <img
            src={p.src}
            alt={p.alt}
            width={p.width}
            height={p.height}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </picture>
      ))}
    </div>
  </Section>
);

const Contact = () => (
  <Section id="contact">
    <div className={`${CARD} relative flex flex-col gap-7 overflow-hidden p-6 md:flex-row md:items-center md:justify-between md:gap-10 md:p-9`}>
      <Glow />
      <div className="relative">
        <h2 className="text-[1.625rem] font-semibold leading-tight tracking-[-0.01em] text-[#F2F1EA] md:text-[1.875rem]">
          先聊 2 小时，看看哪条流程最值得改
        </h2>
        <p className="mt-4 text-[14.5px] leading-[1.8] text-[#B5B6AC]">
          带上你团队最头疼的一件事。聊完你会知道：这事 AI 能不能做、该先做哪一步、大概要多久。
        </p>
      </div>
      <div className="relative flex flex-none flex-col items-start gap-5 sm:flex-row sm:items-center">
        <img src="/images/qrcodes/wechat-friend.png" alt="微信二维码" width={128} height={128} loading="lazy" decoding="async" className="h-32 w-32 flex-none rounded-xl bg-white p-1" />
        <ul className="space-y-1.5 text-[13.5px] text-[#C4C5BB]">
          <li><span className="mr-2 text-[#8B867F]">微信</span>DamonWang1993</li>
          <li>
            <span className="mr-2 text-[#8B867F]">邮箱</span>
            <a href="mailto:martinwm2011@hotmail.com" className="break-all transition-colors hover:text-[#F2F1EA]">martinwm2011@hotmail.com</a>
          </li>
          <li><span className="mr-2 text-[#8B867F]">城市</span>杭州 / 北京</li>
        </ul>
      </div>
    </div>
  </Section>
);

export const FdePage = () => (
  <div className="portfolio-app min-h-screen text-pretty pb-24 md:pb-0 bg-[#151515] text-[#E9EBDF] font-inter">
    <FxLayer />
    <Navigation base="/" current="fde" />
    <FloatingSocial socialLinks={socialLinks} />

    <Hero />
    <Goals />
    <Why />
    <Method />
    <Plans />
    <Cases />
    <Contact />
    <NextPages items={nextPages} />

    <GlobalFooter copyright={footerInfo.copyright} beianInfo={footerInfo.beianInfo} base="/" />
  </div>
);

export default FdePage;
