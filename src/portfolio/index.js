// Portfolio 模块统一导出
export { PortfolioApp, default as PortfolioAppDefault } from './PortfolioApp.jsx';
export { sections } from './sections/index.js';

// 重新导出各个section组件，方便单独使用
export {
  Navigation,
  FloatingSocial,
  AvatarHero,
  BioHeader,
  ResumeTimeline,
  PortfolioGallery,
  ServicesSection,
  GlobalFooter
} from './sections/index.js';

// 默认导出主应用组件
export { PortfolioApp as default } from './PortfolioApp.jsx';
