import { Award, Trophy, Mic, Users } from 'lucide-react';
import { Section, SectionHeader, CARD, STRIP, CELL, Chip, Chips, ArrowLink } from '../ui.jsx';

/**
 * 首屏以下的板块：经历、分享、项目、思考、认可。
 * 数据都从 AppPortfolio.jsx 传进来，这里只管版式。每个板块用自己的版式，方便一眼分清。
 */

/** 经历：桌面横向时间轴（从现在往回看），手机竖向时间轴 */
export const ExperienceSection = ({ items = [] }) => (
  <Section id="experience">
    <SectionHeader index="02" title="个人经历" subtitle="从互联网增长到内容电商，一路做的都是增长。" />
    <ol className="fx-timeline grid lg:grid-cols-4">
      {items.map((item, i) => (
        <li
          key={item.title + item.period}
          className="relative border-l border-[#33312E] pb-9 pl-6 last:pb-0 lg:border-l-0 lg:border-t lg:pb-0 lg:pl-0 lg:pr-8 lg:pt-7"
        >
          <span
            aria-hidden="true"
            className={`fx-tl-dot absolute -left-[5px] top-1 h-[9px] w-[9px] rounded-full lg:-top-[5px] lg:left-0 ${
              i === 0 ? 'bg-[#7FA893] shadow-[0_0_0_4px_rgba(127,168,147,0.18)]' : 'border border-[#5A5650] bg-[#151515]'
            }`}
          />
          <p className={`font-numeral text-[15px] leading-none ${i === 0 ? 'text-[#9CC7B0]' : 'text-[#8B867F]'}`}>
            {item.period}
          </p>
          <h3 className="mt-3 text-[1.125rem] font-semibold leading-snug text-[#F2F1EA]">{item.title}</h3>
          <p className="mt-1 text-[13px] leading-relaxed text-[#8B867F]">
            {[item.company, item.location].filter(Boolean).join(' · ')}
          </p>
          {item.highlights && (
            <div className="mt-3">
              <Chips items={item.highlights} tone={i === 0 ? 'accent' : 'default'} />
            </div>
          )}
          <p className="mt-3 text-[14px] leading-[1.75] text-[#A9A9A0]">{item.description}</p>
        </li>
      ))}
    </ol>
  </Section>
);

