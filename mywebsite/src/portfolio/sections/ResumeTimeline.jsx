import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Building2, GraduationCap } from 'lucide-react';
import { Card } from '../../design-system';

/**
 * ResumeTimeline - 个人经历时间线组件
 * 展示工作经历、教育背景等，极简的时间线设计
 */
export const ResumeTimeline = ({ 
  timelineData = [],
  className = ""
}) => {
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
      className={`py-16 md:py-24 px-6 ${className}`}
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
      </div>
    </motion.section>
  );
};

export default ResumeTimeline;
