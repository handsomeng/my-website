import React from 'react';
import { PortfolioApp } from './portfolio';

/**
 * AppPortfolio - 个人网页应用
 * 极简、干净的个人作品集网站
 */
function AppPortfolio() {
  // 个人信息配置
  const personalInfo = {
    name: "王蒙",
    tagline: "独立开发者 & 自媒体 & 互联网增长专家",
    avatarSrc: "/images/avatar.jpg", // 使用真实头像
    email: "martinwm2011@hotmail.com",
    location: "银湖 · 杭州 · 北京"
  };

  // 社交媒体链接配置
  const socialLinks = [
    {
      name: '公众号',
      description: '关注我的公众号',
      content: '蒙在鼓里',
      icon: 'MessageCircle'
    },
    {
      name: '微信',
      description: '添加微信好友',
      content: 'DamonWang1993',
      icon: 'Phone'
    },
    {
      name: '即刻',
      description: '即刻 App 关注我',
      content: 'HandsoMeng',
      icon: 'Zap'
    },
    {
      name: '邮箱',
      description: '发送邮件联系',
      content: 'martinwm2011@hotmail.com',
      icon: 'Mail'
    }
  ];

  // 工作经历时间线数据
  const timelineData = [
    {
      id: 1,
      type: 'work',
      title: '杭州个体户',
      company: '独立创业',
      location: '杭州',
      period: '2025 - 至今',
      description: '专注于独立产品开发和自媒体内容创作，打造个人品牌。运营多个产品线和内容平台，积累了丰富的增长和运营经验。',
      technologies: ['产品开发', '自媒体运营', '增长策略', '个人品牌'],
      icon: '🚀'
    },
    {
      id: 2,
      type: 'work',
      title: '增长负责人',
      company: 'E 轮在线教育公司',
      location: '北京',
      period: '2022 - 2025',
      description: '负责公司整体增长策略制定和执行，管理增长团队，通过数据驱动的方式实现用户增长和营收提升。建立完善的增长体系和运营流程。',
      technologies: ['增长策略', '数据分析', '用户运营', '团队管理'],
      icon: '📈'
    },
    {
      id: 3,
      type: 'work',
      title: '增长负责人',
      company: '独角兽在线教育公司',
      location: '北京',
      period: '2020 - 2021',
      description: '在独角兽公司负责用户增长业务，通过创新的增长策略和精细化运营，实现了用户规模的快速增长和商业化目标的达成。',
      technologies: ['用户增长', '商业化', '运营策略', 'A/B测试'],
      icon: '🦄'
    },
    {
      id: 4,
      type: 'work',
      title: '增长运营',
      company: '教育创业公司',
      location: '北京',
      period: '2019 - 2020',
      description: '在教育创业公司从事增长运营工作，负责用户获取、转化和留存。通过多渠道运营和数据分析，建立了有效的增长运营体系。',
      technologies: ['用户运营', '渠道推广', '转化优化', '数据分析'],
      icon: '🎯'
    },
  ];

  // 现在在做什么 - 作品集数据
  const portfolioData = [
    {
      id: 1,
      title: '青松简历',
      description: '一款 AI 简历润色和模拟面试产品。利用人工智能技术帮助求职者优化简历内容，提供个性化的面试训练，提升求职成功率。',
      category: 'ai-product',
      technologies: ['AI', '简历优化', '面试训练', '求职服务'],
      imageUrl: null,
      githubUrl: null,
      liveUrl: null,
      featured: true,
      stats: {
        stars: 0,
        forks: 0,
        views: 0
      }
    },
    {
      id: 2,
      title: '溪流',
      description: '一款脑波白噪音专注 iOS 应用。结合脑波音频技术和白噪音，帮助用户提升专注力，改善睡眠质量，创造更好的工作学习环境。',
      category: 'mobile-app',
      technologies: ['iOS', '脑波音频', '白噪音', '专注力'],
      imageUrl: null,
      githubUrl: null,
      liveUrl: null,
      featured: true,
      stats: {
        stars: 0,
        forks: 0,
        views: 0
      }
    },
    {
      id: 3,
      title: '郭瀚森',
      description: '自媒体账号运营项目，专注于互联网增长和个人品牌建设内容创作。目前已积累 20w+ 粉丝，持续输出高质量内容。',
      category: 'media',
      technologies: ['内容创作', '社媒运营', '个人品牌', '增长策略'],
      imageUrl: null,
      githubUrl: null,
      liveUrl: null,
      featured: true,
      stats: {
        stars: 200000, // 20w粉丝
        forks: 0,
        views: 0
      }
    },
    {
      id: 4,
      title: '《蒙在鼓里》',
      description: '我的日更公众号，专注于分享个人成长、创业思考和互联网洞察。已经持续日更 600+ 天，为读者提供有价值的思考和启发。',
      category: 'media',
      technologies: ['日更写作', '个人成长', '创业思考', '内容运营'],
      imageUrl: null,
      githubUrl: null,
      liveUrl: null,
      featured: true,
      stats: {
        stars: 600, // 600+天
        forks: 0,
        views: 0
      }
    }
  ];

  // 版权信息
  const footerInfo = {
    copyright: "© 2025 王蒙",
    beianInfo: "" // 暂无备案信息
  };

  // 联系表单提交处理
  const handleContactSubmit = async (formData) => {
    try {
      // 这里可以集成真实的邮件发送服务
      console.log('表单提交数据:', formData);
      
      // 模拟API调用
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });
      
      if (!response.ok) {
        throw new Error('提交失败');
      }
      
      return await response.json();
    } catch (error) {
      console.error('联系表单提交错误:', error);
      throw error;
    }
  };

  return (
    <PortfolioApp
      personalInfo={personalInfo}
      socialLinks={socialLinks}
      timelineData={timelineData}
      portfolioData={portfolioData}
      footerInfo={footerInfo}
      onContactSubmit={handleContactSubmit}
    />
  );
}

export default AppPortfolio;
