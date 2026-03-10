import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, Button } from '../design-system';
import { Sparkles, Zap, Star, Heart, Rocket } from 'lucide-react';

export const AnimationShowcase = () => {
  const [selectedCard, setSelectedCard] = useState(null);
  const [isVisible, setIsVisible] = useState(true);

  const animationCards = [
    {
      id: 1,
      title: '滑入动画',
      description: '从下方滑入的优雅动画效果',
      icon: <Sparkles size={24} />,
      color: '#0E352C'
    },
    {
      id: 2,
      title: '缩放动画',
      description: '悬停时的缩放和阴影效果',
      icon: <Zap size={24} />,
      color: '#433E38'
    },
    {
      id: 3,
      title: '旋转动画',
      description: '加载状态的旋转动画',
      icon: <Star size={24} />,
      color: '#8B867F'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.8
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    }
  };

  const hoverVariants = {
    hover: {
      scale: 1.05,
      y: -5,
      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-6 mb-16">
      <motion.h2 
        className="text-3xl font-light mb-8 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
      >
        ✨ Framer Motion 动画展示
      </motion.h2>

      {/* 动画控制按钮 */}
      <div className="flex justify-center gap-4 mb-8">
        <Button 
          variant="accent" 
          onClick={() => setIsVisible(!isVisible)}
          icon={<Rocket size={16} />}
        >
          {isVisible ? '隐藏动画' : '显示动画'}
        </Button>
        <Button 
          variant="secondary" 
          onClick={() => setSelectedCard(null)}
          disabled={!selectedCard}
        >
          重置选择
        </Button>
      </div>

      {/* 动画卡片网格 */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            {animationCards.map((card, index) => (
              <motion.div
                key={card.id}
                variants={cardVariants}
                whileHover="hover"
                onClick={() => setSelectedCard(card.id)}
                className="cursor-pointer"
              >
                <Card 
                  hover 
                  interactive
                  className={`transition-all duration-300 ${
                    selectedCard === card.id ? 'ring-2 ring-[#E9EBDF]' : ''
                  }`}
                >
                  <div className="text-center p-2">
                    <motion.div 
                      className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4"
                      style={{ backgroundColor: card.color }}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <span className="text-[#E9EBDF]">
                        {card.icon}
                      </span>
                    </motion.div>
                    
                    <h3 className="text-lg font-light text-[#E9EBDF] mb-2">
                      {card.title}
                    </h3>
                    
                    <p className="text-sm text-[#CBCCC4] mb-4">
                      {card.description}
                    </p>

                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: selectedCard === card.id ? 1 : 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    >
                      {selectedCard === card.id && (
                        <div className="inline-flex items-center gap-1 text-[#0E352C] bg-[#E9EBDF] px-3 py-1 rounded-full text-xs font-medium">
                          <Heart size={12} />
                          已选择
                        </div>
                      )}
                    </motion.div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 交互式动画演示 */}
      <Card title="交互式动画演示" subtitle="体验不同的动画效果">
        <div className="space-y-6">
          {/* 加载动画 */}
          <div className="flex items-center gap-4">
            <motion.div
              className="w-8 h-8 border-4 border-[#E9EBDF] border-t-transparent rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <span className="text-[#CBCCC4]">加载动画效果</span>
          </div>

          {/* 弹跳动画 */}
          <div className="flex items-center gap-4">
            <motion.div
              className="w-8 h-8 bg-[#0E352C] rounded-full"
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut" }}
            />
            <span className="text-[#CBCCC4]">弹跳动画效果</span>
          </div>

          {/* 脉冲动画 */}
          <div className="flex items-center gap-4">
            <motion.div
              className="w-8 h-8 bg-[#433E38] rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
            />
            <span className="text-[#CBCCC4]">脉冲动画效果</span>
          </div>

          {/* 悬停交互说明 */}
          <div className="mt-6 p-4 bg-[#151515] rounded-lg border border-[#433E38]">
            <h4 className="text-sm font-medium text-[#E9EBDF] mb-2">动画特性:</h4>
            <ul className="text-sm text-[#8B867F] space-y-1">
              <li>• 流畅的缓动函数 (Spring Physics)</li>
              <li>• 响应式的悬停和点击效果</li>
              <li>• 延迟出现的交错动画</li>
              <li>• 自动优化的性能</li>
            </ul>
          </div>
        </div>
      </Card>
    </section>
  );
};

export default AnimationShowcase;
