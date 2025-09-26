import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * StarsEffect - 随机星星光点效果组件
 * 在屏幕上随机位置生成小星星，带有闪烁动画
 */
export const StarsEffect = ({ 
  maxStars = 25, // 最大星星数量
  className = ""
}) => {
  const [stars, setStars] = useState([]);

  // 生成随机星星属性
  const generateStar = () => {
    // 使用文档高度而不是视窗高度
    const documentHeight = Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight,
      3000 // 最小高度，确保有足够空间
    );
    
    return {
      id: Math.random().toString(36).substr(2, 9),
      x: Math.random() * window.innerWidth,
      y: Math.random() * documentHeight,
      size: 1 + Math.random() * 3, // 1-4px
      brightness: 0.3 + Math.random() * 0.7, // 0.3-1.0
      blinkDuration: 2 + Math.random() * 4, // 2-6秒闪烁周期
      lifetime: 8 + Math.random() * 12 // 8-20秒生命周期
    };
  };

  // 管理星星的生成和消失
  useEffect(() => {
    const addStar = () => {
      if (stars.length < maxStars) {
        const newStar = generateStar();
        setStars(prev => [...prev, newStar]);

        // 设置星星消失时间
        setTimeout(() => {
          setStars(prev => prev.filter(star => star.id !== newStar.id));
        }, newStar.lifetime * 1000);
      }
    };

    // 初始生成一些星星
    const initialStars = Math.floor(maxStars * 0.8); // 初始80%的星星
    for (let i = 0; i < initialStars; i++) {
      setTimeout(() => addStar(), i * 300); // 每300ms生成一颗
    }

    // 定期添加新星星
    const interval = setInterval(() => {
      if (Math.random() > 0.5) { // 50%概率生成新星星
        addStar();
      }
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  // 处理窗口大小变化
  useEffect(() => {
    const handleResize = () => {
      const documentHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight,
        3000
      );
      
      setStars(prev => prev.map(star => ({
        ...star,
        x: Math.min(star.x, window.innerWidth - 10),
        y: Math.min(star.y, documentHeight - 10)
      })));
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className={`absolute inset-0 pointer-events-none z-10 ${className}`}>
      <AnimatePresence>
        {stars.map((star) => (
          <motion.div
            key={star.id}
            className="absolute rounded-full"
            style={{
              left: star.x,
              top: star.y,
              width: star.size,
              height: star.size,
              background: `radial-gradient(circle, rgba(255, 255, 255, ${star.brightness}), transparent)`,
              boxShadow: `0 0 ${star.size * 2}px rgba(255, 255, 255, ${star.brightness * 0.5})`,
            }}
            initial={{ 
              opacity: 0,
              scale: 0
            }}
            animate={{ 
              opacity: [0, star.brightness, star.brightness * 0.7, star.brightness, 0],
              scale: [0, 1, 1.2, 1, 0]
            }}
            exit={{ 
              opacity: 0,
              scale: 0
            }}
            transition={{
              duration: star.blinkDuration,
              repeat: Infinity,
              ease: "easeInOut",
              repeatType: "loop"
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default StarsEffect;
