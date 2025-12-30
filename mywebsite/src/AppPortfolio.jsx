import React from 'react';
import { PortfolioApp } from './portfolio';

/**
 * AppPortfolio - 个人网页应用
 * 极简、干净的个人作品集网站
 */
function AppPortfolio() {
  // 个人信息配置
  const personalInfo = {
    name: "郭瀚森",
    tagline: "互联网增长专家 · 独立开发 · 自媒体 · 酒吧合伙人",
    avatarSrc: "/images/avatar-final.jpg", // 使用优化后的头像
    email: "martinwm2011@hotmail.com",
    location: "杭州 / 北京"
  };

  // 社交媒体链接配置
  const socialLinks = [
    {
      name: '公众号',
      description: '关注我的公众号',
      content: '蒙在鼓里',
      icon: 'MessageCircle',
      qrCode: '/images/qrcodes/wechat-public.png'
    },
    {
      name: '微信',
      description: '添加微信好友',
      content: 'DamonWang1993',
      icon: 'Phone',
      qrCode: '/images/qrcodes/wechat-friend.png'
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
      title: '独立开发者 · 自媒体 · 企业顾问',
      company: '富春江畔',
      location: '杭州',
      period: '2025 - 至今',
      description: '专注于独立产品开发和自媒体内容创作，也承担多个公司的企业顾问，专攻增长和精细化运营方向。但更多的时候是在富春江边写诗看景色。',
      technologies: ['独立开发', '自媒体创作', '企业顾问', '增长运营', '精细化运营'],
      icon: '🚀',
      highlight: true, // 标记为高亮
      current: true // 当前职位
    },
    {
      id: 2,
      type: 'work',
      title: '业务负责人',
      company: 'E 轮在线教育公司',
      location: '北京',
      period: '2022 - 2025',
      description: '主导增长策略制定和 GMV 达成，管理 15 人团队，负责裂变、用户运营、私域及 MOT 业务，建立完善的增长体系和运营流程。',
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
      title: '曲折前行',
      company: '锤子科技→中科院→科技创业公司',
      location: '北京',
      period: '2016 - 2020',
      description: '刚毕业的履历太难讲，跳槽了 4 次，当过前台，搞过科研，终于靠一家创业公司成为了正经的运营，但不幸的是两年以后公司又倒闭了。',
      technologies: ['用户运营', '渠道推广', '转化优化', '数据分析'],
      icon: '🎯'
    },
  ];

  // 现在在做什么 - 作品集数据
  const portfolioData = [
    {
      id: 1,
      title: '敞开酒馆 · 运营合伙人',
      subtitle: '一个办了几百场活动的精酿酒馆',
      description: '酒馆位于杭州市拱墅区乐堤港一层，主打精酿啤酒，每周都会举办 3-4 场活动，围绕泛娱乐、自媒体、电商、AI 创业相关。',
      category: 'venue',
      technologies: ['精酿啤酒', '自由文化', '线下活动', '期待你来'],
      logoUrl: '/images/logos/changkailogo.jpg',
      imageUrl: null,
      githubUrl: null,
      liveUrl: null,
      featured: false,
      stats: {
        stars: 0,
        forks: 0,
        views: 0
      }
    },
    {
      id: 2,
      title: '酥饼小屋 · 独立开发',
      subtitle: 'iOS APP',
      description: '一款主打疗愈的 iOS APP，功能包括但不限于记录美好时刻、宇宙叩问、SUB 音乐。',
      category: 'mobile-app',
      technologies: ['iOS', '疗愈', 'vibecoding'],
      logoUrl: '/images/logos/subbinghouse.png',
      imageUrl: null,
      githubUrl: null,
      liveUrl: null,
      featured: false,
      stats: {
        stars: 0,
        forks: 0,
        views: 0
      }
    },
    {
      id: 3,
      title: '青松职场 · 创始人',
      subtitle: '一款 web 端 AI 求职产品',
      description: '利用人工智能技术帮助求职者优化简历内容，提供个性化的面试训练，提升求职成功率。通过智能分析和建议，让求职变得更加高效。',
      category: 'ai-product',
      technologies: ['AI', '简历优化', '面试训练', '求职服务'],
      logoUrl: '/images/logos/qingsong-resume.png',
      imageUrl: null,
      githubUrl: null,
      liveUrl: null,
      featured: false,
      stats: {
        stars: 0,
        forks: 0,
        views: 0
      }
    },
    {
      id: 4,
      title: '溪流 · 运营合伙人',
      subtitle: 'iOS APP',
      description: '结合脑波音频技术和白噪音，帮助用户提升专注力，改善睡眠质量，创造更好的工作学习环境。专为提升效率和放松休息而设计。',
      category: 'mobile-app',
      technologies: ['iOS', '脑波音频', '白噪音', '专注力'],
      logoUrl: '/images/logos/xiliu.png',
      imageUrl: null,
      githubUrl: null,
      liveUrl: null,
      featured: false,
      stats: {
        stars: 0,
        forks: 0,
        views: 0
      }
    },
    {
      id: 5,
      title: '郭瀚森 · 自媒体博主',
      subtitle: '全网 20w+ 粉丝',
      description: '专注于互联网增长和个人品牌建设内容创作，持续输出高质量内容。通过深度思考和实战经验分享，已积累大量忠实粉丝。',
      category: 'media',
      technologies: ['内容创作', '社媒运营', '个人品牌', '增长策略'],
      logoUrl: '/images/logos/guohanson.png',
      imageUrl: null,
      githubUrl: null,
      liveUrl: null,
      featured: false,
      stats: {
        stars: 200000,
        forks: 0,
        views: 0
      }
    },
    {
      id: 6,
      title: '《蒙在鼓里》 · 作者',
      subtitle: '公众号日更中，已持续 600+天',
      description: '专注于分享个人成长、创业思考和互联网洞察，为读者提供有价值的思考和启发。通过坚持日更，记录和分享创业路上的点滴感悟。',
      category: 'media',
      technologies: ['日更写作', '个人成长', '创业思考', '内容运营'],
      logoUrl: '/images/logos/mengzaiguli.png',
      imageUrl: null,
      githubUrl: null,
      liveUrl: null,
      featured: false,
      stats: {
        stars: 600,
        forks: 0,
        views: 0
      }
    }
  ];

  // 版权信息
  const footerInfo = {
    copyright: "© 2025 郭瀚森",
    beianInfo: "" // 暂无备案信息
  };

  return (
    <PortfolioApp
      personalInfo={personalInfo}
      socialLinks={socialLinks}
      timelineData={timelineData}
      portfolioData={portfolioData}
      footerInfo={footerInfo}
    />
  );
}

export default AppPortfolio;
