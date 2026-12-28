import { Section, SectionHeader, CARD, STRIP, CELL, Chip, ArrowLink, Crumbs, NextPages } from './ui.jsx';
import { FxLayer } from './FxLayer.jsx';
import { Navigation, FloatingSocial, GlobalFooter } from './sections';
import { socialLinks, footerInfo } from './siteData.js';

/**
 * TrainingPage - 页面 /fde/training/：企业 AI 内训
 * 版式零件和 /fde/ 同一套。练习里的行业、文件和数字都是演示内容（本仓库公开）。
 */

const stats = [
  { num: '20+', unit: '场', text: '企业、政府和行业活动的 AI 分享' },
  { num: '4', unit: '场', text: '一家两百多人的公司，按岗位分开讲' },
  { num: '1000', unit: '人场', text: <>腾讯云社区 AI 公开课<span className="whitespace-nowrap">西安站</span></> },
  { num: '2', unit: '天', text: 'AI 内容电商线下课主讲' },
];

const courses = [
  {
    title: 'AI 办公',
    who: '全员，零基础也行',
    practice: '让 AI 直接处理电脑里的文件：审合同、对表格、比报价、写报告、整理资料，每天定时替你查消息',
    gain: '自己岗位能反复用的一套提示词',
  },
  {
    title: 'AI 生图',
    who: '运营、设计、产品',
    practice: '给参考图和产品图，换场景、改尺寸、出包装方案，着急的时候一次出一套海报和文案',
    gain: '能直接套的生图提示词，也知道哪种图该用哪个工具',
  },
  {
    title: 'AI 生视频',
    who: '内容、投放',
    practice: '先出图再动起来，三五秒一段拼成片，一次只改一处',
    gain: '一条自己拼出来的短片，和坏了怎么返工的方法',
  },
  {
    title: '内容电商用 AI',
    who: '编导、投放、达人运营',
    practice: '拆同行爆款的前三秒、场景和口播，再按自己的产品写脚本、出 Brief',
    gain: '一份自己品类的拆解，一篇能拍的脚本',
  },
  {
    title: 'AI 编程入门',
    who: '想自己做小工具的人，不用会写代码',
    practice: '把想法说清楚，让 AI 写出网页和小工具，再存成能反复用的 Skill',
    gain: '一个自己做的、当天就能打开用的小工具',
  },
];

const briefRows = [
  ['目标', '看清早餐场景的视频为什么卖得好，下周写三条脚本要用'],
  ['材料', '桌面「同行视频」文件夹里的 Excel，一共 100 条'],
  ['规则', '只看早餐场景，按销售额排，前 10 条逐条看前三秒'],
  ['交付物', '一页 Word，结论写在最前面，后面附表'],
  ['边界', '原表不要改。没有的数据就写没有，不要猜'],
  ['验收标准', '每个结论都能指到是哪一条视频'],
];

const plans = [
  {
    title: '单场分享',
    spec: '1 到 2 小时 · 人数不限',
    rows: [
      ['适合', '想让全员先知道 AI 现在能干什么'],
      ['怎么上', '我在台上演示，大家打开电脑跟着做'],
    ],
  },
  {
    title: '全天内训',
    spec: '1 天 · 10 至 30 人',
    rows: [
      ['适合', '想让一个部门真正用起来'],
      ['怎么上', '上午一起练，下午做自己手上的活，每人带走一个能用的小工作流'],
    ],
    highlight: true,
  },
  {
    title: '按岗位分场',
    spec: '几场连讲 · 100 人以上',
    rows: [
      ['适合', '人多、岗位差别大的公司'],
      ['怎么上', '每场只讲一类岗位，例子和练习跟着岗位换'],
    ],
  },
];

const steps = [
  { title: '课前', text: '问清各岗位最近在忙什么，把你们的文件做成练习。软件提前装好，课上不耽误时间。' },
  { title: '课上', text: '文件和提示词发到群里，大家一起做。做出来的东西当场打开检查，不行就接着改。' },
  { title: '课后', text: '提示词、练习文件和讲义都留给你们。用的时候卡住了，直接来问我。' },
];

