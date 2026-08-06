import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useIsMobile, useIsDesktop } from '../../design-system';

/**
 * BioHeader - 个人信息标题组件
 * 展示姓名和一句话简介，使用设计系统的字体层次
 */
export const BioHeader = ({
  displayName = "张三",
  englishName = "",
  tagline = "全栈开发者 & 设计爱好者",
  taglineTags = null,
  subtitle = "",
  avatarSrc = null,
  className = ""
}) => {
  const isMobile = useIsMobile();
  const isDesktop = useIsDesktop();
  
  // 彩蛋相关状态
  const [clickCount, setClickCount] = useState(0);
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  
  // 处理名字点击
  const handleNameClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    
    if (newCount >= 10) {
      setShowEasterEgg(true);
      setClickCount(0); // 重置计数器
      
      // 3秒后自动关闭彩蛋
      setTimeout(() => {
        setShowEasterEgg(false);
      }, 3000);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2,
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

  return (
    <motion.section 
      className={`flex items-center justify-center px-6 pt-32 md:pt-64 pb-12 md:pb-16 ${className}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16">
          {/* 头像 - 竖版矩形 */}
          {avatarSrc && (
            <motion.div
              className="flex-shrink-0"
              variants={itemVariants}
            >
              <div className="relative">
                <img
                  src={avatarSrc}
                  alt={`${displayName}的头像`}
                  className={`
                    w-44 h-56 sm:w-52 sm:h-64 md:w-72 md:h-96 lg:w-80 lg:h-[480px]
                    rounded-2xl object-cover
                    border-2 md:border-4 border-[#433E38]
                    shadow-2xl shadow-black/40
                    transition-transform duration-300
                    hover:scale-[1.02]
                  `}
                />
                {/* 头像光环效果 - 适配矩形 */}
                <motion.div
                  className="absolute inset-0 rounded-2xl border-2 border-[#E9EBDF] opacity-20"
                  animate={{ 
                    scale: [1, 1.02, 1],
                    opacity: [0.2, 0.1, 0.2]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                {/* 背景装饰 */}
                <motion.div
                  className="absolute -inset-4 bg-gradient-to-br from-[#0E352C]/10 to-transparent rounded-3xl -z-10"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1, delay: 0.3 }}
                />
              </div>
            </motion.div>
          )}

          {/* 文字内容 - 右侧 */}
          <motion.div 
            className="flex-1 max-w-2xl text-center lg:text-left"
            variants={itemVariants}
          >
            {/* 主标题 - 使用设计系统的 heading1 样式 */}
            <motion.div 
              className="display-name mb-6 cursor-pointer select-none flex flex-col lg:flex-row lg:items-baseline lg:gap-4"
              variants={itemVariants}
              onClick={handleNameClick}
              whileHover={{ 
                scale: 1.02,
                transition: { duration: 0.2 }
              }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.h1 
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 300,
                  fontSize: isMobile ? '3rem' : isDesktop ? '4.5rem' : '3.8rem',
                  lineHeight: 1.1,
                  letterSpacing: '-0.02em',
                  color: '#E9EBDF'
                }}
                whileHover={{ 
                  color: '#CBCCC4',
                  transition: { duration: 0.2 }
                }}
              >
                {displayName}
              </motion.h1>
              {englishName && (
                <motion.span
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 400,
                    fontSize: isMobile ? '1.2rem' : isDesktop ? '1.8rem' : '1.5rem',
                    lineHeight: 1.2,
                    letterSpacing: '0.01em',
                    color: '#8B867F'
                  }}
                  whileHover={{ 
                    color: '#CBCCC4',
                    transition: { duration: 0.2 }
                  }}
                >
                  {englishName}
                </motion.span>
              )}
            </motion.div>

            {/* 副标题 - 主身份一行，次要身份 flex-wrap 成标签行 */}
            <motion.p
              className="tagline mb-2"
              variants={itemVariants}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 300,
                fontSize: isMobile ? '1.25rem' : '1.6rem',
                lineHeight: 1.25,
                letterSpacing: '-0.01em',
                color: '#CBCCC4'
              }}
            >
              {tagline}
            </motion.p>

            {taglineTags && taglineTags.length > 0 && (
              <motion.div
                className="tagline-tags mb-2 flex flex-wrap justify-center lg:justify-start items-center gap-x-2 gap-y-1.5 md:gap-x-0 md:gap-y-0"
                variants={itemVariants}
              >
                {taglineTags.map((tag, idx) => (
                  <React.Fragment key={tag}>
                    <span
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full border border-[#433E38] md:px-0 md:py-0 md:rounded-none md:border-0"
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 300,
                        fontSize: isMobile ? '0.85rem' : '1.1rem',
                        lineHeight: 1.4,
                        letterSpacing: '-0.005em',
                        color: '#8B867F',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {tag}
                    </span>
                    {idx < taglineTags.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="hidden md:inline mx-3"
                        style={{
                          color: '#433E38',
                          userSelect: 'none',
                          fontSize: '1rem'
                        }}
                      >
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </motion.div>
            )}

            {/* 理念介绍 - 使用与标语相同的字体样式 */}
            <motion.p
              className="vision mb-4"
              variants={itemVariants}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 300,
                fontSize: isMobile ? '1.05rem' : '1.6rem',
                lineHeight: 1.4,
                letterSpacing: '-0.01em',
                color: '#A8A99F',
                textWrap: 'balance'
              }}
            >
              想用文字和产品，帮助人类找到幸福感
            </motion.p>

            {/* 小字介绍 - 使用与标语相同的字体样式 */}
            {subtitle && (
              <motion.p 
                className="subtitle mb-8"
                variants={itemVariants}
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 300,
                  fontSize: isMobile ? '1.25rem' : '1.6rem',
                  lineHeight: 1.25,
                  letterSpacing: '-0.01em',
                  color: '#8B867F'
                }}
              >
                {subtitle}
              </motion.p>
            )}

            {/* 装饰性分割线 */}
            <motion.div
              className="flex justify-center lg:justify-start"
              variants={itemVariants}
            >
              <div className="flex items-center gap-4">
                <motion.div 
                  className="w-16 h-px bg-gradient-to-r from-transparent via-[#433E38] to-[#0E352C]"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 1.2, delay: 0.6 }}
                />
                <motion.div
                  className="w-3 h-3 rounded-full bg-[#0E352C]"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ 
                    type: "spring",
                    stiffness: 400,
                    damping: 10,
                    delay: 1
                  }}
                />
                <motion.div 
                  className="w-24 h-px bg-gradient-to-r from-[#0E352C] via-[#433E38] to-transparent"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 1.5, delay: 0.8 }}
                />
              </div>
            </motion.div>

            {/* 附加信息 */}
            <motion.div
              className="mt-12 text-center lg:text-left"
              variants={itemVariants}
            >
              <p
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                  fontSize: '14px',
                  lineHeight: 1.4,
                  letterSpacing: '0.01em',
                  color: '#8B867F',
                  textTransform: 'uppercase'
                }}
              >
                杭州 / 北京
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* 彩蛋弹窗 */}
      <AnimatePresence>
        {showEasterEgg && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setShowEasterEgg(false)}
          >
            <motion.div
              className="bg-[#242424] border border-[#433E38] rounded-2xl shadow-2xl p-8 mx-6 max-w-sm"
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              transition={{ 
                type: "spring",
                stiffness: 300,
                damping: 20,
                duration: 0.5
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* 彩蛋图标 */}
              <motion.div 
                className="text-center mb-4"
                initial={{ rotate: -10 }}
                animate={{ 
                  rotate: [0, -5, 5, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 0.6,
                  ease: "easeInOut"
                }}
              >
                <span className="text-4xl">🎭</span>
              </motion.div>
              
              {/* 彩蛋文字 */}
              <motion.p
                className="text-center"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: 1.4,
                  letterSpacing: '0.01em',
                  color: '#E9EBDF'
                }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
              >
                被你抓到了，王蒙也是我
              </motion.p>
              
              {/* 关闭提示 */}
              <motion.p
                className="text-center mt-4"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                  fontSize: '12px',
                  lineHeight: 1.3,
                  letterSpacing: '0.01em',
                  color: '#8B867F'
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.4 }}
              >
                点击任意地方关闭
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};

export default BioHeader;
