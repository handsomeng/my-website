/**
 * 首屏以下各板块共用的版式零件。
 * 只用 CSS 响应式，不依赖 JS 判断屏幕宽度，预渲染出来的 HTML 和浏览器里看到的一致。
 */

/** 卡片底：比页面背景亮一档，细边框 */
export const CARD = 'fx-card fx-rise rounded-2xl border border-[#272624] bg-[#1A1A19]';
/** 细线拼格：外层用它，里面每格用 CELL */
export const STRIP = 'fx-rise grid gap-px overflow-hidden rounded-2xl border border-[#272624] bg-[#272624]';
export const CELL = 'bg-[#181817]';

export const Section = ({ id, children, className = '' }) => (
  <section id={id} className={`relative px-6 py-12 md:py-[72px] ${className}`}>
    <div className="mx-auto max-w-6xl">{children}</div>
  </section>
);

/** 板块标题：序号、标题、一句说明排成一行，右侧可放操作 */
export const SectionHeader = ({ index, title, subtitle, action }) => (
  <header className="fx-head mb-6 grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-5 gap-y-2 border-b border-[#272624] pb-5 md:mb-8 md:flex">
    <div className="flex items-baseline gap-3">
      {index && <span className="font-numeral text-[15px] text-[#7FA893]">{index}</span>}
      <h2 className="text-[1.625rem] font-semibold leading-tight tracking-[-0.01em] text-[#F2F1EA] md:text-[1.875rem]">
        {title}
      </h2>
    </div>
    {subtitle && (
      <p className="order-3 col-span-2 text-[14px] leading-relaxed text-[#8B867F] md:order-2">{subtitle}</p>
    )}
    {action && <div className="order-2 flex-none self-center md:order-3 md:ml-auto">{action}</div>}
  </header>
);

/** 小标签 */
export const Chip = ({ children, tone = 'default' }) => (
  <span
    className={`inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-[3px] text-[12px] leading-[1.5] ${
      tone === 'accent'
        ? 'border-[#2C4A3F] bg-[#14271F] text-[#9CC7B0]'
        : 'border-[#302E2B] bg-[#1F1F1D] text-[#A9A9A0]'
    }`}
  >
    {children}
  </span>
);

export const Chips = ({ items, tone }) =>
  items && items.length ? (
    <div className="flex flex-wrap gap-1.5">
      {items.map((k) => (
        <Chip key={k} tone={tone}>
          {k}
        </Chip>
      ))}
    </div>
  ) : null;

/** 要点列表：一行一个短句，前面一个小绿点 */
export const Points = ({ items }) => (
  <ul className="space-y-2">
    {items.map((p, i) => (
      <li key={i} className="relative pl-4 text-[14.5px] leading-[1.65] text-[#C4C5BB]">
        <span aria-hidden="true" className="absolute left-0 top-[0.72em] h-1 w-1 rounded-full bg-[#7FA893]" />
        {p}
      </li>
    ))}
  </ul>
);

/** 句子里要突出的数字和词 */
export const Em = ({ children }) => <strong className="font-semibold text-[#F2F1EA]">{children}</strong>;

export const ArrowLink = ({ href, children }) => (
  <a
    href={href}
    target={href.startsWith('http') ? '_blank' : undefined}
    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
    className="group/al inline-flex items-center gap-1.5 whitespace-nowrap text-[14px] font-medium text-[#E9EBDF] transition-colors hover:text-[#9CC7B0]"
  >
    {children}
    <span aria-hidden="true" className="transition-transform group-hover/al:translate-x-0.5">→</span>
  </a>
);

/** 路径条：上级可点，当前页用绿色小标签 */
export const Crumbs = ({ items, current }) => (
  <nav aria-label="当前位置">
    <ol className="flex items-center gap-2 whitespace-nowrap">
      {items.map((it) => (
        <li key={it.href} className="flex items-center gap-2">
          {/* 上下内边距加大点击区域，负外边距抵消，视觉间距不变 */}
          <a href={it.href} className="-my-2 inline-block py-2 text-[13px] text-[#A9A9A0] transition-colors hover:text-[#F2F1EA]">
            {it.label}
          </a>
          <span aria-hidden="true" className="text-[13px] text-[#5A5650]">/</span>
        </li>
      ))}
      <li aria-current="page">
        <Chip tone="accent">{current}</Chip>
      </li>
    </ol>
  </nav>
);

/** 页面最底部的两格导航，整格可点；back 表示返回上级 */
export const NextPages = ({ items }) => (
  <div className="px-6 pb-4 md:-mt-6">
    <div className={`${STRIP} mx-auto max-w-6xl md:grid-cols-2`}>
      {items.map((p) => (
        <a key={p.href} href={p.href} className={`${CELL} group block p-5 md:p-6`}>
          <span className="block text-[12.5px] text-[#8B867F]">{p.label}</span>
          <span className="mt-1.5 flex items-center gap-1.5 text-[17px] font-semibold leading-snug text-[#F2F1EA] transition-colors group-hover:text-[#9CC7B0]">
            {p.back && <span aria-hidden="true" className="transition-transform group-hover:-translate-x-0.5">←</span>}
            {p.title}
            {!p.back && <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>}
          </span>
          <span className="mt-2 block text-[14px] leading-[1.7] text-[#A9A9A0]">{p.text}</span>
        </a>
      ))}
    </div>
  </div>
);