/** 分享：上面一排现场照片，下面两列紧凑小格，人数和场次靠右 */
export const SpeakingSection = ({ title, subtitle, items = [], photos = [] }) => (
  <Section id="speaking">
    <SectionHeader index="03" title={title} subtitle={subtitle} />

    {photos.length > 0 && (
      <div className="fx-rise fx-photos no-scrollbar -mx-6 mb-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 md:mx-0 md:grid md:grid-cols-2 md:gap-4 lg:grid-cols-4 md:overflow-visible md:px-0">
        {photos.map((p) => (
          <picture key={p.src} className="fx-photo block aspect-[3/2] w-[84%] flex-none snap-center overflow-hidden rounded-2xl bg-[#242424] md:w-auto">
            <source srcSet={`${p.small} 800w, ${p.src} 1400w`} sizes="(min-width: 1024px) 276px, (min-width: 768px) 50vw, 84vw" type="image/webp" />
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
    )}

    <ol className={`${STRIP} md:grid-cols-2`}>
      {items.map((item, i) => (
        <li key={item.title} className={`${CELL} flex items-start gap-4 p-5 md:px-6 md:last:odd:col-span-2`}>
          <span className="hidden w-5 flex-none pt-[3px] font-numeral text-[13px] text-[#6F6B65] sm:block">
            {String(i + 1).padStart(2, '0')}
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="text-[16px] font-semibold leading-snug text-[#F2F1EA]">{item.title}</h3>
            <p className="mt-1 text-[13px] text-[#9CC7B0]">{item.subtitle}</p>
            <p className="mt-2 text-[13.5px] leading-[1.7] text-[#A9A9A0]">{item.description}</p>
          </div>
          {item.figure && (
            <p className="flex-none text-right">
              <span data-fx-count="" className="block font-numeral text-[1.625rem] leading-none text-[#F2F1EA]">{item.figure}</span>
              <span className="mt-1.5 block text-[12px] text-[#8B867F]">{item.figureLabel}</span>
            </p>
          )}
        </li>
      ))}
    </ol>
  </Section>
);

const ProjectMark = ({ item, size = 'md' }) => {
  const box = size === 'lg' ? 'h-12 w-12 rounded-xl text-[15px]' : 'h-10 w-10 rounded-[10px] text-[13px]';
  const px = size === 'lg' ? 48 : 40;
  return item.logo ? (
    <img src={item.logo} alt="" width={px} height={px} loading="lazy" decoding="async" className={`${box} flex-none border border-[#302E2B] object-cover`} />
  ) : (
    <span className={`${box} flex flex-none items-center justify-center border border-[#2C4A3F] bg-[#0E352C] font-semibold text-[#E9EBDF]`}>
      {item.mark}
    </span>
  );
};

/** 项目：两个带链接的产品放大成主卡，其余三个做成一排小卡 */
export const ProjectsSection = ({ items = [] }) => {
  const featured = items.filter((p) => p.url);
  const rest = items.filter((p) => !p.url);
  return (
    <Section id="projects">
      <SectionHeader index="04" title="现在在做什么" subtitle="自己做的产品和内容，都是方法的落地。" />

      <div className="grid gap-4 md:grid-cols-2">
        {featured.map((item) => (
          <a
            key={item.title}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${CARD} group relative flex flex-col overflow-hidden p-6 transition-colors hover:border-[#3D5C50] md:p-7`}
          >
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_0%_0%,rgba(127,168,147,0.11),transparent_65%)]" />
            <div className="relative flex items-center gap-4">
              <ProjectMark item={item} size="lg" />
              <div className="min-w-0">
                <h3 className="text-[1.25rem] font-semibold leading-snug text-[#F2F1EA]">{item.title}</h3>
                <p className="mt-0.5 text-[13px] text-[#9CC7B0]">{item.subtitle}</p>
              </div>
            </div>
            <p className="relative mt-5 flex-1 text-[14.5px] leading-[1.75] text-[#C4C5BB]">{item.description}</p>
            {item.features && (
              <div className="relative mt-5">
                <Chips items={item.features} />
              </div>
            )}
            <p className="relative mt-6 flex items-center justify-between border-t border-[#272624] pt-4 text-[14px] font-medium text-[#E9EBDF] transition-colors group-hover:text-[#9CC7B0]">
              {item.urlLabel}
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </p>
          </a>
        ))}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {rest.map((item) => (
          <article key={item.title} className={`${CARD} p-5 md:p-6`}>
            <div className="flex items-center gap-3">
              <ProjectMark item={item} />
              <div className="min-w-0">
                <h3 className="text-[16px] font-semibold leading-snug text-[#F2F1EA]">{item.title}</h3>
                <p className="mt-0.5 text-[12.5px] text-[#8B867F]">{item.subtitle}</p>
              </div>
            </div>
            <p className="mt-4 text-[13.5px] leading-[1.75] text-[#A9A9A0]">{item.description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
};

/** 思考：最新一篇放大，其余做成标题列表，摘要只留一行 */
export const ThoughtsSection = ({ items = [], total = 0 }) => {
  const [first, ...rest] = items;
  if (!first) return null;
  return (
    <Section id="thoughts">
      <SectionHeader
        index="05"
        title="思考与拆解"
        subtitle="对内容电商和 AI 提效的思考，以及对品牌爆款的逐条拆解。"
        action={<ArrowLink href="/thoughts/">全部 {total} 篇</ArrowLink>}
      />
      <div className="grid gap-4 lg:grid-cols-12">
        <a
          href={`/thoughts/${first.slug}/`}
          className={`${CARD} group relative flex flex-col overflow-hidden p-6 transition-colors hover:border-[#3D5C50] md:p-8 lg:col-span-5`}
        >
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_60%_at_0%_0%,rgba(127,168,147,0.10),transparent_65%)]" />
          <p className="relative flex items-center gap-2.5 text-[13px] text-[#8B867F]">
            <Chip tone="accent">最新 · {first.tag}</Chip>
            <span className="font-numeral">{first.date}</span>
          </p>
          <h3 className="relative mt-5 text-[1.5rem] font-semibold leading-[1.4] text-[#F2F1EA] md:text-[1.625rem]">{first.title}</h3>
          <p className="relative mt-4 flex-1 text-[14.5px] leading-[1.8] text-[#B5B6AC]">{first.summary}</p>
          <p className="relative mt-6 flex items-center gap-1.5 text-[14px] font-medium text-[#E9EBDF] transition-colors group-hover:text-[#9CC7B0]">
            阅读全文
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
          </p>
        </a>

        <ul className={`${CARD} overflow-hidden lg:col-span-7`}>
          {rest.map((t) => (
            <li key={t.slug} className="border-b border-[#272624] last:border-b-0">
              <a href={`/thoughts/${t.slug}/`} className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-[#1F1F1D] md:px-6">
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-2 text-[12.5px] text-[#8B867F]">
                    <span className="text-[#9CC7B0]">{t.tag}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-numeral">{t.date}</span>
                  </p>
                  <h3 className="mt-1 text-[16px] font-semibold leading-snug text-[#F2F1EA]">{t.title}</h3>
                  <p className="mt-1 truncate text-[13px] text-[#8B867F]">{t.summary}</p>
                </div>
                <span aria-hidden="true" className="flex-none text-[#5A5650] transition-all group-hover:translate-x-1 group-hover:text-[#9CC7B0]">→</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
};

const credentialIcons = [Award, Trophy, Mic, Users];

/** 认可：有评价原话时先放评价，下面一排公开头衔 */
export const PraiseSection = ({ quotes = [], credentials = [] }) => (
  <Section id="praise">
    <SectionHeader
      index="06"
      title={quotes.length ? '他们怎么说' : '认可'}
      subtitle={quotes.length ? '合作过的老板、上过课的学员和同行的评价。' : '公开的头衔、比赛和活动经历。'}
    />

    {quotes.length > 0 && (
      <div className="mb-4 grid gap-4 md:grid-cols-2">
        {quotes.map((q) => (
          <figure key={q.text} className={`${CARD} p-6 md:p-7`}>
            <blockquote className="text-[15.5px] leading-[1.85] text-[#E9EBDF]">「{q.text}」</blockquote>
            <figcaption className="mt-4 text-[13px] text-[#8B867F]">
              <span className="text-[#CBCCC4]">{q.name}</span>
              {q.role && ` · ${q.role}`}
            </figcaption>
          </figure>
        ))}
      </div>
    )}

    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {credentials.map((c, i) => {
        const Icon = credentialIcons[i % credentialIcons.length];
        return (
          <li key={c.title} className={`${CARD} flex items-start gap-4 p-5 lg:block lg:p-6`}>
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-[10px] border border-[#2C4A3F] bg-[#14271F] text-[#9CC7B0]">
              <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div className="min-w-0 self-center lg:mt-4">
              <p className="text-[16px] font-semibold leading-snug text-[#F2F1EA]">{c.title}</p>
              {c.detail && <p className="mt-1.5 text-[13.5px] leading-[1.7] text-[#A9A9A0]">{c.detail}</p>}
            </div>
          </li>
        );
      })}
    </ul>
  </Section>
);