const past = [
  { name: '消费品集团', text: '全员 AI 办公、AI 生图、内容电商', figure: '200 多人的公司' },
  { name: '乳品品牌', text: '内容团队的 AI 生图和脚本' },
  { name: '杭州电商公司', text: '选品、文案、客服和运营怎么用 AI', figure: '100+ 人团队' },
  { name: '高端母婴护理集团', text: '给老板和管理层讲先做哪一件' },
  { name: '腾讯云社区 AI 公开课', text: '西安站主讲', figure: '千人场' },
  { name: 'AI 内容电商线下课', text: '主讲，学员是消费品老板和电商负责人', figure: '两天' },
  { name: '浙江省工会', text: 'AI 落地分享', figure: '100+ 人' },
  { name: '西湖 OpenClaw 城市活动', text: '特邀主讲', figure: '150+ 人' },
];

const eventPhoto = (name, small, large) => ({
  src: `/images/events/web/${name}-${large}.webp`,
  srcSet: `/images/events/web/${name}-${small}.webp ${small}w, /images/events/web/${name}-${large}.webp ${large}w`,
});

const photos = [
  { ...eventPhoto('event-3', 800, 1400), width: 1400, height: 1050, alt: '企业内训现场' },
  { ...eventPhoto('event-6', 800, 1400), width: 1400, height: 1050, alt: 'AI 分享现场' },
  { ...eventPhoto('event-tencent', 800, 909), width: 909, height: 606, alt: '腾讯云社区 AI 公开课西安站' },
  { src: '/images/fde/event-1.webp', width: 720, height: 539, alt: '分享现场交流' },
];

const faqs = [
  { q: '零基础能跟上吗？', a: '能。课上跟 AI 说的都是大白话，不用背提示词，也不用懂代码。' },
  { q: '用什么工具？', a: '以国内能直接用的为主，比如 WorkBuddy。你们已经买了别的工具，就用你们的讲，做法是一样的。' },
  { q: '公司资料安全吗？', a: '练习文件可以先换掉敏感信息。课上会专门讲哪些资料不能给 AI、哪些操作必须由人确认。' },
  {
    q: '讲完会不会又回到老样子？',
    a: (
      <>
        每个部门定一两个人，把好用的做法收成标准，大家照着做，就能一直用下去。想再往前走一步，把 AI 接进每天在跑的流程，可以看
        <a href="/fde/#plans" className="text-[#9CC7B0] underline underline-offset-4 transition-colors hover:text-[#F2F1EA]">工作流诊断和落地</a>。
      </>
    ),
  },
];

const nextPages = [
  { label: '返回', title: '企业 AI 工作流建设', text: '怎么做、怎么合作、服务过的企业', href: '/fde/', back: true },
  { label: '接着看', title: '做过的系统', text: '四条业务线的系统，每张界面截图都能点开看', href: '/fde/cases/' },
];

/** 高亮卡片左上角的绿色渐变 */
const Glow = () => (
  <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_0%_0%,rgba(127,168,147,0.11),transparent_65%)]" />
);

const Num = ({ i }) => <span className="font-numeral text-[15px] text-[#7FA893]">{String(i + 1).padStart(2, '0')}</span>;

