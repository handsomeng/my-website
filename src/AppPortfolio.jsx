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
    tagline: "专注互联网 / 电商 / AI / 增长",
    taglineTags: ["电商 AI 增长顾问", "20w 粉博主", "敞开酒馆合伙人"],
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
      title: '独立开发者 · AI 应用培训讲师 · 企业顾问',
      company: '富春江畔',
      location: '杭州',
      period: '2025 - 至今',
      description: '专注于独立产品开发与自媒体内容创作；为多家公司担任企业顾问，专攻增长与精细化运营；面向政府活动、企业团队、电商品牌提供 AI 应用培训，已完成 20+ 场线下培训与分享。更多时候是在富春江边写诗看景色。',
      technologies: ['独立开发', 'AI 培训', '企业顾问', '增长运营', '自媒体'],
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
      title: '幸福计划 · 创始人',
      subtitle: '一款致力于帮助全球人类提升幸福感的训练产品。',
      description: '围绕阅读、练习、记录与复盘，帮助用户建立持续提升幸福感的日常训练系统。',
      category: 'ai-product',
      technologies: ['幸福训练', 'iOS', '产品设计', '全球用户'],
      logoUrl: '/images/logos/xingfu-jihua.png',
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
      title: '内容电商开源 LJHskill · 开发者',
      subtitle: '一款帮助企业进行全链路 AI 提效的 skill。',
      description: '面向内容电商团队，覆盖选品、内容、达人、投放与经营分析等环节，帮助企业建立全链路 AI 提效工作流。',
      category: 'ai-product',
      technologies: ['内容电商', 'AI 提效', '开源 Skill', '企业工作流'],
      logoUrl: null,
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
      title: 'AI 普及布道者 · 培训讲师',
      subtitle: 'VibeCoding · WorkBuddy 讲师。',
      description: '作为 VibeCoding 与 WorkBuddy 讲师，持续分享 AI 工具和工作流，希望用 AI 赋能个体和企业，降低使用门槛并提升真实工作效率。',
      category: 'speaking',
      technologies: ['VibeCoding', 'WorkBuddy', 'AI 培训', '企业提效'],
      logoUrl: null,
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
      subtitle: '公众号日更中，已持续 900+天',
      description: '专注于分享个人成长、创业思考和互联网洞察，为读者提供有价值的思考和启发。通过坚持日更，记录和分享创业路上的点滴感悟。',
      category: 'media',
      technologies: ['日更写作', '个人成长', '创业思考', '内容运营'],
      logoUrl: '/images/logos/mengzaiguli.png',
      imageUrl: null,
      githubUrl: null,
      liveUrl: null,
      featured: false,
      stats: {
        stars: 900,
        forks: 0,
        views: 0
      }
    }
  ];

  // 企业 / 活动 AI 分享 —— 独立的分享与培训模块，置于「在做的项目」之前
  const speakingData = [
    {
      id: 201,
      title: '西湖 · OpenClaw 城市活动主讲',
      subtitle: '面向 150+ 现场观众的城市级 AI 活动',
      description: '作为特邀主讲人，在杭州西湖 OpenClaw 城市活动现场，面向 150+ 名开发者、创业者与企业代表，系统分享 OpenClaw 与 VibeCoding 的使用技巧与落地案例。',
      category: 'speaking',
      technologies: ['OpenClaw', 'VibeCoding', '城市级活动', '150+ 观众'],
      featured: false,
      stats: { stars: 150, forks: 0, views: 0 }
    },
    {
      id: 202,
      title: '北京 · 水裹汤泉 AI 闭门分享',
      subtitle: '京城高端汤泉空间 · 两场 OpenClaw 主题闭门会',
      description: '受邀在北京高端汤泉品牌「水裹」完成两场 OpenClaw 主题闭门分享，面向高净值用户与创业者群体讲解 AI 工具在个人效率与商业场景中的应用。',
      category: 'speaking',
      technologies: ['OpenClaw', '闭门分享', '高端社群', '2 场系列'],
      featured: false,
      stats: { stars: 2, forks: 0, views: 0 }
    },
    {
      id: 203,
      title: '杭州 · 百人电商公司 AI 赋能培训',
      subtitle: '为一家百人规模电商品牌方提供 AI 使用培训',
      description: '为杭州一家百人规模电商公司提供内部 AI 使用培训，围绕电商业务场景拆解 AI 工具在选品、文案、客服、运营等环节的落地方法与 SOP。',
      category: 'training',
      technologies: ['B 端培训', '电商行业', 'AI 工具落地', '百人团队'],
      featured: false,
      stats: { stars: 100, forks: 0, views: 0 }
    },
    {
      id: 204,
      title: '浙江省工会 AI 落地分享',
      subtitle: '面向 100+ 浙江省 AI 爱好者的主题分享',
      description: '面向 100+ 名浙江省内 AI 爱好者，系统分享 AI 工具在个人效率、内容创作与业务场景中的实际应用，并结合真实案例讲解从工具选择到落地执行的方法。',
      category: 'training',
      technologies: ['浙江省工会', 'AI 落地', '主题分享', '100+ 参与者'],
      featured: false,
      stats: { stars: 100, forks: 0, views: 0 }
    },
    {
      id: 205,
      title: '敞开酒馆 · AI 编程分享系列',
      subtitle: '10+ 场 AI 编程主题线下分享',
      description: '在杭州乐堤港「敞开酒馆」持续输出 10+ 场 AI 编程主题分享，覆盖独立开发、VibeCoding 工作流、AI 工具组合使用等方向，形成稳定的本地 AI 创作者社群。',
      category: 'speaking',
      technologies: ['AI 编程', '系列分享', '10+ 场次', '社群运营'],
      logoUrl: '/images/logos/changkailogo.jpg',
      featured: false,
      stats: { stars: 10, forks: 0, views: 0 }
    },
    {
      id: 206,
      title: '杭州某创业公司 · 产品 / AI 顾问',
      subtitle: '长期驻场赋能 · 业务增长与提效',
      description: '担任杭州某创业公司产品与 AI 顾问，深入业务团队提供产品决策支持与 AI 工具落地方案，帮助公司在业务增长与内部提效两端持续取得阶段性成果。',
      category: 'consulting',
      technologies: ['产品顾问', 'AI 顾问', '业务增长', '组织提效'],
      featured: false,
      stats: { stars: 0, forks: 0, views: 0 }
    }
  ];

  // 活动现场照片（平铺在 speaking 卡片下方）
  const eventPhotos = [
    '/images/events/event-1.jpg',
    '/images/events/event-2.jpg',
    '/images/events/event-3.jpg',
    '/images/events/event-4.jpg',
    '/images/events/event-5.jpg',
    '/images/events/event-6.jpg',
    '/images/events/event-7.jpg',
    '/images/events/event-8.jpg',
    '/images/events/event-9.jpg'
  ];

  // 版权信息
  const footerInfo = {
    copyright: "© 2026 郭瀚森",
    beianInfo: "京ICP备2025130132号-1"
  };

  return (
    <PortfolioApp
      personalInfo={personalInfo}
      socialLinks={socialLinks}
      timelineData={timelineData}
      speakingData={speakingData}
      speakingTitle="企业 / 活动 AI 分享"
      speakingSubtitle="面向政府、企业与行业活动的演讲、培训与顾问经历"
      eventPhotos={eventPhotos}
      portfolioData={portfolioData}
      footerInfo={footerInfo}
    />
  );
}

export default AppPortfolio;
