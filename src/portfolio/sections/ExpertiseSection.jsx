import { Section, SectionHeader, CARD, STRIP, CELL, Chips, Points, Em, ArrowLink } from '../ui.jsx';

/**
 * ExpertiseSection - 我的擅长
 * 上面一条关键数字，下面四张卡：每张一个领域，拆成几条短句加关键词。
 */

const stats = [
  { value: '20w+', label: '全网粉丝' },
  { value: '10', unit: '年', label: '增长负责人经验' },
  { value: '30', unit: '个', label: '开源电商增长 AI 工具' },
  { value: '20+', unit: '场', label: '企业与行业 AI 分享' },
];

const expertise = [
  {
    title: '内容电商增长',
    lead: '把打品流程拆成团队照着就能做的步骤',
    points: [
      '从选品、定位、卖点到达人和投放，全流程都管',
      <>先用 <Em>KOC</Em> 测出跑得通的场景和说法</>,
      '再交给投流和直播间放大',
    ],
    keywords: ['打品全流程', '场景机会地图', '卖点与买点', 'KOC 测品'],
  },
  {
    title: '爆款拆解与投放复盘',
    lead: '找出能复刻的前三秒、画面和话术',
    points: [
      '逐条拆竞品的带货视频和直播间',
      '比如把一个品牌一年的带货视频逐秒拆完',
      '千川素材和直播间按天复盘',
    ],
    keywords: ['竞品全量拆解', '千川素材复盘', '直播间诊断'],
  },
  {
    title: '电商公司 AI 提效',
    lead: '先挑最痛的一个点跑通，再复制到整个团队',
    points: [
      '把内容生产、投放复盘、开品和客服做成 AI 工作流',
      <>曾获集团 <Em>AI-Hackathon 冠军</Em></>,
    ],
    keywords: ['AI 工作流', '企业 AI 分级', '团队培训'],
    link: { href: '/fde/', label: '看具体怎么做' },
  },
  {
    title: '内容与 IP 操盘',
    lead: '自己的账号，就是这些方法的试验田',
    points: [
      <><Em>20w 粉</Em>自媒体博主，做出过抖音 <Em>600w+</Em> 播放的爆款</>,
      <>单月播放量破 <Em>2000w</Em>，视频号单月破 <Em>500w</Em></>,
    ],
    keywords: ['短视频爆款', '口播与剪辑', '多平台分发'],
  },
];

export const ExpertiseSection = () => (
  <Section id="expertise">
    <SectionHeader index="01" title="我的擅长" subtitle="围绕内容电商，用 AI 把增长做成一套能复制的系统。" />

    <dl className={`${STRIP} grid-cols-2 lg:grid-cols-4`}>
      {stats.map((s) => (
        <div key={s.label} className={`${CELL} px-5 py-4 md:px-7 md:py-6`}>
          <dt className="sr-only">{s.label}</dt>
          <dd>
            <span data-fx-count="" className="font-numeral text-[2.25rem] leading-none text-[#F2F1EA] md:text-[2.75rem]">{s.value}</span>
            {s.unit && <span className="ml-1.5 text-[13px] text-[#8B867F]">{s.unit}</span>}
            <p className="mt-2.5 text-[13px] leading-snug text-[#A9A9A0]">{s.label}</p>
          </dd>
        </div>
      ))}
    </dl>

    <div className="mt-4 grid gap-4 md:grid-cols-2">
      {expertise.map((item, i) => (
        <article key={item.title} className={`${CARD} flex flex-col p-5 md:p-7`}>
          <div className="flex items-baseline gap-3">
            <span className="font-numeral text-[15px] text-[#7FA893]">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="text-[1.25rem] font-semibold leading-snug text-[#F2F1EA]">{item.title}</h3>
          </div>
          <p className="mt-2 text-[15px] leading-relaxed text-[#E9EBDF]">{item.lead}</p>
          <div className="mt-3.5 flex-1 border-t border-[#272624] pt-3.5 md:mt-4 md:pt-4">
            <Points items={item.points} />
          </div>
          <div className="mt-4 md:mt-5">
            <Chips items={item.keywords} />
          </div>
          {item.link && (
            <div className="mt-4">
              <ArrowLink href={item.link.href}>{item.link.label}</ArrowLink>
            </div>
          )}
        </article>
      ))}
    </div>
  </Section>
);

export default ExpertiseSection;