const Hero = () => (
  <section id="home" className="px-6 pb-8 pt-28 md:pb-12 md:pt-40">
    <div className="mx-auto max-w-6xl">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <Crumbs items={[{ label: '主页', href: '/' }, { label: '企业 AI', href: '/fde/' }]} current="企业 AI 内训" />
          <h1 className="mt-5 text-[clamp(1.5rem,8.2vw,2.125rem)] font-semibold leading-[1.2] tracking-[-0.02em] text-[#F2F1EA] md:text-[3rem] lg:text-[3.25rem]">
            <span className="block whitespace-nowrap">用你们自己的活，</span>
            {/* 首屏标题的扫光把文字填充设成了透明，这一行单独指定填充色保住绿色 */}
            <span className="block whitespace-nowrap text-[#9CC7B0] [-webkit-text-fill-color:#9CC7B0]">练会用 AI。</span>
          </h1>
          <p className="mt-6 max-w-[38rem] text-[15px] leading-[1.85] text-[#B5B6AC] md:text-[16px]">
            我平时就在公司里用 AI 做投放、开品和海外业务，课上讲的都是自己每天在用的做法。原理讲到够用就停，剩下的时间打开电脑，从一份合同、一张报价单开始练。
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href="#contact" className="inline-flex items-center rounded-full bg-[#E9EBDF] px-6 py-2.5 text-[14px] font-medium text-[#151515] transition-colors hover:bg-[#9CC7B0]">
              聊聊你们团队
            </a>
            <ArrowLink href="#practice">看课上练什么</ArrowLink>
          </div>
        </div>
        <figure className="lg:col-span-5">
          <picture className="block aspect-[3/2] overflow-hidden rounded-2xl border border-[#272624] bg-[#242424]">
            <source srcSet="/images/events/web/event-2-800.webp 800w, /images/events/web/event-2-1400.webp 1276w" sizes="(min-width: 1024px) 460px, 100vw" type="image/webp" />
            <img
              src="/images/events/web/event-2-1400.webp"
              alt="郭瀚森在现场讲 AI"
              width={1276}
              height={958}
              decoding="async"
              className="h-full w-full object-cover"
            />
          </picture>
          <figcaption className="mt-3 text-[12.5px] text-[#8B867F]">腾讯云官方合作 AI 讲师，20+ 场企业与行业 AI 分享</figcaption>
        </figure>
      </div>
      <ul className={`${STRIP} mt-8 grid-cols-2 md:mt-10 lg:grid-cols-4`}>
        {stats.map((s) => (
          <li key={s.num} className={`${CELL} p-4 md:p-6`}>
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

const COURSE_COLS = 'md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)_minmax(0,1.2fr)] md:gap-6';

const Courses = () => (
  <Section id="courses">
    <SectionHeader index="01" title="可以讲的课" subtitle="单讲一门可以，拼成一天也可以" />
    <div className={STRIP}>
      <div aria-hidden="true" className={`${CELL} hidden px-7 py-3 text-[12.5px] text-[#8B867F] ${COURSE_COLS}`}>
        <span />
        <span>练什么</span>
        <span>带走什么</span>
      </div>
      {courses.map((c) => (
        <article key={c.title} className={`${CELL} p-5 md:px-7 md:py-6 ${COURSE_COLS}`}>
          <div>
            <h3 className="text-[17px] font-semibold leading-snug text-[#F2F1EA]">{c.title}</h3>
            <p className="mt-2 text-[13px] leading-[1.7] text-[#9CC7B0]">
              <span className="mr-2 text-[#8B867F]">适合谁</span>
              {c.who}
            </p>
          </div>
          {[['练什么', c.practice], ['带走什么', c.gain]].map(([term, text]) => (
            <div key={term} className="mt-3.5 md:mt-0">
              <p className="mb-1 text-[12.5px] text-[#8B867F] md:sr-only">{term}</p>
              <p className="text-[14.5px] leading-[1.7] text-[#C4C5BB]">{text}</p>
            </div>
          ))}
        </article>
      ))}
    </div>
  </Section>
);

/** 对 AI 说的话：靠右的绿色气泡 */
const Bubble = ({ children }) => (
  <p className="ml-auto w-fit max-w-[90%] rounded-xl border border-[#2C4A3F] bg-[#14271F] px-3.5 py-2.5 text-[14px] leading-[1.65] text-[#E9EBDF]">
    {children}
  </p>
);

/** AI 交回来的小界面：标题栏写文件名 */
const Window = ({ name, aside, note, children }) => (
  <div className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-[#33312E] bg-[#242424]">
    <div className="flex items-center justify-between gap-3 border-b border-[#33312E] px-3 py-2 text-[12px] text-[#A9A9A0]">
      <span>{name}</span>
      {aside}
    </div>
    <div className="flex-1">{children}</div>
    {note && <p className="border-t border-[#33312E] px-3 py-2.5 text-[12.5px] leading-[1.65] text-[#A9A9A0]">{note}</p>}
  </div>
);

const TH = 'border-b border-[#33312E] px-1.5 py-2 text-left align-top font-medium text-[#A9A9A0] first:pl-3 last:pr-3';
const TD = 'border-b border-[#302E2B] px-1.5 py-2 align-top first:pl-3 last:pr-3';
const TABLE = 'w-full border-collapse text-[12.5px] leading-[1.6] text-[#C4C5BB]';

const clauses = [
  { no: '第六条', before: '乙方同意甲方', mark: '永久、无偿', after: '使用乙方肖像及视频内容。', old: '该条款严重不合理，必须删除。', note: '想和您确认一下使用期限。建议写明一年，到期需要续用我们再约，这样双方都清楚。' },
  { no: '第八条', before: '视频修改次数以甲方', mark: '满意为准', after: '。', note: '建议写明两轮以内的修改，超出的部分我们再商量。' },
  { no: '第九条', before: '付款时间由甲方', mark: '另行通知', after: '。', note: '麻烦您补一个付款日期，我这边好安排开票。' },
];

/** 一条条款一行：左正文，右批注；手机上正文在上 */
const Contract = () => (
  <Window name="内容合作合同.docx">
    <ul className="divide-y divide-[#302E2B]">
      {clauses.map((c) => (
        <li key={c.no} className="grid gap-2 p-3 sm:grid-cols-2 sm:gap-3">
          <p className="text-[13.5px] leading-[1.9] text-[#C4C5BB]">
            {c.no}{'\u3000'}{c.before}<mark className="rounded-[3px] bg-[#7FA893]/30 px-0.5 text-[#F2F1EA]">{c.mark}</mark>{c.after}
          </p>
          <div className="space-y-2 text-[12.5px] leading-[1.7]">
            {c.old && <p className="rounded-lg border border-[#33312E] px-3 py-2 text-[#8B867F] line-through">{c.old}</p>}
            <p className="rounded-lg border border-[#7FA893] bg-[#1A1A19] px-3 py-2 text-[#E9EBDF]">{c.note}</p>
          </div>
        </li>
      ))}
    </ul>
  </Window>
);

const WARN = `${TD} bg-[#D9A441]/10 text-[#D9A441]`;

const Warn = ({ children }) => <span className="block whitespace-nowrap text-[12px]">{children}</span>;

const Expenses = () => (
  <Window name="差旅汇总.xlsx" note="找到 3 处问题，已单独列出">
    <table className={TABLE}>
      <thead>
        <tr>
          <th className={TH}>姓名</th>
          <th className={TH}>部门</th>
          <th className={TH}>类型</th>
          <th className={`${TH} text-right`}>金额</th>
        </tr>
      </thead>
      <tbody className="tabular-nums [&_tr:last-child_td]:border-b-0">
        <tr>
          <td className={TD}>员工 01</td>
          <td className={TD}>市场部</td>
          <td className={TD}>高铁</td>
          <td className={`${TD} text-right`}>¥553</td>
        </tr>
        <tr>
          <td className={TD}>员工 02</td>
          <td className={TD}>销售部</td>
          <td className={WARN}>
            <span className="inline-block">「高跌」</span>
            <span className="inline-block">→ 高铁</span>
            <Warn>错别字</Warn>
          </td>
          <td className={`${TD} text-right`}>¥218</td>
        </tr>
        <tr>
          <td className={TD}>员工 03</td>
          <td className={TD}>市场部</td>
          <td className={TD}>机票</td>
          <td className={`${WARN} text-right`}>
            ¥880,000
            <Warn>金额不对</Warn>
          </td>
        </tr>
        <tr>
          <td className={TD}>员工 04</td>
          <td className={TD}>财务部</td>
          <td className={TD}>酒店</td>
          <td className={`${WARN} text-right`}>
            ¥0
            <Warn>金额为 0</Warn>
          </td>
        </tr>
      </tbody>
    </table>
  </Window>
);

const PICK = `${TD} bg-[#14271F] text-right text-[#E9EBDF]`;

const Quotes = () => (
  <Window name="报价对比.xlsx" note="B 单价最低、交期最短，但运费另算，下单前先问清楚。">
    <table className={TABLE}>
      <thead>
        <tr>
          <th className={TH}>250ml 玻璃瓶</th>
          <th className={`${TH} text-right`}>供应商 A</th>
          <th className={`${TH} bg-[#14271F] text-right`}>
            <span className="block text-[#E9EBDF]">供应商 B</span>
            <span className="mt-1 inline-block">
              <Chip tone="accent">推荐</Chip>
            </span>
          </th>
          <th className={`${TH} text-right`}>供应商 C</th>
        </tr>
      </thead>
      <tbody className="tabular-nums [&_tr:last-child_td]:border-b-0">
        {[
          ['单价', '¥1.32', '¥1.18', '¥1.25'],
          ['交期', '15 天', '12 天', '20 天'],
          ['运费', '含', '不含', '含'],
        ].map(([term, a, b, c]) => (
          <tr key={term}>
            <td className={TD}>{term}</td>
            <td className={`${TD} text-right`}>{a}</td>
            <td className={PICK}>{b}</td>
            <td className={`${TD} text-right`}>{c}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </Window>
);

/** 静态开关，只表示已打开 */
const Switch = () => (
  <span aria-hidden="true" className="relative h-4 w-7 flex-none rounded-full bg-[#7FA893]">
    <span className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full bg-[#F2F1EA]" />
  </span>
);

const News = () => (
  <Window name="每天 9:00 自动运行" aside={<Switch />} note="还有 7 条">
    <ul className="divide-y divide-[#302E2B]">
      {[
        ['新品', '低糖果酱新增三个小包装'],
        ['渠道', '便利店早餐柜扩大冷藏区'],
        ['法规', '预包装食品标签要求更新'],
      ].map(([tag, text]) => (
        <li key={tag} className="flex items-start gap-2.5 px-3 py-2.5 text-[13.5px] leading-[1.65] text-[#C4C5BB]">
          <Chip>{tag}</Chip>
          <span>{text}</span>
        </li>
      ))}
    </ul>
  </Window>
);

const Storyboard = () => (
  <Window name="视频拆解报告.md" note="前 3 秒没讲产品名，先给了吃的画面和一个问题。">
    <table className={TABLE}>
      <thead>
        <tr>
          <th className={TH}>时间</th>
          <th className={TH}>画面</th>
          <th className={TH}>字幕</th>
        </tr>
      </thead>
      <tbody className="[&_tr:last-child_td]:border-b-0">
        {[
          ['00:01', '手撕开包装，特写', '早上没胃口？'],
          ['00:02', '果酱抹上热吐司', '先来点酸甜的'],
          ['00:03', '人咬一口，看镜头', '三口就吃完'],
        ].map(([time, shot, line]) => (
          <tr key={time}>
            <td className={`${TD} whitespace-nowrap tabular-nums text-[#8B867F]`}>{time}</td>
            <td className={TD}>{shot}</td>
            <td className={TD}>{line}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </Window>
);

const Prompt = () => (
  <Window name="生图提示词">
    <dl className="divide-y divide-[#302E2B]">
      {[
        ['必须保留', '瓶身形状、标签文字、Logo'],
        ['可以改', '背景、光线、摆放位置'],
        ['画面要求', '早餐桌，自然光，像手机随手拍的'],
        ['比例', '3:4'],
      ].map(([term, text]) => (
        <div key={term} className="grid grid-cols-[4.5em_minmax(0,1fr)] gap-3 px-3 py-2.5 text-[13.5px] leading-[1.65]">
          <dt className="text-[#9CC7B0]">{term}</dt>
          <dd className="text-[#C4C5BB]">{text}</dd>
        </div>
      ))}
    </dl>
  </Window>
);

const drills = [
  {
    title: '审一份合同',
    says: ['文件夹里有一个合同，帮我检索一下风险点，我是乙方。', '在 Word 上加批注，说明不合理的原因，我要发给对方。', '你写得太生硬了，能不能委婉一点？'],
    Result: Contract,
    learn: '不满意就接着让它改，改到能发出去为止。',
  },
  {
    title: '四张表对成一张',
    says: ['读一下这个文件夹，帮我做一个数据清理，按照模板把员工数据匹配进最终的模板表。', '把错误数据和金额为 0 的去掉，再按部门统计一下，做一个 Word 文档，里面贴个图表。'],
    Result: Expenses,
    learn: 'AI 也会漏。做完让它自己再查一遍，最后人过一眼。',
  },
  {
    title: '三家供应商比价',
    says: ['A、B、C 供应商的数据太乱了，帮我整理一下，放进模板里。', '帮我找一下性价比最高的。', '以后我再给你发的 Excel，都按这个模板处理一遍。'],
    Result: Quotes,
    learn: '做顺一次就存成固定做法，下次把文件拖进来就行。',
  },
  {
    title: '每天早上的行业动态',
    says: ['帮我设一个定时任务，每天早上 9 点自动搜索食品行业最新的 10 个动态。', '你现在就给我跑一次，不要等明天早上了。'],
    Result: News,
    learn: '每天都要做的事，设一次就不用再惦记。',
  },
  {
    title: '拆一条爆款视频',
    says: ['按每秒 1 帧拆开这条视频，识别每张图里的人物、产品、动作、场景和字幕，按时间顺序整理成一张分镜表。', '重点分析前 3 秒用了什么画面吸引观众。'],
    Result: Storyboard,
    learn: '视频变成表以后，才能一条条查、放在一起比。',
  },
  {
    title: '出一张产品场景图',
    says: ['图 1 是我的产品，图 2 是我喜欢的场景。先别出图，帮我写一份生图提示词。', '画圈的两个地方去掉，别的不要动。'],
    Result: Prompt,
    learn: '先说清什么不能动，再说要改什么。「高级一点」这种话，AI 听不懂。',
  },
];

const Practice = () => (
  <Section id="practice">
    <SectionHeader index="02" title="课上练什么" subtitle="提示词来自我讲过的课，行业、文件和数字换成了演示内容" />
    <div className="grid gap-4 md:grid-cols-2">
      {drills.map(({ title, says, Result, learn }, i) => (
        // 两列时用子网格，同一行的标题、气泡、小界面和底部那句各自对齐
        <article key={title} className={`${CARD} grid grid-cols-[minmax(0,1fr)] content-start gap-y-4 p-5 md:row-span-4 md:grid-rows-subgrid md:p-7`}>
          <div className="flex items-baseline gap-3">
            <Num i={i} />
            <h3 className="text-[1.25rem] font-semibold leading-snug text-[#F2F1EA]">{title}</h3>
          </div>
          <div className="space-y-2">
            {says.map((s) => (
              <Bubble key={s}>{s}</Bubble>
            ))}
          </div>
          <Result />
          <p className="border-t border-[#272624] pt-4 text-[14px] leading-[1.75] text-[#C4C5BB]">
            <span className="mr-2 text-[12.5px] text-[#9CC7B0]">学什么</span>
            {learn}
          </p>
        </article>
      ))}
    </div>
  </Section>
);

const Brief = () => (
  <Section id="brief">
    <SectionHeader index="03" title="学会怎么派活" subtitle="六样说清楚，AI 才知道做到什么程度算完" />
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
      <article className={`${CARD} flex flex-col p-5 md:p-7`}>
        <h3 className="mb-4 text-[12.5px] text-[#8B867F]">以前这样说</h3>
        <Bubble>帮我分析一下这个 Excel。</Bubble>
        <p className="mb-5 mr-auto mt-2 w-fit max-w-[90%] rounded-xl border border-[#33312E] bg-[#242424] px-3.5 py-2.5 text-[14px] leading-[1.65] text-[#C4C5BB]">
          好的。这份表格共 100 行，包含视频标题、发布时间、播放量、点赞数和销售额等字段，整体数据比较完整。
        </p>
        <p className="mt-auto border-t border-[#272624] pt-4 text-[14px] leading-[1.75] text-[#8B867F]">没说要什么，AI 只能把表格念一遍。</p>
      </article>
      <article className={`${CARD} relative overflow-hidden p-5 md:p-7`}>
        <Glow />
        <h3 className="relative text-[12.5px] text-[#8B867F]">上完课这样说</h3>
        <dl className="relative mt-4 space-y-3.5 border-t border-[#272624] pt-4">
          {briefRows.map(([term, text]) => (
            <div key={term} className="grid grid-cols-[5em_minmax(0,1fr)] gap-3 text-[14.5px] leading-[1.7]">
              <dt className="text-[#9CC7B0]">{term}</dt>
              <dd className="text-[#C4C5BB]">{text}</dd>
            </div>
          ))}
        </dl>
      </article>
    </div>
  </Section>
);

const Format = () => (
  <Section id="format">
    <SectionHeader index="04" title="怎么安排" subtitle="按人数和目的选" />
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
        </article>
      ))}
    </div>
    <ol className="fx-timeline mt-10 grid lg:grid-cols-3">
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
        </li>
      ))}
    </ol>
  </Section>
);

const Past = () => (
  <Section id="past">
    <SectionHeader index="05" title="讲过的" subtitle="企业只写行业，公开活动写名字" />
    <ul className={`${STRIP} md:grid-cols-2`}>
      {past.map((p) => (
        <li key={p.name} className={`${CELL} flex items-center justify-between gap-4 p-5 md:px-7`}>
          <div>
            <h3 className="text-[15px] font-semibold leading-snug text-[#F2F1EA]">
              {p.name}
            </h3>
            <p className="mt-1 text-[14px] leading-[1.7] text-[#A9A9A0]">{p.text}</p>
          </div>
          {p.figure && <p className="flex-none text-[13px] text-[#9CC7B0]">{p.figure}</p>}
        </li>
      ))}
    </ul>

    <div className="fx-rise fx-photos no-scrollbar -mx-6 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 md:mx-0 md:grid md:grid-cols-2 md:gap-4 md:overflow-visible md:px-0 lg:grid-cols-4">
      {photos.map((p) => (
        <picture key={p.src} className="fx-photo block aspect-[3/2] w-[84%] flex-none snap-center overflow-hidden rounded-2xl bg-[#242424] md:w-auto">
          <img
            src={p.src}
            srcSet={p.srcSet}
            sizes="(min-width: 1024px) 280px, (min-width: 768px) 50vw, 84vw"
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

const Faq = () => (
  <Section id="faq">
    <SectionHeader index="06" title="常问的" />
    <div className="grid gap-4 md:grid-cols-2">
      {faqs.map((f) => (
        <article key={f.q} className={`${CARD} p-5 md:p-7`}>
          <h3 className="text-[16px] font-semibold leading-snug text-[#F2F1EA]">{f.q}</h3>
          <p className="mt-3 text-[14px] leading-[1.75] text-[#A9A9A0]">{f.a}</p>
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
          先说说你们团队在忙什么
        </h2>
        <p className="mt-4 text-[14.5px] leading-[1.8] text-[#B5B6AC]">
          告诉我公司做什么、大概多少人来听、最想解决哪件事。我来建议讲哪几门、怎么排。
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

export const TrainingPage = () => (
  <div className="portfolio-app min-h-screen text-pretty pb-24 md:pb-0 bg-[#151515] text-[#E9EBDF] font-inter">
    <FxLayer />
    <Navigation base="/" current="fde" currentIsParent />
    <FloatingSocial socialLinks={socialLinks} />

    <Hero />
    <Courses />
    <Practice />
    <Brief />
    <Format />
    <Past />
    <Faq />
    <Contact />
    <NextPages items={nextPages} />

    <GlobalFooter copyright={footerInfo.copyright} beianInfo={footerInfo.beianInfo} base="/" />
  </div>
);

export default TrainingPage;
