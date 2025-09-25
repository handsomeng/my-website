import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Building2, GraduationCap, ChevronDown, ChevronUp } from 'lucide-react';
import { Card } from '../../design-system';

/**
 * ResumeTimeline - 个人经历时间线组件
 * 展示工作经历、教育背景等，极简的时间线设计
 */
export const ResumeTimeline = ({ 
  timelineData = [],
  className = ""
}) => {
  const [isDetailedStoryExpanded, setIsDetailedStoryExpanded] = useState(false);

  // 详细个人故事
  const detailedStory = `我出生自非常普通的河北家庭，厌恶应试教育，大学学的化工，实习期也没干互联网，反而干的是「中医」，然后就步入了社会，因为当时对互联网有一定向往，主要是对罗永浩的理想主义和锤子手机的浓厚兴趣，选择去了锤子科技，但你可能不敢信，我一个一米八的男生，是去做的前台。

九个月的时间，我疯狂自学产品和运营相关的事情，了解了互联网的基本结构，在锤子科技认识了三四百个同事，在我想要内部转岗的时候，锤子倒了……

于是我顶着一个【化工三本生 + 9 个月前台】的 title 开始找工作，日子真是难，后来没办法，降薪跳槽去了一家互联网金融公司做「产品助理」，但还没开始干三个月，我的父母就因为我持续「低收入」而非常焦虑，我压力也很大，后来我决定听劝，还是试一试本专业的事情，于是我又跳槽了。

我开始试着投一些化工方面的简历，结果还真就一个不小心，我直接进了中科院，父母非常开心，但我摇摆不定，我开始每天滴试管，做实验，搞设备设计，六个月以后我确实干的很好，导师也很喜欢，跟我说"要不你去英国读个硕士吧，然后回来我这里读博"，我报了雅思，但准备签合同的时候，我觉得：不行！我不想一辈子做化学！我要去互联网！………………于是我又跳槽了。

然后我就进入了互联网行业，这时候我已经毕业第四年了，也迎来了我第四家公司，我遇到了对我非常看重的领导，开始疯狂卷，每天我都 12 点下班，我看不懂各种内容，开会也听不懂，我就拿个本记笔记，两个月我入门了，我继续卷，因为缺人手，行业又在上升期，我就一个人接所有业务方的需求。那年结束的时候，我拿了全部门唯二的 S，涨薪 70%，年终奖拿了一大笔钱，我也买了房。

到了第二年我开始带团队，正式步入我的上升期。后来因为政策原因，我又跳槽了两次，薪资又翻了几番，目前在一家 D 轮濒临 IPO 的公司带个小团队做几个亿的业务，日子趋于稳定，我也买了喜欢的特斯拉。再后来虽然又遇到了政策问题，不过我被挖到了一家规模更大的公司，从带 1 个人，到持续做创新项目，到带 15 人团队。

总的来说，我毕业 9 年，跳槽了 7 次，跟刚毕业相比，薪资涨了 10 倍有余，我并不是什么 P9 P10 大佬，也不是什么年薪几百万的高管，就是一个实打实的「草根逆袭成功案例😂」，致力于当一个好 leader，致力于终身学习，作为一个普通人，创造一点点价值。

目前我已经肉身来了杭州，我认为时代接下来会发生很大的变迁，我的互联网增长经验+团队管理经验+自媒体经验+AI 实战能力，会带我去到更远的地方，也欢迎你与我建联，我们一起去看看更大的世界。`;

  // 默认时间线数据
  const defaultTimelineData = [
    {
      id: 1,
      type: 'work',
      title: '高级前端工程师',
      company: '字节跳动',
      location: '北京',
      period: '2022.03 - 至今',
      description: '负责企业级应用的前端架构设计与开发，主导设计系统建设，优化用户体验。',
      technologies: ['React', 'TypeScript', 'Node.js', 'Figma'],
      icon: <Building2 size={20} />
    },
    {
      id: 2,
      type: 'work',
      title: '前端开发工程师',
      company: '腾讯',
      location: '深圳',
      period: '2020.06 - 2022.02',
      description: '参与微信小程序开发工具建设，负责核心功能模块的开发与维护。',
      technologies: ['Vue.js', 'JavaScript', 'Webpack', 'Element UI'],
      icon: <Building2 size={20} />
    },
    {
      id: 3,
      type: 'education',
      title: '计算机科学与技术',
      company: '清华大学',
      location: '北京',
      period: '2016.09 - 2020.06',
      description: '专业课程包括数据结构、算法设计、软件工程等，获得学士学位。',
      technologies: ['Java', 'Python', 'C++', 'MySQL'],
      icon: <GraduationCap size={20} />
    }
  ];

  const dataToShow = timelineData.length > 0 ? timelineData : defaultTimelineData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2,
        ease: "easeOut"
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { 
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.section 
      className={`pt-40 md:pt-44 pb-12 md:pb-16 px-6 ${className}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="max-w-4xl mx-auto">
        {/* 标题 */}
        <motion.div 
          className="text-center mb-12 md:mb-16"
          variants={itemVariants}
        >
          <h2 
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 300,
              fontSize: '2rem',
              lineHeight: 1.12,
              letterSpacing: '-0.01em',
              color: '#E9EBDF',
              marginBottom: '0.5rem'
            }}
          >
            个人经历
          </h2>
          <p 
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 400,
              fontSize: '13.34px',
              lineHeight: 1.05,
              color: '#8B867F'
            }}
          >
            我的职业发展轨迹
          </p>
        </motion.div>

        {/* 时间线列表 */}
        <motion.ul className="timeline relative space-y-6">
          {/* 时间线主线 */}
          <div className="absolute left-3 top-0 bottom-0 w-px bg-gradient-to-b from-[#433E38] via-[#433E38] to-transparent" />
          
          {dataToShow.map((item, index) => (
            <motion.li 
              key={item.id}
              className="timeline-item relative pl-10"
              variants={itemVariants}
            >
              {/* 时间线节点 */}
              <motion.div 
                className={`absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center ${
                  item.highlight 
                    ? 'bg-[#0E352C] border-2 border-[#E9EBDF] shadow-lg shadow-[#0E352C]/50' 
                    : 'bg-[#0E352C] border-2 border-[#242424]'
                }`}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ 
                  type: "spring",
                  stiffness: 400,
                  damping: 10,
                  delay: index * 0.05
                }}
              >
                <span className="text-[#E9EBDF] text-xs">
                  {item.icon}
                </span>
                
                {/* 当前职位的脉动效果 */}
                {item.current && (
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-[#0E352C] opacity-60"
                    animate={{ 
                      scale: [1, 1.3, 1],
                      opacity: [0.6, 0.2, 0.6]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                )}
              </motion.div>

              {/* 精简的内容卡片 */}
              <motion.div 
                className={`rounded-lg p-4 transition-all duration-200 ${
                  item.highlight 
                    ? 'bg-gradient-to-br from-[#0E352C]/20 to-[#242424] border-2 border-[#0E352C] hover:bg-gradient-to-br hover:from-[#0E352C]/30 hover:to-[#2a2a2a] shadow-lg shadow-[#0E352C]/20' 
                    : 'bg-[#242424] border border-[#433E38] hover:bg-[#2a2a2a]'
                }`}
                whileHover={{ x: 4, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                {/* 紧凑的头部信息 */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                  <div className="flex-1">
                    <h3 
                      className="mb-1"
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 300,
                        fontSize: '1.125rem',
                        lineHeight: 1.29,
                        letterSpacing: '-0.01em',
                        color: '#E9EBDF'
                      }}
                    >
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-3 text-[#CBCCC4]">
                      <span style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 400,
                        fontSize: '13.34px',
                        lineHeight: 1.05
                      }}>
                        {item.company}
                      </span>
                      <span className="text-[#8B867F]">·</span>
                      <span style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 400,
                        fontSize: '13.34px',
                        lineHeight: 1.05,
                        color: '#8B867F'
                      }}>
                        {item.location}
                      </span>
                    </div>
                  </div>
                  
                  <div className="mt-2 sm:mt-0 sm:ml-4 flex flex-col sm:flex-row gap-2 sm:items-center">
                    {/* 当前职位标签 */}
                    {item.current && (
                      <motion.span 
                        className="inline-flex items-center gap-1 text-[#E9EBDF] bg-[#0E352C] px-2 py-1 rounded text-xs border border-[#0E352C]"
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontWeight: 500,
                          letterSpacing: '0.01em'
                        }}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 + 0.2 }}
                      >
                        <motion.div
                          className="w-1.5 h-1.5 rounded-full bg-[#E9EBDF]"
                          animate={{ 
                            opacity: [1, 0.3, 1],
                            scale: [1, 0.8, 1]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        />
                        当前
                      </motion.span>
                    )}
                    
                    {/* 时间标签 */}
                    <span 
                      className={`inline-block px-2 py-1 rounded text-xs ${
                        item.highlight 
                          ? 'text-[#E9EBDF] bg-[#151515]/80 border border-[#433E38]' 
                          : 'text-[#8B867F] bg-[#151515]'
                      }`}
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 400,
                        letterSpacing: '0.01em'
                      }}
                    >
                      {item.period}
                    </span>
                  </div>
                </div>

                {/* 精简的描述 */}
                <p 
                  className="text-[#CBCCC4] mb-3 line-clamp-2"
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 400,
                    fontSize: '13.34px',
                    lineHeight: 1.4
                  }}
                >
                  {item.description}
                </p>

                {/* 精简的技术标签 */}
                {item.technologies && item.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {item.technologies.slice(0, 4).map((tech, techIndex) => (
                      <motion.span
                        key={tech}
                        className="px-2 py-0.5 text-xs bg-[#0E352C] text-[#E9EBDF] rounded border border-[#433E38]"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: (index * 0.05) + (techIndex * 0.02) }}
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontWeight: 400,
                          fontSize: '11px'
                        }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                    {item.technologies.length > 4 && (
                      <span 
                        className="px-2 py-0.5 text-xs text-[#8B867F] rounded"
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontWeight: 400,
                          fontSize: '11px'
                        }}
                      >
                        +{item.technologies.length - 4}
                      </span>
                    )}
                  </div>
                )}
              </motion.div>
            </motion.li>
          ))}
        </motion.ul>

        {/* 查看详细版按钮 */}
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <motion.button
            onClick={() => setIsDetailedStoryExpanded(!isDetailedStoryExpanded)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#433E38] bg-[#242424] hover:bg-[#2a2a2a] transition-colors group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 400,
                fontSize: '14px',
                lineHeight: 1.4,
                letterSpacing: '0.01em',
                color: '#E9EBDF'
              }}
            >
              {isDetailedStoryExpanded ? '收起详细版' : '查看详细版'}
            </span>
            {isDetailedStoryExpanded ? (
              <ChevronUp size={16} className="text-[#8B867F] group-hover:text-[#E9EBDF] transition-colors" />
            ) : (
              <ChevronDown size={16} className="text-[#8B867F] group-hover:text-[#E9EBDF] transition-colors" />
            )}
          </motion.button>
        </motion.div>

        {/* 详细个人故事展开内容 */}
        <AnimatePresence>
          {isDetailedStoryExpanded && (
            <motion.div
              className="mt-8"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              <motion.div
                className="bg-[#242424] border border-[#433E38] rounded-2xl p-8 mx-auto max-w-4xl"
                initial={{ y: 20 }}
                animate={{ y: 0 }}
                exit={{ y: 20 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                {/* 标题 */}
                <motion.h3
                  className="text-center mb-6"
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 300,
                    fontSize: '1.5rem',
                    lineHeight: 1.2,
                    letterSpacing: '-0.01em',
                    color: '#E9EBDF'
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  我的故事
                </motion.h3>

                {/* 故事内容 */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  {detailedStory.split('\n\n').map((paragraph, index) => (
                    <motion.p
                      key={index}
                      className="mb-6 last:mb-0"
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 400,
                        fontSize: '15px',
                        lineHeight: 1.6,
                        letterSpacing: '0.01em',
                        color: '#CBCCC4'
                      }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </motion.div>

                {/* 装饰性分割线 */}
                <motion.div
                  className="flex justify-center mt-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  <div className="flex items-center gap-4">
                    <motion.div 
                      className="w-8 h-px bg-gradient-to-r from-transparent via-[#433E38] to-[#0E352C]"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 1, delay: 1 }}
                    />
                    <motion.div
                      className="w-2 h-2 rounded-full bg-[#0E352C]"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ 
                        type: "spring",
                        stiffness: 400,
                        damping: 10,
                        delay: 1.2
                      }}
                    />
                    <motion.div 
                      className="w-8 h-px bg-gradient-to-r from-[#0E352C] via-[#433E38] to-transparent"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 1, delay: 1.1 }}
                    />
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
};

export default ResumeTimeline;
