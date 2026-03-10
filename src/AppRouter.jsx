import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, User, ArrowLeft, ExternalLink } from 'lucide-react';
import { Button } from './design-system';
import App from './App.jsx'; // 设计系统展示
import AppPortfolio from './AppPortfolio.jsx'; // 个人网页

/**
 * AppRouter - 应用路由组件
 * 提供设计系统展示和个人网页之间的导航
 */
function AppRouter() {
  const [currentView, setCurrentView] = useState('design-system'); // 'design-system' | 'portfolio'

  const pageVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { 
      opacity: 1, 
      x: 0,
      transition: { 
        duration: 0.6,
        ease: "easeOut"
      }
    },
    exit: { 
      opacity: 0, 
      x: -20,
      transition: { 
        duration: 0.4,
        ease: "easeIn"
      }
    }
  };

  const views = {
    'design-system': {
      title: '设计系统展示',
      description: '基于 Figma 设计稿的完整设计系统',
      component: <App />,
      icon: <Palette size={18} />
    },
    'portfolio': {
      title: '个人作品集',
      description: '极简风格的个人网页',
      component: <AppPortfolio />,
      icon: <User size={18} />
    }
  };

  const currentViewData = views[currentView];

  return (
    <div className="min-h-screen bg-[#151515]">
      {/* 顶部导航 */}
      <motion.nav 
        className="fixed top-0 left-0 right-0 z-50 bg-[#151515]/95 backdrop-blur-sm border-b border-[#433E38]"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* 当前页面标题 */}
            <div className="flex items-center gap-3">
              <motion.div
                className="p-2 bg-[#0E352C] rounded-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {currentViewData.icon}
              </motion.div>
              <div>
                <h1 
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 300,
                    fontSize: '1.25rem',
                    lineHeight: 1.29,
                    letterSpacing: '-0.01em',
                    color: '#E9EBDF'
                  }}
                >
                  {currentViewData.title}
                </h1>
                <p 
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 400,
                    fontSize: '11px',
                    lineHeight: 1.3,
                    letterSpacing: '0.01em',
                    textTransform: 'uppercase',
                    color: '#8B867F'
                  }}
                >
                  {currentViewData.description}
                </p>
              </div>
            </div>

            {/* 导航按钮 */}
            <div className="flex items-center gap-3">
              {Object.entries(views).map(([key, view]) => (
                <Button
                  key={key}
                  variant={currentView === key ? 'accent' : 'ghost'}
                  size="sm"
                  icon={view.icon}
                  onClick={() => setCurrentView(key)}
                  className="transition-all duration-200"
                >
                  <span className="hidden md:inline">
                    {view.title}
                  </span>
                </Button>
              ))}

              {/* 外部链接按钮 */}
              <div className="h-6 w-px bg-[#433E38]" />
              
              <Button
                variant="ghost"
                size="sm"
                icon={<ExternalLink size={16} />}
                onClick={() => window.open('https://github.com', '_blank')}
                className="hidden md:flex"
              >
                GitHub
              </Button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* 主内容区域 */}
      <div className="pt-20"> {/* 为固定导航留出空间 */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {currentViewData.component}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 页面指示器 */}
      <motion.div 
        className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-40"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        <div className="flex items-center gap-2 bg-[#242424]/80 backdrop-blur-sm border border-[#433E38] rounded-full px-4 py-2">
          {Object.keys(views).map((key, index) => (
            <React.Fragment key={key}>
              <motion.button
                onClick={() => setCurrentView(key)}
                className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                  currentView === key ? 'bg-[#E9EBDF]' : 'bg-[#8B867F]'
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                aria-label={`切换到${views[key].title}`}
              />
              {index < Object.keys(views).length - 1 && (
                <div className="w-4 h-px bg-[#433E38]" />
              )}
            </React.Fragment>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default AppRouter;
