import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Video, Sparkles, Heart } from 'lucide-react';
import { useIsMobile } from '../../design-system';

/**
 * ExpertiseSection - 我的擅长
 * 展示4个核心擅长领域，使用卡片网格布局
 */
export const ExpertiseSection = ({ 
  className = ""
}) => {
  const isMobile = useIsMobile();
  const [hoveredCard, setHoveredCard] = useState(null);

  // 4个核心擅长领域
  const expertiseData = [
    {
      id: 'growth',
      icon: <TrendingUp size={32} />,
      title: '增长运营',
      description: '在 E 轮在线教育公司操盘单年 1 亿 GMV 业务，擅长操盘「裂变营销」「私域运营」「产品运营」「精细化用户运营」「销售转化」项目',
      color: '#0E352C', // 绿色主题
      highlights: ['1亿GMV', '裂变营销', '私域运营', '销售转化']
    },
    {
      id: 'ip',
      icon: <Video size={32} />,
      title: 'IP 操盘',
      description: '作为 20w 粉丝博主，做出过多个抖音 600w+ 爆款，单月播放量破 2000w ，视频号单月播放量破 500w',
      color: '#8B867F', // 棕色主题
      highlights: ['20w粉丝', '600w+爆款', '2000w播放']
    },
    {
      id: 'ai',
      icon: <Sparkles size={32} />,
      title: 'AI 落地',
      description: '0 编程基础搭建出 2 个 app 上架，包括此个人主页也是 vibecoding 实现；曾获集团 AI-Hackathon 冠军，对于 AI 落地有深刻见解',
      color: '#0E352C', // 绿色主题
      highlights: ['2个App上架', 'Hackathon冠军', '0编程基础']
    },
    {
      id: 'consulting',
      icon: <Heart size={32} />,
      title: '个人职业/心理咨询',
      description: '持心理咨询证/职业生涯规划师证，累计完成 500+ 咨询case，擅长解决职业规划、个人迷茫类问题',
      color: '#8B867F', // 棕色主题
      highlights: ['500+咨询', '双证持有', '职业规划']
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.15,
        ease: "easeOut"
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <motion.section 
      className={`py-20 px-6 ${className}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* 标题区域 */}
        <motion.div 
          className="text-center mb-16"
          variants={itemVariants}
        >
          <h2 
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 300,
              fontSize: isMobile ? '2rem' : '2.5rem',
              lineHeight: 1.12,
              letterSpacing: '-0.01em',
              color: '#E9EBDF',
              marginBottom: '1rem'
            }}
          >
            我的擅长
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
            四个核心能力领域，助力你的成长
          </p>
        </motion.div>

        {/* 卡片网格 */}
        <motion.div 
          className={`grid gap-6 ${
            isMobile 
              ? 'grid-cols-1' 
              : 'grid-cols-2'
          }`}
          variants={itemVariants}
        >
          {expertiseData.map((item, index) => (
            <motion.div
              key={item.id}
              variants={cardVariants}
              custom={index}
              onHoverStart={() => setHoveredCard(item.id)}
              onHoverEnd={() => setHoveredCard(null)}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div 
                className="bg-[#242424] border border-[#433E38] rounded-xl p-8 h-full hover:border-[#CBCCC4] transition-all duration-300 relative overflow-hidden"
                style={{
                  minHeight: isMobile ? '280px' : '320px'
                }}
              >
                {/* 背景渐变效果 */}
                <div 
                  className="absolute top-0 right-0 w-32 h-32 opacity-5 blur-3xl transition-opacity duration-300"
                  style={{
                    background: item.color,
                    opacity: hoveredCard === item.id ? 0.1 : 0.05
                  }}
                />

                {/* 内容 */}
                <div className="relative z-10">
                  {/* 图标 */}
                  <div 
                    className="mb-4 inline-block p-3 rounded-lg"
                    style={{
                      background: `${item.color}20`,
                      color: item.color
                    }}
                  >
                    {item.icon}
                  </div>

                  {/* 标题 */}
                  <h3 
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 500,
                      fontSize: '1.5rem',
                      lineHeight: 1.29,
                      letterSpacing: '-0.01em',
                      color: '#E9EBDF',
                      marginBottom: '1rem'
                    }}
                  >
                    {item.title}
                  </h3>

                  {/* 描述 */}
                  <p 
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 400,
                      fontSize: '15px',
                      lineHeight: 1.7,
                      color: '#CBCCC4',
                      marginBottom: '1.5rem'
                    }}
                  >
                    {item.description}
                  </p>

                  {/* 关键标签 */}
                  <div className="flex flex-wrap gap-2">
                    {item.highlights.map((highlight, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-full text-xs transition-all duration-300"
                        style={{
                          background: hoveredCard === item.id ? `${item.color}30` : `${item.color}20`,
                          color: hoveredCard === item.id ? '#E9EBDF' : '#CBCCC4',
                          fontFamily: 'Inter, sans-serif',
                          fontWeight: 500,
                          border: `1px solid ${item.color}40`
                        }}
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* 底部装饰线 */}
        <motion.div 
          className="mt-12 flex justify-center"
          variants={itemVariants}
        >
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#433E38] to-transparent"></div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default ExpertiseSection;

