// 个人网页组件统一导出

// 导航和布局组件
export { Navigation, default as NavigationDefault } from './Navigation.jsx';
export { FloatingSocial, default as FloatingSocialDefault } from './FloatingSocial.jsx';

// 基础组件
export { AvatarHero, default as AvatarHeroDefault } from './AvatarHero.jsx';
export { BioHeader, default as BioHeaderDefault } from './BioHeader.jsx';
export { ResumeTimeline, default as ResumeTimelineDefault } from './ResumeTimeline.jsx';
export { PortfolioGallery, default as PortfolioGalleryDefault } from './PortfolioGallery.jsx';
export { ServicesSection, default as ServicesSectionDefault } from './ServicesSection.jsx';
export { AboutSection, default as AboutSectionDefault } from './AboutSection.jsx';
export { RecentlySection, default as RecentlySectionDefault } from './RecentlySection.jsx';
export { ExpertiseSection, default as ExpertiseSectionDefault } from './ExpertiseSection.jsx';
export { GlobalFooter, default as GlobalFooterDefault } from './GlobalFooter.jsx';

// 导入组件用于创建 sections 对象
import { Navigation } from './Navigation.jsx';
import { FloatingSocial } from './FloatingSocial.jsx';
import { AvatarHero } from './AvatarHero.jsx';
import { BioHeader } from './BioHeader.jsx';
import { ResumeTimeline } from './ResumeTimeline.jsx';
import { PortfolioGallery } from './PortfolioGallery.jsx';
import { ServicesSection } from './ServicesSection.jsx';
import { AboutSection } from './AboutSection.jsx';
import { RecentlySection } from './RecentlySection.jsx';
import { ExpertiseSection } from './ExpertiseSection.jsx';
import { GlobalFooter } from './GlobalFooter.jsx';

// 方便批量导入的对象
export const sections = {
  Navigation,
  FloatingSocial,
  AvatarHero,
  BioHeader,
  ResumeTimeline,
  PortfolioGallery,
  ServicesSection,
  AboutSection,
  RecentlySection,
  ExpertiseSection,
  GlobalFooter
};

export default sections;
