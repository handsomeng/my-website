import { useEffect, useRef, useState } from 'react';
import { Section, SectionHeader, CARD, STRIP, CELL, Em, ArrowLink, Crumbs, NextPages } from './ui.jsx';
import { FxLayer } from './FxLayer.jsx';
import { Navigation, FloatingSocial, GlobalFooter } from './sections';
import { socialLinks, footerInfo } from './siteData.js';

/**
 * CasesPage - 页面 /fde/cases/：做过的系统
 * 版式零件和 /fde/ 同一套。界面截图用演示数据（本仓库公开）。
 */

const index = [
  { id: 'ads', label: '抖音投放', text: '素材跟着市场变，越做越准' },
  { id: 'erp', label: '新品开发', text: '几十个环节，件件有人管' },
  { id: 'overseas', label: '海外增长', text: '小团队，也能把海外铺开' },
  { id: 'data', label: '跨国数据', text: '各国的家底，总部每天看得清' },
];

// x、y 是电脑上节点中心在椭圆上的位置
const loop = [
  { title: '看市场', text: '采最近半个月同行跑量的视频，AI 逐帧拆开', x: '50%', y: '70px' },
  { title: '做素材', text: '结合自己的产品写脚本、换开头，AI 做一批，人也做一批', x: '83.3%', y: '208px' },
  { title: '投出去', text: '进千川跑，被平台拦下的每天自动登记', x: '70.6%', y: '432px' },
  { title: '取数据', text: '每条素材跑得怎么样，自动取回来', x: '29.4%', y: '432px' },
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
    meaning: ['抖音上的爆款一直在换，人盯不过来。', '这套循环让 AI 去盯，每一批素材都从上一批的结果里学。'],
    before: '后台数据给得很细，人看不完。做素材只能靠感觉，做对了不知道为什么，做错了也说不清错在哪。',
    after: '市场上什么在跑量、自己哪条做对了，AI 看完直接给结论。对的加强，错的拿掉，人把时间花在判断和创意上。',
    loop: true,
    shots: [
      { id: 'b1', title: '灵感库', text: '编导不用再刷半天手机找参考。同行的爆款按场景和人群拆好了，一搜就有。' },
      { id: 'b4', title: '出 Brief', text: '达人一眼看懂要拍什么。以前四五十页的 PPT，现在几页说清楚。' },
      { id: 'b2', title: '审素材', text: '达人拍回来的视频，AI 先对照 Brief 看一遍，写好修改意见，人只做最后的决定。' },
      { id: 'b3', title: '卡审登记', text: '被平台拦下的素材，每天早上自动列出来，原因和改法都写好，不会压着没人管。' },
    ],
  },
  {
    id: 'erp',
    title: '新品开发 ERP',
    meaning: ['很多公司的活儿没有框住，谁该做什么、做到哪了，全在人脑子里。', '先把活儿框住，提效才有地方落。'],
    before: '一个新品从立项到上线有几十个环节，分在好几个部门。做到哪了、卡在谁手上，只能一个个去问。',
    after: '每个环节谁做、做多久、交什么，都写清楚了。做完一步，下一个人自动收到提醒。快要晚了，提前就知道。查海外法规、算成本这些费劲的事，也在这里做完。',
    shots: [
      { id: 'a1', title: '全局进度', text: '哪几个新品会晚，老板打开就知道。' },
      { id: 'a2', title: '全部工作流', text: '卡在哪个阶段一眼看到，开会不用再挨个对进度。' },
      { id: 'a3', title: '单个新品', text: '谁在做、卡在哪、下一步轮到谁，都有记录。换人接手，也不会断。' },
      { id: 'a4', title: '法规初审', text: '想卖到哪个国家，先按当地规则查一遍，有风险的早点改，人再复核。' },
    ],
  },
  {
    id: 'overseas',
    title: '海外达人与独立站',
    meaning: ['做海外，最花人的是跟一大批达人来回沟通，还隔着语言。', '把这条线理顺了，小团队也能铺得开。'],
    before: '达人要一个个找，邮件要一封封写。谈价、寄样、催发布全靠表格记，人一多就乱。',
    after: '从找人、发邮件、谈报价，到寄样、收视频，都在一条线上。AI 读来信、翻成中文、起草回复，人看过再发。用户最后下单的独立站也搭好了，换图、改活动，团队自己就能做。',
    shots: [
      { id: 'c2', title: '看回信', text: '中文和原文对着看，谁想合作、谁在问价，一眼就知道。' },
      { id: 'c1', title: '每天的待办', text: '今天该回谁、该给谁寄样、该催谁发布，打开就有，不用靠人记。' },
      { id: 'c3', title: '达人库', text: '每个达人聊到哪一步都留在公司里，换了人也能接着聊。' },
    ],
  },
  {
    id: 'data',
    title: '跨国数据打通',
    meaning: ['生意做到好几个国家，最怕总部看不清家底。', '数据每天自动回来，货快断了、订单有问题，都能提前处理。'],
    before: '当地各用各的财务和库存软件。总部想看数，要等人导表，等拿到手，情况可能已经变了。',
    after: '各国的库存、采购和订单，每天自动汇到一起。该补货、该催单，早上就推给负责的人。新订单先自动检查，人确认后再发给仓库。',
    shots: [
      { id: 'c4', title: '主动提醒', text: '不用天天翻报表。有事系统来找你，发生了什么、该做什么都写清楚。' },
      { id: 'c5', title: '订单转仓库', text: '不用再手工抄单。有问题的先拦下来，发错货的机会就少了。' },
    ],
  },
];

