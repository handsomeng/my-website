import React from 'react';
import { motion } from 'framer-motion';
import { useIsMobile, useIsDesktop } from '../../design-system';

/**
 * BioHeader - 个人信息标题组件
 * 展示姓名和一句话简介，使用设计系统的字体层次
 */
export const BioHeader = ({ 
  displayName = "张三", 
  tagline = "全栈开发者 & 设计爱好者",
  avatarSrc = null,
  className = ""
}) => {
  const isMobile = useIsMobile();
  const isDesktop = useIsDesktop();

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
      className={`pt-20 md:pt-32 lg:pt-40 pb-16 md:pb-24 lg:pb-32 px-6 ${className}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* 头像 */}
        {avatarSrc && (
          <motion.div
            className="mb-8"
            variants={itemVariants}
          >
            <div className="inline-block relative">
              <img
                src={avatarSrc}
                alt={`${displayName}的头像`}
                className={`
                  w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40
                  rounded-full object-cover
                  border-4 border-[#433E38]
                  shadow-2xl shadow-black/30
                  transition-transform duration-300
                  hover:scale-105
                `}
              />
              {/* 头像光环效果 */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-[#E9EBDF] opacity-20"
                animate={{ 
                  scale: [1, 1.1, 1],
                  opacity: [0.2, 0.1, 0.2]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </div>
          </motion.div>
        )}

        {/* 主标题 - 使用设计系统的 heading1 样式 */}
        <motion.h1 
          className="display-name"
          variants={itemVariants}
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 300,
            fontSize: isMobile ? '2.5rem' : isDesktop ? '3.5rem' : '3rem',
            lineHeight: 1.13,
            letterSpacing: '-0.02em',
            color: '#E9EBDF',
            marginBottom: isMobile ? '1rem' : '1.5rem'
          }}
        >
          {displayName}
        </motion.h1>

        {/* 副标题 - 使用设计系统的 heading3 样式 */}
        <motion.p 
          className="tagline"
          variants={itemVariants}
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 300,
            fontSize: isMobile ? '1.125rem' : '1.4rem',
            lineHeight: 1.29,
            letterSpacing: '-0.01em',
            color: '#CBCCC4',
            maxWidth: '600px',
            margin: '0 auto'
          }}
        >
          {tagline}
        </motion.p>

        {/* 装饰性分割线 */}
        <motion.div
          className="mt-8 md:mt-12 flex justify-center"
          variants={itemVariants}
        >
          <div className="flex items-center gap-4">
            <motion.div 
              className="w-12 h-px bg-gradient-to-r from-transparent via-[#433E38] to-transparent"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            />
            <motion.div
              className="w-2 h-2 rounded-full bg-[#0E352C]"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ 
                type: "spring",
                stiffness: 400,
                damping: 10,
                delay: 0.8
              }}
            />
            <motion.div 
              className="w-12 h-px bg-gradient-to-r from-transparent via-[#433E38] to-transparent"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default BioHeader;
