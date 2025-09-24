// 个人网页组件统一导出
export { AvatarHero, default as AvatarHeroDefault } from './AvatarHero.jsx';
export { BioHeader, default as BioHeaderDefault } from './BioHeader.jsx';
export { SocialStrip, default as SocialStripDefault } from './SocialStrip.jsx';
export { ResumeTimeline, default as ResumeTimelineDefault } from './ResumeTimeline.jsx';
export { PortfolioGallery, default as PortfolioGalleryDefault } from './PortfolioGallery.jsx';
export { ServicesSection, default as ServicesSectionDefault } from './ServicesSection.jsx';
export { ContactSection, default as ContactSectionDefault } from './ContactSection.jsx';
export { GlobalFooter, default as GlobalFooterDefault } from './GlobalFooter.jsx';

// 导入组件用于创建 sections 对象
import { AvatarHero } from './AvatarHero.jsx';
import { BioHeader } from './BioHeader.jsx';
import { SocialStrip } from './SocialStrip.jsx';
import { ResumeTimeline } from './ResumeTimeline.jsx';
import { PortfolioGallery } from './PortfolioGallery.jsx';
import { ServicesSection } from './ServicesSection.jsx';
import { ContactSection } from './ContactSection.jsx';
import { GlobalFooter } from './GlobalFooter.jsx';

// 方便批量导入的对象
export const sections = {
  AvatarHero,
  BioHeader,
  SocialStrip,
  ResumeTimeline,
  PortfolioGallery,
  ServicesSection,
  ContactSection,
  GlobalFooter
};

export default sections;
