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
