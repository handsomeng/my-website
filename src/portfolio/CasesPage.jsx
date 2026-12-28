import { useEffect, useRef, useState } from 'react';
import { Section, SectionHeader, CARD, STRIP, CELL, Em, ArrowLink, Crumbs, NextPages } from './ui.jsx';
import { FxLayer } from './FxLayer.jsx';
import { Navigation, FloatingSocial, GlobalFooter } from './sections';
import { socialLinks, footerInfo } from './siteData.js';

/**
 * CasesPage - 页面 /fde/cases/：做过的系统
 * 版式零件和 /fde/ 同一套。界面截图用演示数据（本仓库公开）。
 */

const stats = [
  { num: '4', unit: '条业务线', text: '国内投放、新品开发、海外达人、跨国数据' },
  { num: '73', unit: '个版本', text: '12 月前 24 天提交的更新' },
  { num: '28', unit: '位业务同事', text: '这些更新的需求来自他们' },
  { num: '1', unit: '个人', text: '产品、开发、上线，我用 AI 完成' },
];

// x、y 是电脑上节点中心在椭圆上的位置
const loop = [
  { title: '看市场', text: '采最近半个月同行跑量的视频，AI 逐帧拆开', x: '50%', y: '70px' },
  { title: '做素材', text: '结合自己的产品写脚本、换开头，AI 做一批，人也做一批', x: '83.3%', y: '208px' },
  { title: '投出去', text: '进千川跑，被平台拦下的每天自动登记', x: '70.6%', y: '432px' },
  { title: '取数据', text: '后台没开放接口的部分，用 RPA 取回来', x: '29.4%', y: '432px' },
  { title: '改规则', text: '对的加强，错的拿掉，下一批照新规则做', x: '16.7%', y: '208px' },
];

// 椭圆上相邻两个节点之间的方向箭头。deg 是从椭圆顶端顺时针走过的角度
const arrows = [36, 108, 180, 252, 324].map((deg) => {
  const sin = Math.sin((deg * Math.PI) / 180);
  const cos = Math.cos((deg * Math.PI) / 180);
  return {
    deg,
    x: `${(50 + 35 * sin).toFixed(2)}%`,
    y: `${(270 - 200 * cos).toFixed(1)}px`,
    // 切线方向随容器宽度变化：横向半径是 35cqw，纵向半径固定 200px
    rotate: `atan2(${(200 * sin).toFixed(2)}px, calc(35cqw * ${cos.toFixed(4)}))`,
  };
});

const cases = [
  {
    id: 'ads',
    title: '抖音投放的数据循环',
    problem: '每个月跑量的素材都不一样。后台数据给得很细，人看不完，做素材只能靠感觉，做错了也说不清错在哪。',
    solution: '让 AI 去看市场、取数据、改规则，人把精力放在判断和创意上。',
    loop: true,
    shots: [
      { id: 'b1', title: '灵感库', text: '同行爆款拆成卡片，每一段在讲什么都标好，按场景和人群能搜。' },
      { id: 'b4', title: '出 Brief', text: '选好产品和灵感卡，生成给达人的拍摄 Brief。以前四五十页的 PPT，现在几页说清楚。' },
      { id: 'b2', title: '审素材', text: '达人把视频拍回来，AI 先对照 Brief 过一遍，写好修改意见，人再定。' },
      { id: 'b3', title: '卡审登记', text: '每天早上自动登记被平台拦下的素材，写清哪里有问题、怎么改。' },
    ],
  },
  {
    id: 'erp',
    title: '新品开发 ERP',
    problem: '一个新品从立项到上线有几十个环节，分在产品、研发、供应链、设计、法规好几个部门。做到哪了、卡在谁手上，只能一个个去问。',
    solution: '先把每个环节谁来做、做多久、交什么文件理清楚，再做成系统。一件事做完，下一个人会在飞书收到提醒。快要晚了，系统会提前说。查海外法规、算成本这些费劲的事，也直接放在里面。',
    shots: [
      { id: 'a1', title: '全局进度', text: '每个新品走到哪一步、会不会晚，一张图看完。' },
      { id: 'a2', title: '全部工作流', text: '一行一个品，一列一个阶段，超期的自动标红。' },
      { id: 'a3', title: '单个新品', text: '谁在做、卡在哪、下一步轮到谁，都有记录。' },
      { id: 'a4', title: '法规初审', text: '填好配料和宣称，按销售国的规则逐条查一遍，人再复核。' },
    ],
  },
  {
    id: 'overseas',
    title: '海外达人与独立站',
    problem: '海外达人要一个个找，邮件要一封封写。谈价、寄样、催发布全靠表格记，人一多就乱。',
    solution: '找人、发邮件、看回信、谈报价、寄样、收视频，做成一条线。AI 读每一封来信，翻成中文，判断对方想说什么，起草好回复，人看过再发。用户最后去的独立站也是我用 Shopify 搭的，做成可以配置的，团队自己就能换图、改活动。',
    shots: [
      { id: 'c2', title: '看回信', text: '来信自动归类，中文和原文对着看。' },
      { id: 'c1', title: '每天的待办', text: '等着回信、报价、寄样、催发布的各有多少，打开就知道。' },
      { id: 'c3', title: '达人库', text: '每个人聊到哪一步、谁在跟，都查得到。' },
    ],
  },
  {
    id: 'data',
    title: '跨国数据打通',
    problem: '货卖到好几个国家，当地各用各的财务和库存软件。总部想看数，要等人导表。',
    solution: '把当地 ERP 和独立站订单接进来，每天自动回传到飞书。库存快不够了、采购单该催了，系统每天早上算好，推给负责的人。新订单先自动检查，再生成仓库要的文件，人确认后才发出去。',
    shots: [
      { id: 'c4', title: '主动提醒', text: '每条提醒都写清发生了什么、该做什么。' },
      { id: 'c5', title: '订单转仓库', text: '新订单自动检查、生成仓库文件，有问题的单子先拦下来，人确认后才发。' },
    ],
  },
];

