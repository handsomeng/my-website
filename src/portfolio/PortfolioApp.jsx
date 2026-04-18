import React from 'react';
import { motion } from 'framer-motion';
import {
  Navigation,
  FloatingSocial,
  BioHeader,
  ExpertiseSection,
  ResumeTimeline,
  PortfolioGallery,
  ServicesSection,
  AboutSection,
  RecentlySection,
  GlobalFooter
} from './sections';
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

  // 活动现场图（可选，传入后在 speaking 区卡片下方平铺一排缩略图）
  eventPhotos = null,

  // 版权信息
  footerInfo = {
    copyright: "© 2024 张三",
    beianInfo: "京ICP备12345678号"
  },
  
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
      {/* 背景星星效果 */}
      <StarsEffect maxStars={30} />

      {/* 顶部导航栏 */}
      <Navigation />

      {/* 右侧悬浮联系方式 */}
      <FloatingSocial socialLinks={socialLinks} />

      {/* 01 ▸ BioHeader - 名称 + 一句话简介 + 头像 */}
      <section id="home">
        <BioHeader
          displayName={personalInfo.name}
          englishName="HandsoMeng"
          tagline={personalInfo.tagline}
          taglineTags={personalInfo.taglineTags}
          avatarSrc={personalInfo.avatarSrc}
        />
      </section>

      {/* 02 ▸ ExpertiseSection - 我的擅长 */}
      <section id="expertise">
        <ExpertiseSection />
      </section>

      {/* 03 ▸ ResumeTimeline - 工作经历时间线 */}
      <section id="experience">
        <ResumeTimeline 
          timelineData={timelineData}
        />
      </section>

      {/* 04a ▸ SpeakingGallery - 企业/活动 AI 分享（仅在传入 speakingData 时渲染） */}
      {speakingData && speakingData.length > 0 && (
        <section id="speaking">
          <PortfolioGallery
            portfolioData={speakingData}
            title={speakingTitle}
            subtitle={speakingSubtitle}
          />
          {eventPhotos && eventPhotos.length > 0 && (
            <div className="max-w-7xl mx-auto px-6 -mt-6 md:-mt-8 mb-10 md:mb-12">
              <p
                className="mb-3 text-center md:text-left"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                  fontSize: '12px',
                  lineHeight: 1.3,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  color: '#8B867F'
                }}
              >
                活动现场
              </p>
              <div className="grid grid-cols-3 md:grid-cols-9 gap-2 md:gap-2.5">
                {eventPhotos.map((src, idx) => (
                  <div
                    key={src}
                    className="relative aspect-[4/3] overflow-hidden rounded-md border border-[#433E38] bg-[#242424] group"
                  >
                    <img
                      src={src}
                      alt={`活动现场 ${idx + 1}`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* 04b ▸ PortfolioGallery - 现在在做什么 */}
      <section id="projects">
        <PortfolioGallery
          portfolioData={portfolioData}
        />
      </section>

      {/* 05 ▸ ServicesSection - 我可以为你做什么 */}
      {/* 临时隐藏服务模块
      <section id="services">
        <ServicesSection />
      </section>
      */}

      {/* 06 ▸ AboutSection - 关于我 */}
      <section id="about">
        <AboutSection />
      </section>

      {/* 07 ▸ RecentlySection - 一些诗 */}
      <section id="recently">
        <RecentlySection />
      </section>

      {/* 08 ▸ GlobalFooter - 页脚 – 版权 & 备案信息 */}
      <GlobalFooter 
        copyright={footerInfo.copyright}
        beianInfo={footerInfo.beianInfo}
        showBackToTop={true}
      />
    </motion.div>
  );
};

export default PortfolioApp;
