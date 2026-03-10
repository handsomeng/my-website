import React from 'react';
import { motion } from 'framer-motion';
import { useIsMobile } from '../../design-system';

/**
 * AvatarHero - 头像区域组件
 * 极简设计，头像居中展示，配合优雅的背景渐变
 */
export const AvatarHero = ({ 
  avatarSrc, 
  avatarAlt = "头像",
  className = ""
}) => {
  const isMobile = useIsMobile();

  return (
    <motion.section 
      className={`relative min-h-screen flex items-center justify-center ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
    >
      {/* 背景渐变 */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#151515] via-[#242424] to-[#0E352C] opacity-60" />
      
      {/* 背景纹理 */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23E9EBDF' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      />
      
      {/* 主要内容 */}
      <div className="relative z-10 text-center">
        <motion.div
          className="avatar-container mb-8"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ 
            duration: 0.8, 
            delay: 0.3,
            type: "spring",
            stiffness: 100,
            damping: 10
          }}
        >
          <div className="avatar-img relative">
            {avatarSrc ? (
              <img
                src={avatarSrc}
                alt={avatarAlt}
                className={`
                  w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48
                  rounded-full object-cover
                  border-4 border-[#433E38]
                  shadow-2xl shadow-black/50
                  transition-transform duration-300
                  hover:scale-105
                `}
              />
            ) : (
              // 占位头像
              <div className={`
                w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48
                rounded-full
                bg-gradient-to-br from-[#433E38] to-[#8B867F]
                border-4 border-[#433E38]
                shadow-2xl shadow-black/50
                flex items-center justify-center
                transition-transform duration-300
                hover:scale-105
              `}>
                <span className="text-4xl md:text-5xl lg:text-6xl text-[#E9EBDF] opacity-60">
                  👤
                </span>
              </div>
            )}
            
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

      </div>
    </motion.section>
  );
};

export default AvatarHero;
