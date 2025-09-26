import React from 'react';
import { motion } from 'framer-motion';
import { 
  Rocket, 
  Music, 
  Smartphone, 
  Star, 
  Heart,
  Zap,
  Car,
  PenTool
} from 'lucide-react';
import { useIsMobile } from '../../design-system';

/**
 * AboutSection - 关于我的个人兴趣介绍
 * 展示个人兴趣爱好，让访问者更好地了解我
 */
export const AboutSection = ({ 
  className = ""
}) => {
  const isMobile = useIsMobile();

  // 兴趣爱好数据
  const interests = [
    {
      id: 1,
      title: '马斯克的一切',
      description: '特斯拉、SpaceX、脑机接口、Boring Company …',
      icon: <Rocket size={20} />,
      color: '#0E352C'
    },
    {
      id: 2,
      title: '说唱',
      description: '中文说唱，韩文说唱，一切说唱',
      icon: <Music size={20} />,
      color: '#0E352C'
    },
    {
      id: 3,
      title: '科技圈大小事',
      description: '前些年疯狂关注手机，这几年疯狂关注新能源汽车的发展',
      icon: <Car size={20} />,
      color: '#0E352C'
    },
    {
      id: 4,
      title: '欧美音乐',
      description: 'JustinBieber 、 黄老板 、 Post Malone 、 Justin Timberlake 、 Maroon5 、 Kdot …',
      icon: <Star size={20} />,
      color: '#0E352C'
    },
    {
      id: 5,
      title: '顶级话唠',
      description: '爱写东西，日更 600+天，偶尔还写写诗，每天能发 10 条即刻',
      icon: <PenTool size={20} />,
      color: '#0E352C'
    },
    {
      id: 6,
      title: '养猫',
      description: '我们养了两只猫，一只叫达浪，9 岁的狸花，一直叫奶油，2 岁的胖橘',
      icon: <Heart size={20} />,
      color: '#0E352C'
    }
  ];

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { 
        duration: 0.5, 
        ease: "easeOut",
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <motion.section 
      className={`py-16 px-6 ${className}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* 主标题区域 */}
        <motion.div 
          className="text-center mb-16"
          variants={itemVariants}
        >
          <h2 
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 300,
              fontSize: '2.5rem',
              lineHeight: 1.12,
              letterSpacing: '-0.01em',
              color: '#E9EBDF',
              marginBottom: '1rem'
            }}
          >
            关于我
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
            我对什么感兴趣，欢迎你随时跟我交流
          </p>
        </motion.div>

        {/* 兴趣爱好网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {interests.map((interest, index) => (
            <motion.div
              key={interest.id}
              variants={cardVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="bg-[#242424] border border-[#433E38] rounded-xl p-6 h-full hover:border-[#CBCCC4] transition-all duration-300">
                {/* 图标和标题 */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#0E352C] flex items-center justify-center flex-shrink-0">
                    <span className="text-[#E9EBDF]">
                      {interest.icon}
                    </span>
                  </div>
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
                    {interest.title}
                  </h3>
                </div>

                {/* 描述 */}
                <p 
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 400,
                    fontSize: '14px',
                    lineHeight: 1.5,
                    color: '#CBCCC4'
                  }}
                >
                  {interest.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </motion.section>
  );
};

export default AboutSection;

