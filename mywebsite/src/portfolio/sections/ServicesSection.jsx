import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, 
  FileText, 
  Users, 
  Target,
  Clock,
  CheckCircle,
  ArrowRight,
  Star,
  Calendar,
  X,
  QrCode
} from 'lucide-react';
import { Button, Card, useIsMobile } from '../../design-system';

/**
 * 全新的ServicesSection - 专注于4个核心服务
 * 1. 职业咨询
 * 2. 简历润色  
 * 3. 模拟面试
 * 4. 求职陪跑
 */
export const ServicesSection = ({ 
  className = ""
}) => {
  const isMobile = useIsMobile();
  const [selectedService, setSelectedService] = useState(null);
  const [showQRCode, setShowQRCode] = useState(false);
  const [currentService, setCurrentService] = useState(null);

  // 4个核心服务数据
  const servicesData = [
    {
      id: 'career-consulting',
      title: '职业发展&职场问题',
      subtitle: '个性化职业规划与问题解决',
      icon: <Target size={24} />,
      description: '针对你目前的职场情况，结合个人特点进行深度分析，为遇到的问题提供具体可落地的解决方案',
      features: [
        '个人特点深度分析（性格、能力模型等）',
        '职场问题拆解与有效建议',
        '具体可落地的职业发展方向',
        '人际关系处理建议',
        '专业咨询报告 + 后续答疑'
      ],
      pricing: {
        amount: '499',
        unit: '元/次',
        duration: '50分钟',
        sessions: '1次电话沟通',
        discount: '毕业2年内享8折优惠 (399元/次)'
      },
      highlight: false,
      popular: true
    },
    {
      id: 'job-coaching',
      title: '求职陪跑',
      subtitle: '全程求职指导服务',
      icon: <MessageSquare size={24} />,
      description: '直接护送你拿到 offer，包括但不限于 1v1 的进行：职业规划、过往经历梳理、简历修改、模拟面试多次、实际投递建议、面试反馈、谈薪帮助。\n方案 A：服务三个月，我会提供所有服务，7999\n方案 B：持续服务，一直到你拿 offer 为止，12999',
      features: [
        '求职策略制定',
        '面试技巧指导',
        '薪资谈判支持',
        '签署正式合同'
      ],
      pricing: {
        amount: '7999起',
        unit: '元',
        duration: '详情咨询',
        sessions: '两种方案可选'
      },
      highlight: false,
      popular: true
    },
    {
      id: 'resume-polish',
      title: '简历修改',
      subtitle: '专业简历优化服务',
      icon: <FileText size={24} />,
      description: '我会为你提供专业的简历修改服务，需要你把简历和 JD 发我，我来帮你做2 次润色，第一次是调整结构，你再去改；第二次是打磨细节话术，然后你再改；基本上两次就没问题了。',
      features: [
        '简历内容优化建议',
        '两版修改服务',
        '电话沟通指导',
        '后续文字答疑',
        '格式美化调整'
      ],
      pricing: {
        amount: '299',
        unit: '元/2版',
        duration: '按需约电话',
        sessions: '含后续答疑'
      },
      highlight: false,
      popular: false
    },
    {
      id: 'mock-interview',
      title: '模拟面试',
      subtitle: '真实场景面试训练',
      icon: <Users size={24} />,
      description: '请你提前给我简历和 JD ，我们进行一轮模拟面试，我会现场提问，并现场诊断，帮助你找到面试时最根本的问题，一般来讲最多约 2 次就够了。',
      features: [
        '真实面试场景模拟',
        '专业面试问题解析',
        '表达技巧指导',
        '面试反馈报告',
        '心理素质训练'
      ],
      pricing: {
        amount: '299',
        unit: '元/次',
        duration: '30分钟',
        sessions: '电话面试'
      },
      highlight: false,
      popular: false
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

  // 处理服务预约 - 显示微信二维码
  const handleBookService = (service) => {
    setCurrentService(service);
    setShowQRCode(true);
  };

  // 关闭二维码弹窗
  const handleCloseQRCode = () => {
    setShowQRCode(false);
    setCurrentService(null);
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
            我可以为你做什么
          </h2>
          <p 
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 400,
              fontSize: '18px',
              lineHeight: 1.4,
              color: '#CBCCC4',
              maxWidth: '600px',
              margin: '0 auto'
            }}
          >
            基于多年互联网行业经验，为你提供专业的职业发展服务
          </p>
        </motion.div>

        {/* 服务卡片网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {servicesData.map((service, index) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div 
                className={`relative bg-[#242424] border rounded-xl p-8 h-full flex flex-col transition-all duration-300 ${
                  service.highlight 
                    ? 'border-[#0E352C] bg-gradient-to-br from-[#242424] to-[#1a1a1a] shadow-lg' 
                    : 'border-[#433E38] hover:border-[#CBCCC4]'
                } ${
                  selectedService === service.id ? 'ring-2 ring-[#0E352C]' : ''
                }`}
              >
                {/* 推荐标签 */}
                {service.popular && (
                  <div className="absolute -top-3 right-6">
                    <span className="bg-[#0E352C] text-[#E9EBDF] px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                      <Star size={12} fill="currentColor" />
                      {service.id === 'job-coaching' ? '护送到底' : '最受欢迎'}
                    </span>
                  </div>
                )}

                {/* 高亮标签 */}
                {service.highlight && (
                  <div className="absolute -top-3 left-6">
                    <span className="bg-gradient-to-r from-[#0E352C] to-[#433E38] text-[#E9EBDF] px-3 py-1 rounded-full text-xs font-medium">
                      推荐服务
                    </span>
                  </div>
                )}

                {/* 服务头部 */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#0E352C] flex items-center justify-center flex-shrink-0">
                    <span className="text-[#E9EBDF]">
                      {service.icon}
                    </span>
                  </div>
                  
                  <div className="flex-1">
                    <h3 
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 300,
                        fontSize: '1.5rem',
                        lineHeight: 1.29,
                        letterSpacing: '-0.01em',
                        color: '#E9EBDF',
                        marginBottom: '0.25rem'
                      }}
                    >
                      {service.title}
                    </h3>
                    <p 
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 400,
                        fontSize: '14px',
                        lineHeight: 1.4,
                        color: '#8B867F'
                      }}
                    >
                      {service.subtitle}
                    </p>
                  </div>
                </div>

                {/* 服务描述 */}
                <p 
                  className="text-[#CBCCC4] mb-6 flex-1"
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 400,
                    fontSize: '15px',
                    lineHeight: 1.5,
                    whiteSpace: 'pre-line'
                  }}
                >
                  {service.description}
                </p>

                {/* 服务特性 */}
                <div className="mb-6">
                  <div className="grid grid-cols-1 gap-2 mb-4">
                    {service.features.map((feature, featureIndex) => (
                      <motion.div 
                        key={featureIndex}
                        className="flex items-center gap-3"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 + featureIndex * 0.05 }}
                      >
                        <CheckCircle size={16} className="text-[#CBCCC4] flex-shrink-0" />
                        <span 
                          className="text-sm text-[#E9EBDF]"
                          style={{
                            fontFamily: 'Inter, sans-serif',
                            fontWeight: 400
                          }}
                        >
                          {feature}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                </div>

                {/* 价格信息 */}
                <div className="bg-[#151515] rounded-lg p-4 mb-6 border border-[#433E38]">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[#CBCCC4] text-base font-medium">¥</span>
                      <span 
                        className="text-[#E9EBDF] font-medium"
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontSize: '18px'
                        }}
                      >
                        {service.pricing.amount}
                        <span className="text-sm text-[#CBCCC4] ml-1">
                          {service.pricing.unit}
                        </span>
                      </span>
                    </div>
                    
                    {/* 优惠信息移到右侧与价格持平 */}
                    {service.pricing.discount && (
                      <span 
                        className="text-xs text-[#E9EBDF] bg-[#0E352C]/20 px-2 py-1 rounded border border-[#0E352C]/30"
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontWeight: 400
                        }}
                      >
                        {service.pricing.discount}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-[#E9EBDF]">
                      <Clock size={14} className="text-[#CBCCC4]" />
                      <span>{service.pricing.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#E9EBDF]">
                      <Calendar size={14} className="text-[#CBCCC4]" />
                      <span>{service.pricing.sessions}</span>
                    </div>
                  </div>
                </div>

                {/* 预约按钮 */}
                <Button
                  variant={service.highlight ? 'accent' : 'secondary'}
                  size="md"
                  fullWidth
                  icon={<QrCode size={16} />}
                  onClick={() => handleBookService(service)}
                  className="mt-auto"
                >
                  微信预约
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 底部说明和联系方式 */}
        <motion.div 
          className="text-center bg-[#242424] rounded-xl p-8 border border-[#433E38]"
          variants={itemVariants}
        >
          <h3 
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 300,
              fontSize: '1.25rem',
              lineHeight: 1.29,
              color: '#E9EBDF',
              marginBottom: '1rem'
            }}
          >
            需要定制化服务？
          </h3>
          <p 
            className="text-[#CBCCC4] mb-6"
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 400,
              fontSize: '15px',
              lineHeight: 1.5,
              maxWidth: '600px',
              margin: '0 auto 1.5rem'
            }}
          >
            我同时也提供企业服务，包括但不限于互联网增长问题咨询、企业级陪跑、企业内训等，有需要的朋友，可以私聊我具体情况和诉求，我来判断可否帮到你。
          </p>
          
          <div className="flex justify-center">
            <Button
              variant="primary"
              size="md"
              icon={<MessageSquare size={16} />}
              onClick={() => {
                setCurrentService({
                  title: '定制化服务',
                  pricing: {
                    amount: '面议',
                    unit: '',
                    duration: '详情咨询'
                  }
                });
                setShowQRCode(true);
              }}
            >
              联系定制服务
            </Button>
          </div>
        </motion.div>
      </div>

      {/* 微信二维码弹窗 */}
      <AnimatePresence>
        {showQRCode && currentService && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseQRCode}
          >
            <motion.div
              className="bg-[#242424] border border-[#433E38] rounded-2xl p-8 max-w-md w-full mx-auto"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* 弹窗头部 */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <QrCode size={24} className="text-[#0E352C]" />
                  <h3 
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 300,
                      fontSize: '1.25rem',
                      color: '#E9EBDF'
                    }}
                  >
                    微信预约服务
                  </h3>
                </div>
                <button
                  onClick={handleCloseQRCode}
                  className="w-8 h-8 rounded-lg bg-[#151515] border border-[#433E38] flex items-center justify-center hover:bg-[#2a2a2a] transition-colors"
                >
                  <X size={16} className="text-[#CBCCC4]" />
                </button>
              </div>

              {/* 服务信息 */}
              <div className="mb-6 p-4 bg-[#151515] rounded-lg border border-[#433E38]">
                <h4 
                  className="text-[#E9EBDF] font-medium mb-2"
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '16px'
                  }}
                >
                  {currentService.title}
                </h4>
                <div className="flex items-center gap-4 text-sm text-[#CBCCC4]">
                  <span>{currentService.pricing.amount}{currentService.pricing.unit}</span>
                  <span>•</span>
                  <span>{currentService.pricing.duration}</span>
                </div>
              </div>

              {/* 微信二维码 */}
              <div className="text-center">
                <div className="bg-white rounded-xl p-4 mb-4 inline-block">
                  <img 
                    src="/images/qrcodes/wechat-friend.png" 
                    alt="微信二维码"
                    className="w-48 h-48 object-contain"
                  />
                </div>
                
                <div className="space-y-2">
                  <p 
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 400,
                      fontSize: '16px',
                      color: '#E9EBDF'
                    }}
                  >
                    扫描二维码添加微信
                  </p>
                  <p 
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 400,
                      fontSize: '14px',
                      color: '#8B867F'
                    }}
                  >
                    备注：{currentService.title} - 预约咨询
                  </p>
                </div>
              </div>

              {/* 温馨提示 */}
              <div className="mt-6 p-3 bg-[#0E352C]/10 border border-[#0E352C]/20 rounded-lg">
                <p 
                  className="text-xs text-[#CBCCC4] text-center"
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    lineHeight: 1.4
                  }}
                >
                  添加微信时请备注服务名称，我会尽快回复并安排服务时间
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};

export default ServicesSection;
