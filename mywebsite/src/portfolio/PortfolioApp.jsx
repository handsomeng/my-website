import React from 'react';
import { motion } from 'framer-motion';
import {
  BioHeader,
  SocialStrip,
  ResumeTimeline,
  PortfolioGallery,
  ServicesSection,
  ContactSection,
  GlobalFooter
} from './sections';

/**
 * PortfolioApp - 个人作品集应用主组件
 * 极简、干净的组件组合，完美遵循设计系统
 */
export const PortfolioApp = ({
  // 个人信息配置
  personalInfo = {
    name: "张三",
    tagline: "全栈开发者 & 设计爱好者",
    avatarSrc: null,
    email: "contact@example.com",
    location: "中国 · 北京"
  },
  
  // 社交媒体链接
  socialLinks = [],
  
  // 时间线数据
  timelineData = [],
  
  // 作品集数据
  portfolioData = [],
  
  // 版权信息
  footerInfo = {
    copyright: "© 2024 张三",
    beianInfo: "京ICP备12345678号"
  },
  
  // 联系表单提交处理
  onContactSubmit,
  
  className = ""
}) => {
  // 页面加载动画配置
  const pageVariants = {
    initial: { opacity: 0 },
    animate: { 
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div 
      className={`portfolio-app min-h-screen bg-[#151515] text-[#E9EBDF] font-inter ${className}`}
      variants={pageVariants}
      initial="initial"
      animate="animate"
    >
      {/* 01 ▸ BioHeader - 名称 + 一句话简介 + 头像 */}
      <BioHeader 
        displayName={personalInfo.name}
        tagline={personalInfo.tagline}
        avatarSrc={personalInfo.avatarSrc}
      />

      {/* 02 ▸ SocialStrip - 社媒链接条 */}
      <SocialStrip 
        socialLinks={socialLinks}
      />

      {/* 03 ▸ ResumeTimeline - 工作经历时间线 */}
      <ResumeTimeline 
        timelineData={timelineData}
      />

      {/* 04 ▸ PortfolioGallery - 现在在做什么 */}
      <PortfolioGallery 
        portfolioData={portfolioData}
      />

      {/* 05 ▸ ServicesSection - 我可以为你做什么 */}
      <ServicesSection />

      {/* 06 ▸ ContactSection - 联系我表单或邮箱按钮 */}
      <ContactSection 
        onSubmit={onContactSubmit}
      />

      {/* 07 ▸ GlobalFooter - 页脚 – 版权 & 备案信息 */}
      <GlobalFooter 
        copyright={footerInfo.copyright}
        beianInfo={footerInfo.beianInfo}
        showBackToTop={true}
      />
    </motion.div>
  );
};

export default PortfolioApp;
