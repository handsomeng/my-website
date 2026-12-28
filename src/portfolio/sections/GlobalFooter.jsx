import { ArrowUp } from 'lucide-react';

/**
 * GlobalFooter - 全局页脚
 * 一行身份和导航，一行版权和备案。
 */
const links = [
  { label: '我的擅长', href: '#expertise' },
  { label: '企业分享', href: '#speaking' },
  { label: '企业 AI 落地', href: '/fde/' },
  { label: '在做什么', href: '#projects' },
  { label: '思考与拆解', href: '/thoughts/' },
  { label: '关于我', href: '#about' },
];

export const GlobalFooter = ({
  copyright = '© 2024 张三',
  beianInfo = '京ICP备12345678号',
  showBackToTop = true,
  className = '',
  base = '',
}) => (
  <footer className={`mt-8 border-t border-[#272624] px-6 ${className}`}>
    <div className="mx-auto max-w-6xl py-10 md:py-12">
      <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-[17px] font-semibold text-[#F2F1EA]">
            郭瀚森 <span className="ml-1 font-normal text-[#8B867F]">HandsoMeng</span>
          </p>
          <p className="mt-2 text-[13.5px] leading-[1.7] text-[#8B867F]">
            内容电商 AI 增长顾问 · 腾讯云官方合作 AI 讲师 · 20w 粉博主
            <br />
            用 AI 把内容电商的增长做成一套能复制的系统
          </p>
        </div>

        <div className="flex flex-col gap-4 md:items-end">
          <nav aria-label="页脚导航" className="flex flex-wrap gap-x-6 gap-y-2 text-[13.5px]">
            {links.map((l) => (
              <a key={l.label} href={l.href.startsWith('#') ? `${base}${l.href}` : l.href} className="text-[#C4C5BB] transition-colors hover:text-[#F2F1EA]">
                {l.label}
              </a>
            ))}
          </nav>
          <p className="text-[13.5px] text-[#8B867F]">
            <a href="mailto:martinwm2011@hotmail.com" className="text-[#C4C5BB] transition-colors hover:text-[#F2F1EA]">
              martinwm2011@hotmail.com
            </a>
            <span className="mx-2.5" aria-hidden="true">·</span>
            杭州 / 北京
          </p>
        </div>
      </div>

      <div className="footer-meta mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-[#272624] pt-6 text-[12.5px] text-[#6F6B65]">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span>{copyright}</span>
          {beianInfo && (
            <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#A9A9A0]">
              {beianInfo}
            </a>
          )}
        </p>
        {showBackToTop && (
          <a href="#home" className="inline-flex items-center gap-1.5 text-[#8B867F] transition-colors hover:text-[#F2F1EA]">
            <ArrowUp size={14} aria-hidden="true" />
            返回顶部
          </a>
        )}
      </div>
    </div>
  </footer>
);

export default GlobalFooter;
