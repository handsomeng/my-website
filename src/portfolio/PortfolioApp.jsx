import React from 'react';
import {
  Navigation,
  FloatingSocial,
  BioHeader,
  ExpertiseSection,
  AboutSection,
  RecentlySection,
  GlobalFooter
} from './sections';
import {
  ExperienceSection,
  SpeakingSection,
  ProjectsSection,
  ThoughtsSection,
  PraiseSection
} from './sections/ProfileSections.jsx';
import { StarsEffect } from '../components/StarsEffect';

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

  // 额外的演讲/培训分享数据（可选，传入后会在「在做的项目」上方单独渲染一个分享模块）
  speakingData = null,
  speakingTitle = "企业 / 活动 AI 分享",
  speakingSubtitle = "面向政府、企业与行业活动的演讲与培训经历",

  // 活动现场大图
  eventPhotos = [],

  // 思考与拆解：首页展示的几篇和总篇数
  thoughts = [],
  thoughtsTotal = 0,

  // 认可：评价原话和公开头衔
  quotes = [],
  credentials = [],

  // 版权信息
  footerInfo = {
    copyright: "© 2024 张三",
    beianInfo: "京ICP备12345678号"
  },
  
  className = ""
}) => {
  return (
    <div className={`portfolio-app min-h-screen pb-24 md:pb-0 bg-[#151515] text-[#E9EBDF] font-inter ${className}`}>
      {/* 背景星星效果 */}
      <StarsEffect maxStars={30} />

      {/* 顶部导航栏 */}
      <Navigation />

      {/* 右侧悬浮联系方式 */}
      <FloatingSocial socialLinks={socialLinks} />

      {/* 01 ▸ BioHeader - 名称 + 一句话简介 + 头像（首屏保持原样） */}
      <section id="home">
        <BioHeader
          displayName={personalInfo.name}
          englishName="HandsoMeng"
          tagline={personalInfo.tagline}
          taglineTags={personalInfo.taglineTags}
          avatarSrc={personalInfo.avatarSrc}
        />
      </section>

      <ExpertiseSection />
      <ExperienceSection items={timelineData} />
      {speakingData && speakingData.length > 0 && (
        <SpeakingSection title={speakingTitle} subtitle={speakingSubtitle} items={speakingData} photos={eventPhotos} />
      )}
      <ProjectsSection items={portfolioData} />
      {thoughts.length > 0 && <ThoughtsSection items={thoughts} total={thoughtsTotal} />}
      <PraiseSection quotes={quotes} credentials={credentials} />

      <AboutSection />
      <RecentlySection />

      <GlobalFooter
        copyright={footerInfo.copyright}
        beianInfo={footerInfo.beianInfo}
        showBackToTop={true}
      />
    </div>
  );
};

export default PortfolioApp;
