import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ExternalLink, Eye, Star, GitFork } from 'lucide-react';
import { Card, Button, useIsMobile } from '../../design-system';

/**
 * PortfolioGallery - 作品集网格组件
 * 展示项目作品，支持筛选和悬停预览
 */
export const PortfolioGallery = ({
  portfolioData = [],
  title = "现在在做什么",
  subtitle = "正在专注的项目",
  className = ""
}) => {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [expandedId, setExpandedId] = useState(null);
  const isMobile = useIsMobile();

  const toggleExpanded = (id) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  // 默认作品数据
  const defaultPortfolioData = [
    {
      id: 1,
      title: '企业级设计系统',
      description: '基于 Figma 的完整设计系统，包含组件库、设计规范和代码实现。',
      category: 'design-system',
      technologies: ['React', 'Figma', 'Storybook', 'TypeScript'],
      imageUrl: null, // 使用占位符
      githubUrl: 'https://github.com/example/design-system',
      liveUrl: 'https://design-system.example.com',
      featured: false,
      stats: {
        stars: 245,
        forks: 32,
        views: 1240
      }
    },
    {
      id: 2,
      title: 'AI 驱动的数据可视化平台',
      description: '智能数据分析平台，支持多种图表类型和实时数据更新。',
      category: 'web-app',
      technologies: ['Vue.js', 'D3.js', 'Python', 'FastAPI'],
      imageUrl: null,
      githubUrl: 'https://github.com/example/data-viz',
      liveUrl: 'https://dataviz.example.com',
      featured: false,
      stats: {
        stars: 189,
        forks: 28,
        views: 892
      }
    },
    {
      id: 3,
      title: '移动端金融应用',
      description: '安全的移动支付应用，支持多币种交易和智能理财建议。',
      category: 'mobile-app',
      technologies: ['React Native', 'Node.js', 'PostgreSQL', 'Redux'],
      imageUrl: null,
      githubUrl: 'https://github.com/example/fintech-app',
      liveUrl: null,
      featured: false,
      stats: {
        stars: 156,
        forks: 19,
        views: 654
      }
    },
    {
      id: 4,
      title: 'Web3 去中心化应用',
      description: 'NFT 交易平台，集成智能合约和区块链技术。',
      category: 'web3',
      technologies: ['Next.js', 'Solidity', 'Web3.js', 'IPFS'],
      imageUrl: null,
      githubUrl: 'https://github.com/example/nft-platform',
      liveUrl: 'https://nft.example.com',
      featured: false,
      stats: {
        stars: 201,
        forks: 45,
        views: 1100
      }
    }
  ];

  const dataToShow = portfolioData.length > 0 ? portfolioData : defaultPortfolioData;

  // 直接使用所有数据
  const filteredData = dataToShow;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
        ease: "easeOut"
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { 
        duration: 0.5,
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    },
    exit: { 
      opacity: 0, 
      scale: 0.8,
      transition: { duration: 0.2 }
    }
  };

  return (
    <motion.section 
      className={`py-12 md:py-16 px-6 ${className}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="max-w-7xl mx-auto">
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
            {title}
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
            {subtitle}
          </p>
        </motion.div>


        {/* 作品网格 - 精简设计 */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6"
          layout
        >
          <AnimatePresence mode="wait">
            {filteredData.map((project, index) => {
              const isExpanded = expandedId === project.id;
              return (
              <motion.div
                key={project.id}
                className="portfolio-card"
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                layout
              >
                <motion.div
                  className="bg-[#242424] border border-[#433E38] rounded-lg p-3 md:p-5 hover:bg-[#2a2a2a] transition-all duration-200 h-full md:min-h-[200px] flex flex-col"
                  whileHover={{ y: -3, scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  {/* 项目头部 */}
                  <div className="flex items-start gap-3 md:gap-4 mb-2 md:mb-4 pt-0 md:pt-1">
                    {/* 项目图标/Logo */}
                    <motion.div
                      className="relative w-10 h-10 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-white/8 border border-white/15 flex items-center justify-center flex-shrink-0 overflow-hidden shadow-md hover:shadow-lg transition-all duration-300"
                      whileHover={{
                        scale: 1.02,
                        transition: { duration: 0.2 }
                      }}
                    >
                      {project.logoUrl ? (
                        <img
                          src={project.logoUrl}
                          alt={`${project.title} logo`}
                          className="w-8 h-8 md:w-12 md:h-12 object-cover rounded-lg md:rounded-xl"
                          style={{
                            imageRendering: 'crisp-edges'
                          }}
                          onError={(e) => {
                            // 如果 logo 加载失败，显示默认图标
                            e.target.style.display = 'none';
                            e.target.nextSibling.style.display = 'block';
                          }}
                        />
                      ) : null}
                      <span
                        className="text-lg md:text-2xl"
                        style={{
                          display: project.logoUrl ? 'none' : 'block'
                        }}
                      >
                        {project.category === 'ai-product' ? '🤖' : 
                         project.category === 'mobile-app' ? '📱' : 
                         project.category === 'media' ? '📢' : '💼'}
                      </span>
                    </motion.div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1 md:mb-2">
                        <div className="flex-1 min-w-0">
                          <h3
                            className="mt-0 md:mt-1 text-base md:text-[1.125rem]"
                            style={{
                              fontFamily: 'Inter, sans-serif',
                              fontWeight: 300,
                              lineHeight: 1.29,
                              letterSpacing: '-0.01em',
                              color: '#E9EBDF'
                            }}
                          >
                            {project.title}
                          </h3>

                          {/* 小标题 */}
                          {project.subtitle && (
                            <p
                              className="mt-1 md:mt-2"
                              style={{
                                fontFamily: 'Inter, sans-serif',
                                fontWeight: 400,
                                fontSize: '12px',
                                lineHeight: 1.3,
                                letterSpacing: '0.01em',
                                color: '#8B867F'
                              }}
                            >
                              {project.subtitle}
                            </p>
                          )}
                        </div>
                        
                        {/* 特色标签 + 移动端展开箭头 */}
                        <div className="flex items-center gap-2 flex-shrink-0">
                          {project.featured && (
                            <span className="bg-[#0E352C] text-[#E9EBDF] px-2 py-0.5 rounded text-xs border border-[#433E38] flex items-center gap-1">
                              <Star size={10} fill="currentColor" />
                              <span>精选</span>
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => toggleExpanded(project.id)}
                            aria-label={isExpanded ? '收起详情' : '展开详情'}
                            aria-expanded={isExpanded}
                            className="md:hidden w-7 h-7 flex items-center justify-center rounded-full border border-[#433E38] text-[#CBCCC4] hover:text-[#E9EBDF] hover:border-[#5a544c] transition-colors"
                          >
                            <motion.span
                              animate={{ rotate: isExpanded ? 180 : 0 }}
                              transition={{ duration: 0.25, ease: 'easeOut' }}
                              className="flex"
                            >
                              <ChevronDown size={16} />
                            </motion.span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 项目描述 + 技术标签 - 桌面常显，移动端手风琴 */}
                  <div className="hidden md:flex flex-col flex-1">
                    <p
                      className="text-[#CBCCC4] mb-4 flex-1"
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 400,
                        fontSize: '13.34px',
                        lineHeight: 1.4
                      }}
                    >
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1 mt-auto">
                      {project.technologies.slice(0, 4).map((tech, techIndex) => (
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
                      {project.technologies.length > 4 && (
                        <span
                          className="px-2 py-0.5 text-xs text-[#8B867F] rounded"
                          style={{
                            fontFamily: 'Inter, sans-serif',
                            fontWeight: 400,
                            fontSize: '11px'
                          }}
                        >
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* 移动端手风琴内容 */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        key="accordion-body"
                        className="md:hidden overflow-hidden"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                      >
                        <div className="pt-2">
                          <p
                            className="text-[#CBCCC4] mb-3"
                            style={{
                              fontFamily: 'Inter, sans-serif',
                              fontWeight: 400,
                              fontSize: '13.34px',
                              lineHeight: 1.5
                            }}
                          >
                            {project.description}
                          </p>
                          <div className="flex flex-wrap gap-1">
                            {project.technologies.slice(0, 4).map((tech) => (
                              <span
                                key={tech}
                                className="px-2 py-0.5 text-xs bg-[#0E352C] text-[#E9EBDF] rounded border border-[#433E38]"
                                style={{
                                  fontFamily: 'Inter, sans-serif',
                                  fontWeight: 400,
                                  fontSize: '11px'
                                }}
                              >
                                {tech}
                              </span>
                            ))}
                            {project.technologies.length > 4 && (
                              <span
                                className="px-2 py-0.5 text-xs text-[#8B867F]"
                                style={{
                                  fontFamily: 'Inter, sans-serif',
                                  fontWeight: 400,
                                  fontSize: '11px'
                                }}
                              >
                                +{project.technologies.length - 4}
                              </span>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </motion.section>
  );
};

export default PortfolioGallery;
