import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * MeteorEffect - 全局流星效果组件
 * 每隔10秒钟生成一颗流星，从随机位置斜着滑下来
 */
export const MeteorEffect = ({ 
  interval = 10000, // 间隔时间(毫秒)
  meteorDuration = 2, // 流星持续时间(秒)
  className = ""
}) => {
  const [meteors, setMeteors] = useState([]);
  const [meteorId, setMeteorId] = useState(0);

  // 生成随机位置和属性
  const generateMeteorProps = () => {
    // 从屏幕更宽的范围开始，包括左侧外部
    const startX = -200 + Math.random() * (window.innerWidth + 400);
    const startY = -100 + Math.random() * 50; // 从屏幕上方随机高度开始
    
    // 计算更自然的轨迹 - 45度左右的角度
    const distance = 300 + Math.random() * 400;
    const angle = (Math.PI / 4) + (Math.random() - 0.5) * (Math.PI / 8); // 22.5° 到 67.5°
    const endX = startX + distance * Math.cos(angle);
    const endY = startY + distance * Math.sin(angle);
    
    const size = 1.5 + Math.random() * 2.5; // 更小更精致的流星
    const opacity = 0.4 + Math.random() * 0.6; // 透明度
    
    return {
      id: meteorId,
      startX,
      startY,
      endX,
      endY,
      size,
      opacity,
      // 流星尾巴长度根据大小调整
      tailLength: 60 + size * 20 + Math.random() * 30,
      // 添加速度变化
      speed: 0.8 + Math.random() * 0.7
    };
  };

  // 定时生成流星
  useEffect(() => {
    const timer = setInterval(() => {
      const newMeteor = generateMeteorProps();
      setMeteors(prev => [...prev, newMeteor]);
      setMeteorId(prev => prev + 1);

      // 在动画结束后清理流星
      setTimeout(() => {
        setMeteors(prev => prev.filter(meteor => meteor.id !== newMeteor.id));
      }, meteorDuration * 1000 + 500);
    }, interval);

    return () => clearInterval(timer);
  }, [interval, meteorDuration, meteorId]);

  // 流星动画变体
  const meteorVariants = {
    initial: (meteor) => ({
      x: meteor.startX,
      y: meteor.startY,
      opacity: 0,
    }),
    animate: (meteor) => ({
      x: meteor.endX,
      y: meteor.endY,
      opacity: [0, meteor.opacity, meteor.opacity, 0],
      transition: {
        duration: meteorDuration * meteor.speed,
        ease: "easeOut",
        opacity: {
          times: [0, 0.15, 0.75, 1],
          ease: "easeInOut"
        }
      }
    }),
    exit: {
      opacity: 0,
      transition: { duration: 0.3 }
    }
  };

  return (
    <div className={`fixed inset-0 pointer-events-none z-50 ${className}`}>
      <AnimatePresence>
        {meteors.map((meteor) => (
          <motion.div
            key={meteor.id}
            custom={meteor}
            variants={meteorVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute"
            style={{
              width: `${meteor.tailLength}px`,
              height: `${meteor.size}px`,
            }}
          >
            {/* 流星主体 */}
            <motion.div
              className="absolute top-0 right-0 rounded-full"
              style={{
                width: `${meteor.size}px`,
                height: `${meteor.size}px`,
                background: 'radial-gradient(circle, #ffffff, #e9ebdf)',
                boxShadow: `0 0 ${meteor.size * 2}px rgba(255, 255, 255, 0.8), 0 0 ${meteor.size * 4}px rgba(233, 235, 223, 0.4)`,
              }}
            />
            
            {/* 流星尾巴 */}
            <motion.div
              className="absolute top-0 left-0 h-full"
              style={{
                background: `linear-gradient(90deg, 
                  transparent 0%, 
                  rgba(233, 235, 223, 0.05) 20%, 
                  rgba(233, 235, 223, 0.2) 60%, 
                  rgba(255, 255, 255, 0.6) 100%
                )`,
                borderRadius: `${meteor.size / 2}px`,
                transform: `rotate(${Math.atan2(meteor.endY - meteor.startY, meteor.endX - meteor.startX) * 180 / Math.PI}deg)`,
                transformOrigin: 'right center',
              }}
            />
            
            {/* 额外的光晕效果 */}
            <motion.div
              className="absolute top-0 right-0 rounded-full"
              style={{
                width: `${meteor.size * 3}px`,
                height: `${meteor.size * 3}px`,
                background: 'radial-gradient(circle, rgba(255, 255, 255, 0.2), transparent 70%)',
                transform: `translate(-${meteor.size}px, -${meteor.size}px)`,
              }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 0.2, 0.5],
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default MeteorEffect;