const products = [
  {
    title: '老家伙电商增长引擎',
    text: '看到一条卖得好的视频，贴个链接，就知道它为什么卖得好，自己的产品该怎么拍。',
    action: '看案例库',
    href: 'https://chaijie.handsomeng.com/cases',
  },
  {
    title: '电商增长工具箱',
    text: '选品、定位、脚本、投放复盘，卡在哪一步就用哪个。30 个工具全部开源，免费用。',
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
      {/* 每一行各占一个整行，任何宽度都在固定位置换行 */}
      <h1 className="mt-5 text-[clamp(1.5rem,7.6vw,2.125rem)] font-semibold leading-[1.2] tracking-[-0.02em] text-[#F2F1EA] md:text-[3rem] lg:text-[3.25rem]">
        <span className="block whitespace-nowrap">先把业务理顺，</span>
        {/* 标题带全站的扫光效果（文字填充透明），要换色得把填充色一起盖掉 */}
        <span className="block whitespace-nowrap text-[#9CC7B0] [-webkit-text-fill-color:#9CC7B0]">再让 AI 接手。</span>
      </h1>
      <p className="mt-6 max-w-[46rem] text-[15px] leading-[1.85] text-[#B5B6AC] md:text-[16px]">
        <span className="md:block">这是我给电商公司做的四套系统。</span>
        <span className="md:block">值不值得做，我只看三件事：能不能多做生意，能不能省下人，能不能少花冤枉钱。</span>
      </p>
      <p className="mt-3 text-[13px] leading-[1.7] text-[#8B867F]">界面来自真实系统，行业、公司、产品、人名和数字都换成了演示数据。</p>
      <ul className={`${STRIP} mt-8 grid-cols-1 sm:grid-cols-2 md:mt-10 lg:grid-cols-4`}>
        {index.map((c) => (
          <li key={c.id} className={`${CELL} flex`}>
            <a href={`#${c.id}`} className="group flex w-full flex-col p-4 md:p-6">
              <span className="flex items-center justify-between gap-3 text-[12.5px] text-[#9CC7B0]">
                {c.label}
                <span aria-hidden="true" className="text-[14px] leading-none text-[#7FA893] transition-transform group-hover:translate-y-0.5">↓</span>
              </span>
              <span className="mt-2 block text-[17px] font-semibold leading-snug text-[#F2F1EA] transition-colors group-hover:text-[#9CC7B0]">
                {c.text}
              </span>
            </a>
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
      这套循环已经在账户里跑。两周统计下来，账户新素材的消耗，<Em>超过 15%</Em> 来自它。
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
      <p className="text-[18px] font-medium leading-[1.6] text-[#F2F1EA] md:text-[22px]">
        <span className="md:block">{item.meaning[0]}</span>
        <span className="text-[#9CC7B0] md:block">{item.meaning[1]}</span>
      </p>
      <div className="mt-6 grid gap-4 md:mt-8 md:grid-cols-2">
        <article className={`${CARD} p-5 md:p-7`}>
          <h3 className="text-[12.5px] text-[#8B867F]">原来</h3>
          <p className="mt-2 text-[14.5px] leading-[1.8] text-[#A9A9A0]">{item.before}</p>
        </article>
        <article className={`${CARD} relative overflow-hidden border-[#2C4A3F]! p-5 md:p-7`}>
          <Glow />
          <h3 className="relative text-[12.5px] text-[#9CC7B0]">现在</h3>
          <p className="relative mt-2 text-[14.5px] leading-[1.8] text-[#E9EBDF]">{item.after}</p>
        </article>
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
    <SectionHeader index="05" title="可以直接打开用的" subtitle="这两个是我自己的产品，点开就能用。" />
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