const products = [
  {
    title: '老家伙电商增长引擎',
    text: '贴一条抖音链接，拆出钩子、结构、卖点证据和脚本骨架。案例库公开可看。',
    action: '看案例库',
    href: 'https://chaijie.handsomeng.com/cases',
  },
  {
    title: '电商增长工具箱',
    text: '30 个开源的业务工具，选品、定位、脚本、投放复盘都有。',
    action: '去 GitHub',
    href: 'https://github.com/handsomeng/LJHskill',
  },
];

const nextPages = [
  { label: '返回', title: '企业 AI 工作流建设', text: '怎么做、怎么合作、服务过的企业', href: '/fde/', back: true },
  { label: '接着看', title: '企业 AI 内训', text: '五门课、课上的练习、怎么安排', href: '/fde/training/' },
];

/** 高亮卡片左上角的绿色渐变 */
const Glow = () => (
  <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_0%_0%,rgba(127,168,147,0.11),transparent_65%)]" />
);

const Hero = () => (
  <section id="home" className="px-6 pb-8 pt-28 md:pb-12 md:pt-40">
    <div className="mx-auto max-w-6xl">
      <Crumbs items={[{ label: '主页', href: '/' }, { label: '企业 AI', href: '/fde/' }]} current="做过的系统" />
      <h1 className="mt-5 text-[clamp(1.5rem,7.6vw,2.125rem)] font-semibold leading-[1.2] tracking-[-0.02em] text-[#F2F1EA] md:text-[3rem] lg:text-[3.25rem]">
        我给电商公司做的系统
      </h1>
      <p className="mt-6 max-w-[46rem] text-[15px] leading-[1.85] text-[#B5B6AC] md:text-[16px]">
        从抖音投放、新品开发，到海外达人和跨国库存，都是跟着业务一步步做出来的。
      </p>
      <p className="mt-3 text-[13px] leading-[1.7] text-[#8B867F]">界面来自真实系统，行业、公司、产品、人名和数字都换成了演示数据。</p>
      <ul className={`${STRIP} mt-8 grid-cols-2 md:mt-10 lg:grid-cols-4`}>
        {stats.map((s) => (
          <li key={s.unit} className={`${CELL} p-4 md:p-6`}>
            <p className="text-[15px] font-semibold text-[#F2F1EA]">
              <span className="font-numeral text-[2rem] font-normal leading-none text-[#9CC7B0] md:text-[2.5rem]">{s.num}</span> {s.unit}
            </p>
            <p className="mt-2 text-[13px] leading-[1.7] text-[#A9A9A0]">{s.text}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

/** 首尾相连的五步：手机上竖排加一条回到第一步的线，电脑上排成横向椭圆 */
const Loop = () => (
  <div className="mt-10">
    <div className="relative flex flex-col [container-type:inline-size] md:block md:h-[540px]">
      <div aria-hidden="true" className="absolute left-[15%] top-[70px] hidden h-[400px] w-[70%] rounded-[50%] border border-[#3F6655] md:block" />
      {arrows.map((a) => (
        <svg
          key={a.deg}
          aria-hidden="true"
          viewBox="-8 -8 16 16"
          className="absolute hidden h-4 w-4 md:block"
          style={{ left: a.x, top: a.y, transform: `translate(-50%, -50%) rotate(${a.rotate})` }}
        >
          <path d="M8 0L-4 5V-5Z" fill="#9CC7B0" />
        </svg>
      ))}
      <p className="mb-5 text-center text-[15px] font-semibold text-[#9CC7B0] md:absolute md:left-1/2 md:top-[270px] md:mb-0 md:-translate-x-1/2 md:-translate-y-1/2 md:whitespace-nowrap md:text-[18px]">
        每转一圈，规则更新一次
      </p>
      <ol className="md:contents">
        {loop.map((n, i) => {
          const first = i === 0;
          const last = i === loop.length - 1;
          return (
            <li
              key={n.title}
              className={`relative pl-7 md:absolute md:left-[var(--x)] md:top-[var(--y)] md:w-[210px] md:-translate-x-1/2 md:-translate-y-1/2 md:pl-0 lg:w-[240px] ${last ? '' : 'pb-7 md:pb-0'}`}
              style={{ '--x': n.x, '--y': n.y }}
            >
              <div className="relative rounded-xl border border-[#2C4A3F] bg-[#14271F] px-3.5 py-3">
                <h3 className="text-[15px] font-semibold leading-snug text-[#F2F1EA]">
                  <span className="font-numeral mr-2 font-normal text-[#9CC7B0]">{i + 1}</span>
                  {n.title}
                </h3>
                <p className="mt-1 text-[13px] leading-[1.6] text-[#B5B6AC]">{n.text}</p>
                {/* 手机上回到第一步的线：左侧一段竖线加一截横线 */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-5 w-px bg-[#3F6655] md:hidden ${first ? '-bottom-7 top-1/2' : last ? '-top-px bottom-1/2' : '-bottom-7 -top-px'}`}
                />
                {(first || last) && <span aria-hidden="true" className="absolute -left-5 top-1/2 h-px w-5 bg-[#3F6655] md:hidden" />}
                {first && <span aria-hidden="true" className="absolute -left-[7px] top-1/2 -translate-y-1/2 border-y-4 border-l-[6px] border-y-transparent border-l-[#9CC7B0] md:hidden" />}
              </div>
              {!last && (
                <span aria-hidden="true" className="absolute bottom-1.5 left-1/2 text-[14px] leading-none text-[#9CC7B0] md:hidden">↓</span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
    <p className="mx-auto mt-8 max-w-[44rem] text-center text-[14.5px] leading-[1.8] text-[#C4C5BB]">
      从取数、做素材、上传到回收数据，整条流程已经跑通，一天能出 25 条素材。两周统计下来，账户新素材的消耗，<Em>超过 15%</Em> 来自它。
    </p>
  </div>
);

const Shot = ({ shot, wide, onOpen }) => (
  <figure className={`${CARD} flex flex-col p-3 md:p-4 ${wide ? 'md:col-span-2' : ''}`}>
    <figcaption className="mb-3 flex-1">
      <h3 className="text-[16px] font-semibold leading-snug text-[#F2F1EA]">{shot.title}</h3>
      <p className="mt-1 text-[13.5px] leading-[1.7] text-[#A9A9A0]">{shot.text}</p>
    </figcaption>
    <button
      type="button"
      onClick={() => onOpen(shot)}
      className="block w-full cursor-zoom-in overflow-hidden rounded-lg border border-[#272624] bg-[#242424] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9CC7B0]"
    >
      <img
        src={`/fde/cases/${shot.id}.webp`}
        srcSet={`/fde/cases/${shot.id}-1000.webp 1000w, /fde/cases/${shot.id}.webp 2000w`}
        sizes={wide ? '(min-width: 1200px) 1120px, 100vw' : '(min-width: 1200px) 540px, (min-width: 768px) 50vw, 100vw'}
        alt={`${shot.title}：${shot.text}`}
        width={2000}
        height={1288}
        loading="lazy"
        decoding="async"
        className="h-auto w-full"
      />
    </button>
  </figure>
);

const CaseSection = ({ item, index, onOpen }) => {
  const [lead, ...rest] = item.shots;
  return (
    <Section id={item.id}>
      <SectionHeader index={String(index + 1).padStart(2, '0')} title={item.title} />
      <div className="grid gap-4 md:grid-cols-2">
        {[['原来的问题', item.problem], ['做法', item.solution]].map(([term, text]) => (
          <article key={term} className={`${CARD} p-5 md:p-7`}>
            <h3 className="text-[12.5px] text-[#9CC7B0]">{term}</h3>
            <p className="mt-2 text-[14.5px] leading-[1.8] text-[#C4C5BB]">{text}</p>
          </article>
        ))}
      </div>
      {item.loop && <Loop />}
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Shot shot={lead} wide onOpen={onOpen} />
        {rest.map((s, i) => (
          <Shot key={s.id} shot={s} wide={rest.length % 2 === 1 && i === rest.length - 1} onOpen={onOpen} />
        ))}
      </div>
    </Section>
  );
};

/** 看图层：原生 dialog，Esc 和点空白关闭；手机上图比屏幕宽，可以横向拖着看 */
const Viewer = ({ shot, onClose }) => {
  const ref = useRef(null);
  useEffect(() => {
    if (shot && !ref.current.open) ref.current.showModal();
  }, [shot]);

  return (
    <dialog
      ref={ref}
      aria-label={shot ? shot.title : '看图'}
      onClose={onClose}
      onClick={(e) => e.target.tagName !== 'IMG' && ref.current.close()}
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none bg-black/90 p-0 text-[#E9EBDF] open:flex open:flex-col"
    >
      {shot && (
        <>
          <div className="flex items-center justify-between gap-4 px-4 py-3">
            <p className="text-[14px] font-medium">{shot.title}</p>
            <button type="button" className="flex-none rounded-full border border-[#5A5650] px-4 py-1.5 text-[13px] hover:border-[#9CC7B0]">
              关闭
            </button>
          </div>
          <div tabIndex={0} className="flex min-h-0 flex-1 overflow-auto overscroll-contain px-4 pb-4">
            <img
              src={`/fde/cases/${shot.id}.webp`}
              alt={`${shot.title}：${shot.text}`}
              width={2000}
              height={1288}
              className="m-auto h-auto w-[1100px] max-w-none flex-none md:w-full md:max-w-[1600px]"
            />
          </div>
        </>
      )}
    </dialog>
  );
};

const Products = () => (
  <Section id="products">
    <SectionHeader index="05" title="可以直接打开用的" subtitle="这两个是我自己的产品，没有脱敏，点开就能看。" />
    <div className="grid gap-4 md:grid-cols-2">
      {products.map((p) => (
        <article key={p.title} className={`${CARD} flex flex-col items-start p-5 md:p-7`}>
          <h3 className="text-[1.25rem] font-semibold leading-snug text-[#F2F1EA]">{p.title}</h3>
          <p className="mb-5 mt-3 flex-1 text-[14px] leading-[1.75] text-[#A9A9A0]">{p.text}</p>
          <ArrowLink href={p.href}>{p.action}</ArrowLink>
        </article>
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
          先看业务卡在哪，再决定做什么。
        </h2>
        <p className="mt-4 text-[14.5px] leading-[1.8] text-[#B5B6AC]">能做但不值得做的，我会直接说。</p>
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

export const CasesPage = () => {
  const [shot, setShot] = useState(null);
  return (
    <div className="portfolio-app min-h-screen text-pretty pb-24 md:pb-0 bg-[#151515] text-[#E9EBDF] font-inter">
      <FxLayer />
      <Navigation base="/" current="fde" currentIsParent />
      <FloatingSocial socialLinks={socialLinks} />

      <Hero />
      {cases.map((c, i) => (
        <CaseSection key={c.id} item={c} index={i} onOpen={setShot} />
      ))}
      <Products />
      <Contact />
      <NextPages items={nextPages} />
      <Viewer shot={shot} onClose={() => setShot(null)} />

      <GlobalFooter copyright={footerInfo.copyright} beianInfo={footerInfo.beianInfo} base="/" />
    </div>
  );
};

export default CasesPage;
