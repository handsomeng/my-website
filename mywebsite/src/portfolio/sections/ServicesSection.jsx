import React from 'react';
import { motion } from 'framer-motion';
import { 
  MessageSquare, 
  Target, 
  Users, 
  Briefcase,
  Clock,
  Star,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import { Card, Button, useIsMobile } from '../../design-system';

/**
 * ServicesSection - 服务项目展示组件
 * 展示咨询和服务项目，使用设计系统的卡片和按钮组件
 */
export const ServicesSection = ({ 
  className = ""
}) => {
  const isMobile = useIsMobile();

  // 服务项目数据
  const servicesData = [
    {
      id: 1,
      title: '增长/产品问题 1v1 咨询',
      price: '3k / h',
      icon: <MessageSquare size={24} />,
      description: '针对具体问题的深度诊断和解决方案',
      features: [
        '增长/产品问题诊断及方向建议',
        '下一步工作计划梳理',
        '招人规划（带着文档走）'
      ],
      highlight: false,
      buttonText: '立即咨询'
    },
    {
      id: 2,
      title: '增长/产品规划解决方案',
      price: '8k / 次',
      icon: <Target size={24} />,
      description: '完整的增长/产品规划方案制定',
      features: [
        '增长/产品规划产出',
        '投放/裂变策略设计',
        'IP/私域运营打法',
        '用户精细化运营策略'
      ],
      highlight: true,
      buttonText: '了解详情'
    },
    {
      id: 3,
      title: '增长/产品运营企业级陪跑',
      price: '10w / 3个月起',
      icon: <Users size={24} />,
      description: '深度参与企业增长运营全流程',
      features: [
        '参加重要会议',
        '协助分析数据',
        '挖掘增长空间',
        '定位团队及战略问题',
        '产出方案框架'
      ],
      highlight: false,
      buttonText: '深度合作'
    },
    {
      id: 4,
      title: '增长/产品运营企业级代运营',
      price: '30w / 3个月起',
      icon: <Briefcase size={24} />,
      description: '全权负责增长运营业务执行',
      features: [
        '业务规划产出',
        '活动方案设计',
        'MRD/PRD 文档',
        '执行落地负责'
      ],
      highlight: false,
      buttonText: '项目合作'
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { 
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  return (
    <motion.section 
      className={`py-16 md:py-24 px-6 ${className}`}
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
            我可以为你做什么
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
            专业的增长和产品咨询服务
          </p>
        </motion.div>

        {/* 服务卡片网格 - 精简设计 */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
          variants={containerVariants}
        >
          {servicesData.map((service, index) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              whileHover={{ y: -3, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <motion.div 
                className={`bg-[#242424] border border-[#433E38] rounded-lg p-5 hover:bg-[#2a2a2a] transition-all duration-200 h-full flex flex-col ${
                  service.highlight 
                    ? 'border-[#0E352C] bg-gradient-to-br from-[#242424] to-[#1a1a1a]' 
                    : ''
                }`}
              >
                {/* 服务头部 */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#0E352C] flex items-center justify-center flex-shrink-0">
                    <span className="text-[#E9EBDF] text-lg">
                      {service.icon}
                    </span>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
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
                        {service.title}
                      </h3>
                      
                      {/* 推荐标签 */}
                      {service.highlight && (
                        <span className="bg-[#0E352C] text-[#E9EBDF] px-2 py-0.5 rounded text-xs border border-[#433E38] flex items-center gap-1">
                          <Star size={10} fill="currentColor" />
                          <span>推荐</span>
                        </span>
                      )}
                    </div>
                    
                    {/* 价格标签 */}
                    <div 
                      className="text-[#0E352C] bg-[#E9EBDF] px-2 py-1 rounded text-xs font-medium inline-block"
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 400
                      }}
                    >
                      {service.price}
                    </div>
                  </div>
                </div>

                {/* 服务描述 */}
                <p 
                  className="text-[#CBCCC4] mb-3 line-clamp-2"
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 400,
                    fontSize: '13.34px',
                    lineHeight: 1.4
                  }}
                >
                  {service.description}
                </p>

                {/* 服务特性列表 - 精简版，固定高度 */}
                <div className="mb-4 flex-1">
                  <div className="min-h-[72px]">
                    {service.features.slice(0, 3).map((feature, featureIndex) => (
                      <motion.div 
                        key={featureIndex}
                        className="flex items-center gap-2 mb-1.5"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 + featureIndex * 0.02 }}
                      >
                        <CheckCircle size={14} className="text-[#0E352C] flex-shrink-0" />
                        <span 
                          className="text-xs"
                          style={{
                            fontFamily: 'Inter, sans-serif',
                            fontWeight: 400,
                            color: '#CBCCC4'
                          }}
                        >
                          {feature}
                        </span>
                      </motion.div>
                    ))}
                    {service.features.length > 3 && (
                      <span 
                        className="text-xs text-[#8B867F]"
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontWeight: 400
                        }}
                      >
                        +{service.features.length - 3} 项服务
                      </span>
                    )}
                  </div>
                </div>

                {/* 行动按钮 - 固定在底部 */}
                <div className="mt-auto">
                  <Button
                    variant={service.highlight ? 'accent' : 'secondary'}
                    size="sm"
                    fullWidth
                    icon={<ArrowRight size={14} />}
                    onClick={() => {
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    {service.buttonText}
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* 额外服务说明 */}
        <motion.div 
          className="text-center"
          variants={itemVariants}
        >
          <Card className="max-w-4xl mx-auto">
            <div className="p-6 md:p-8">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Star size={20} className="text-[#0E352C]" />
                <h3 
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 300,
                    fontSize: '1.25rem',
                    lineHeight: 1.29,
                    letterSpacing: '-0.01em',
                    color: '#E9EBDF'
                  }}
                >
                  其他定制服务
                </h3>
              </div>
              
              <p 
                className="mb-6"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                  fontSize: '13.34px',
                  lineHeight: 1.5,
                  color: '#CBCCC4'
                }}
              >
                另有企业内训和个人商业咨询，有需要的朋友，可以私聊我具体情况和诉求，我来判断可否帮到你。
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  variant="accent"
                  size="lg"
                  icon={<MessageSquare size={18} />}
                  onClick={() => {
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  私聊咨询
                </Button>
                <Button
                  variant="ghost"
                  size="lg"
                  icon={<Clock size={18} />}
                >
                  预约沟通
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default ServicesSection;
