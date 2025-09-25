import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Eye, Star, GitFork } from 'lucide-react';
import { Card, Button, useIsMobile } from '../../design-system';

/**
 * PortfolioGallery - 作品集网格组件
 * 展示项目作品，支持筛选和悬停预览
 */
export const PortfolioGallery = ({ 
  portfolioData = [],
  className = ""
}) => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [hoveredCard, setHoveredCard] = useState(null);
  const isMobile = useIsMobile();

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
      featured: true,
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
      featured: true,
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

  // 筛选选项
  const filterOptions = [
    { key: 'all', label: '全部项目' },
    { key: 'ai-product', label: 'AI 产品' },
    { key: 'mobile-app', label: '移动应用' },
    { key: 'media', label: '自媒体' }
  ];

  // 筛选数据
  const filteredData = activeFilter === 'all' 
    ? dataToShow 
    : dataToShow.filter(item => item.category === activeFilter);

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
            现在在做什么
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
            正在专注的项目
          </p>
        </motion.div>

        {/* 筛选按钮 */}
        <motion.div 
          className="flex flex-wrap justify-center gap-3 mb-12"
          variants={itemVariants}
        >
          {filterOptions.map(option => (
            <Button
              key={option.key}
              variant={activeFilter === option.key ? 'accent' : 'ghost'}
              size="sm"
              onClick={() => setActiveFilter(option.key)}
              className="transition-all duration-200"
            >
              {option.label}
            </Button>
          ))}
        </motion.div>

        {/* 作品网格 - 精简设计 */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          layout
        >
          <AnimatePresence mode="wait">
            {filteredData.map((project, index) => (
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
                  className="bg-[#242424] border border-[#433E38] rounded-lg p-5 hover:bg-[#2a2a2a] transition-all duration-200"
                  whileHover={{ y: -3, scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  {/* 项目头部 */}
                  <div className="flex items-start gap-4 mb-4">
                    {/* 项目图标/Logo */}
                    <motion.div 
                      className="relative w-16 h-16 rounded-2xl bg-white/8 border border-white/15 flex items-center justify-center flex-shrink-0 overflow-hidden shadow-md hover:shadow-lg transition-all duration-300"
                      whileHover={{ 
                        scale: 1.02,
                        transition: { duration: 0.2 }
                      }}
                    >
                      {project.logoUrl ? (
                        <img 
                          src={project.logoUrl}
                          alt={`${project.title} logo`}
                          className="w-12 h-12 object-cover rounded-xl"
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
                        className="text-2xl"
                        style={{ 
                          display: project.logoUrl ? 'none' : 'block'
                        }}
                      >
                        {project.category === 'ai-product' ? '🤖' : 
                         project.category === 'mobile-app' ? '📱' : 
                         project.category === 'media' ? '📢' : '💼'}
                      </span>
                    </motion.div>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h3 
                            style={{
                              fontFamily: 'Inter, sans-serif',
                              fontWeight: 300,
                              fontSize: '1.125rem',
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
                              className="mt-2"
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
                        
                        {/* 特色标签 */}
                        {project.featured && (
                          <span className="bg-[#0E352C] text-[#E9EBDF] px-2 py-0.5 rounded text-xs border border-[#433E38] flex items-center gap-1 flex-shrink-0">
                            <Star size={10} fill="currentColor" />
                            <span>精选</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* 项目描述 */}
                  <p 
                    className="text-[#CBCCC4] mb-4 line-clamp-2"
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 400,
                      fontSize: '13.34px',
                      lineHeight: 1.4
                    }}
                  >
                    {project.description}
                  </p>

                  {/* 技术标签 */}
                  <div className="flex flex-wrap gap-1">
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
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </motion.section>
  );
};

export default PortfolioGallery;
