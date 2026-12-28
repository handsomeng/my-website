import { PortfolioApp } from './portfolio';
import thoughtsIndex from './generated/thoughts.json';

/**
 * AppPortfolio - 个人网页应用
 * 极简、干净的个人作品集网站
 */
function AppPortfolio() {
  // 个人信息配置
  const personalInfo = {
    name: "郭瀚森",
    tagline: "专注互联网 / 电商 / AI / 增长",
    taglineTags: ["电商 AI 增长顾问", "腾讯云官方合作 AI 讲师", "20w 粉博主", "敞开酒馆合伙人"],
    avatarSrc: "/images/avatar-2026.jpg",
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

  // 工作经历
  const timelineData = [
    {
      title: '内容电商 AI 增长顾问',
      company: '独立顾问',
      location: '杭州',
      period: '2025 - 至今',
      description: '为消费品品牌和电商公司做内容电商增长与 AI 提效咨询；开发老家伙电商增长引擎和开源工具箱 LJHskill；面向企业、政府与行业活动完成 20+ 场 AI 分享与培训。',
      highlights: ['老家伙增长引擎', 'LJHskill 工具箱', '20+ 场分享与培训']
    },
    {
      title: '业务负责人',
      company: 'E 轮在线教育公司',
      location: '北京',
      period: '2022 - 2025',
      description: '主导增长策略和 GMV 达成，单年操盘 1 亿 GMV 业务，管理 15 人团队，负责裂变、用户运营、私域及 MOT 业务，搭起完整的增长体系和运营流程。',
      highlights: ['单年 1 亿 GMV', '15 人团队']
    },
    {
      title: '增长负责人',
      company: '独角兽在线教育公司',
      location: '北京',
      period: '2020 - 2021',
      description: '负责用户增长业务，通过增长策略和精细化运营，实现用户规模的快速增长和商业化目标。'
    },
    {
      title: '曲折前行',
      company: '锤子科技 → 中科院 → 科技创业公司',
      location: '北京',
      period: '2016 - 2020',
      description: '刚毕业的履历太难讲，跳槽了 4 次，当过前台，搞过科研，终于靠一家创业公司成为了正经的运营，但不幸的是两年以后公司又倒闭了。'
    },
  ];

  // 现在在做什么
  const portfolioData = [
    {
      title: '老家伙电商增长引擎',
      subtitle: '创始人 · 内容电商 AI 工作台',
      description: '贴一条抖音爆款，一分钟看懂它为什么卖得好，再照着它的打法给你的产品出拍摄表。拆爆款、竞品调研、卖点体检、写脚本、千川和直播间复盘，在一个工作台里做完。',
      mark: '老',
      features: ['拆爆款', '竞品调研', '卖点体检', '写脚本', '千川复盘', '直播间复盘'],
      url: 'https://chaijie.handsomeng.com',
      urlLabel: '去试试，新用户送 10 积分'
    },
    {
      title: 'LJHskill 电商增长工具箱',
      subtitle: '开发者 · 免费开源',
      description: '30 个内容电商增长工具，覆盖选品、定位、卖点、达人、千川和直播复盘。装进 Claude Code 等 AI 工具，说一句你卡在哪，它自动挑合适的工具。',
      mark: 'LJH',
      features: ['选品', '定位', '卖点', '达人', '千川', '直播复盘'],
      url: 'https://github.com/handsomeng/LJHskill',
      urlLabel: '在 GitHub 查看'
    },
    {
      title: '郭瀚森 · 自媒体博主',
      subtitle: '全网 20w+ 粉丝',
      description: '在抖音、视频号、小红书和公众号分享内容电商与 AI 提效的方法，用 AI 拆爆款、做口播、剪辑和发布，自己的账号就是方法的试验田。',
      logo: '/images/logos/guohanson.png'
    },
    {
      title: '敞开酒馆 · 运营合伙人',
      subtitle: '一个办了几百场活动的精酿酒馆',
      description: '酒馆位于杭州市拱墅区乐堤港一层，主打精酿啤酒，每周都会举办 3-4 场活动，围绕泛娱乐、自媒体、电商、AI 创业相关。',
      logo: '/images/logos/changkailogo.jpg'
    },
    {
      title: '《蒙在鼓里》 · 作者',
      subtitle: '公众号日更中，已持续 900+ 天',
      description: '分享个人成长、创业思考和互联网洞察。坚持日更，记录创业路上的点滴感悟。',
      logo: '/images/logos/mengzaiguli.png'
    }
  ];

  // 企业 / 活动 AI 分享
  const speakingData = [
    {
      title: '腾讯云社区 AI 公开课 · 西安站',
      subtitle: '腾讯云官方活动 · 受邀主讲',
      description: '主讲「2026 年 AI 变现的 8 种方式」，用自己和学员的真实案例，讲零基础怎么用 AI 做出能卖的产品。',
      figure: '1000',
      figureLabel: '人场'
    },
    {
      title: 'AI 内容电商线下课 · 主讲',
      subtitle: '两天线下课 · 消费品老板与电商团队',
      description: '主讲内容电商方法论、用 AI 拆爆款，以及 AI 视频生成的选型与成本。学员是消费品公司的一把手和电商部门负责人，带着自家的品去，回去就能用。'
    },
    {
      title: '高端母婴护理集团 · AI 提效分享',
      subtitle: '面向集团老板与管理层',
      description: '讲 AI 在企业里能做的六件事，以及门店运营、获客、履约这几条链路怎么落地 AI，帮管理层找到先做哪一件。'
    },
    {
      title: '杭州 · 百人电商公司 AI 赋能培训',
      subtitle: '电商品牌方内部培训',
      description: '为杭州一家百人规模的电商公司做内部 AI 培训，围绕选品、文案、客服、运营这些真实场景，拆出 AI 落地的方法和 SOP。',
      figure: '100+',
      figureLabel: '人团队'
    },
    {
      title: '西湖 · OpenClaw 城市活动主讲',
      subtitle: '城市级 AI 活动特邀主讲',
      description: '在杭州西湖 OpenClaw 城市活动现场，面向开发者、创业者与企业代表，分享 OpenClaw 与 VibeCoding 的用法和落地案例。',
      figure: '150+',
      figureLabel: '现场观众'
    },
    {
      title: '浙江省工会 · AI 落地分享',
      subtitle: '面向浙江省 AI 爱好者',
      description: '分享 AI 在个人效率、内容创作和业务场景里的实际用法，结合真实案例讲从选工具到落地执行。',
      figure: '100+',
      figureLabel: '参与者'
    },
    {
      title: '北京 · 水裹汤泉 AI 闭门分享',
      subtitle: '两场 OpenClaw 主题闭门会',
      description: '受邀在北京高端汤泉品牌「水裹」做两场闭门分享，面向高净值用户与创业者，讲 AI 工具在个人效率和商业场景里的应用。',
      figure: '2',
      figureLabel: '场'
    },
    {
      title: '敞开酒馆 · AI 编程分享系列',
      subtitle: '杭州乐堤港 · 系列线下分享',
      description: '持续做 AI 编程主题分享，覆盖独立开发、VibeCoding 工作流、AI 工具组合使用，攒下了一个稳定的本地 AI 创作者社群。',
      figure: '10+',
      figureLabel: '场'
    },
    {
      title: '杭州某创业公司 · 产品 / AI 顾问',
      subtitle: '长期驻场 · 业务增长与提效',
      description: '深入业务团队，提供产品决策支持和 AI 工具落地方案，帮助公司在业务增长和内部提效两头持续拿到结果。'
    }
  ];

  // 活动现场大图（第一张放大）
  const eventPhotos = [
    { src: '/images/events/web/event-tencent-909.webp', small: '/images/events/web/event-tencent-800.webp', width: 909, height: 606, alt: '郭瀚森在腾讯云社区 AI 公开课西安站演讲' },
    { src: '/images/events/web/event-2-1400.webp', small: '/images/events/web/event-2-800.webp', width: 1276, height: 958, alt: '郭瀚森在 AI 分享活动现场演讲' },
    { src: '/images/events/web/event-3-1400.webp', small: '/images/events/web/event-3-800.webp', width: 1400, height: 1050, alt: '郭瀚森在企业 AI 培训现场讲解' },
    { src: '/images/events/web/event-6-1400.webp', small: '/images/events/web/event-6-800.webp', width: 1400, height: 1050, alt: '郭瀚森在线下 AI 分享会现场' }
  ];

  // 认可：评价原话（拿到本人同意后再加）和公开头衔
  const quotes = [];
  const credentials = [
    { title: '腾讯云官方合作 AI 讲师', detail: '' },
    { title: '集团 AI-Hackathon 冠军', detail: '0 编程基础用 AI 做出 2 个上架 App，这个网站也是 AI 写的。' },
    { title: 'OpenClaw 城市活动特邀主讲', detail: '杭州西湖站，现场 150+ 开发者、创业者和企业代表。' },
    { title: '全网 20w+ 粉丝', detail: '抖音单条 600w+ 播放，单月播放量破 2000w。' }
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
      speakingSubtitle="给电商公司、品牌集团、政府和行业活动讲 AI 怎么落地。"
      eventPhotos={eventPhotos}
      portfolioData={portfolioData}
      thoughts={thoughtsIndex.slice(0, 6)}
      thoughtsTotal={thoughtsIndex.length}
      quotes={quotes}
      credentials={credentials}
      footerInfo={footerInfo}
    />
  );
}

export default AppPortfolio;
