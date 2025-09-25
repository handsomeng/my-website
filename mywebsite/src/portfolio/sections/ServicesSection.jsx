import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, 
  Target, 
  Users, 
  Briefcase,
  FileText,
  Star,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import { Button, useIsMobile } from '../../design-system';

/**
 * ServicesSection - 服务项目展示组件
 * 分为个人服务和企业服务两个部分
 */
export const ServicesSection = ({ 
  className = ""
}) => {
  const isMobile = useIsMobile();
  const [activeTab, setActiveTab] = useState('personal'); // 'personal' 或 'enterprise'

  // 个人服务数据
  const personalServicesData = [
    {
      id: 1,
      title: '职业规划咨询',
      icon: <Target size={24} />,
      description: '为个人职业发展提供专业建议和规划',
      features: [
        '职业发展路径分析',
        '技能提升建议',
        '行业趋势解读',
        '个人品牌建设指导'
      ],
      highlight: false,
      buttonText: '开始咨询'
    },
    {
      id: 2,
      title: '求职陪跑',
      icon: <Users size={24} />,
      description: '全程陪伴求职过程，提升求职成功率',
      features: [
        '求职策略制定',
        '投递渠道优化',
        '面试技巧指导',
        '薪资谈判建议'
      ],
      highlight: true,
      buttonText: '立即预约'
    },
    {
      id: 3,
      title: '简历润色和模拟面试',
      icon: <FileText size={24} />,
      description: '专业简历优化和真实面试场景模拟',
      features: [
        '简历内容优化',
        '格式美化调整',
        '模拟面试训练',
        '面试问题解析'
      ],
      highlight: false,
      buttonText: '优化简历'
    },
    {
      id: 4,
      title: '互联网业务咨询',
      icon: <MessageSquare size={24} />,
      description: '为个人创业项目提供业务指导',
      features: [
        '商业模式分析',
        '市场定位建议',
        '产品策略指导',
        '运营方案制定'
      ],
      highlight: false,
      buttonText: '业务咨询'
    }
  ];

  // 企业服务数据
  const enterpriseServicesData = [
    {
      id: 5,
      title: '增长/产品问题 1v1 咨询',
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
      id: 6,
      title: '增长/产品规划解决方案',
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
      id: 7,
      title: '增长/产品运营企业级陪跑',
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
      id: 8,
      title: '增长/产品运营企业级代运营',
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

  // Tab 配置
  const tabs = [
    { 
      id: 'personal', 
      label: '面向个人服务', 
      description: '助力个人职业发展和技能提升',
      data: personalServicesData 
    },
    { 
      id: 'enterprise', 
      label: '面向企业服务', 
      description: '专注企业增长和产品运营',
      data: enterpriseServicesData 
    }
  ];

  const activeTabData = tabs.find(tab => tab.id === activeTab);
  
  // 调试：检查当前状态
  console.log('当前 activeTab:', activeTab);
  console.log('当前 activeTabData:', activeTabData);
  console.log('当前 activeTabData.data 长度:', activeTabData?.data?.length);

  return (
    <motion.section 
      className={`py-12 md:py-16 px-6 ${className}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* 主标题 */}
        <motion.div 
          className="text-center mb-12"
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
            提供专业的个人成长和企业发展服务
          </p>
        </motion.div>

        {/* Tab 切换器 */}
        <motion.div 
          className="flex justify-center mb-12"
          variants={itemVariants}
        >
          <div className="flex bg-[#242424] border border-[#433E38] rounded-xl p-1 gap-1">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                className={`px-6 py-3 rounded-lg transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-[#0E352C] text-[#E9EBDF] shadow-lg'
                    : 'text-[#8B867F] hover:text-[#CBCCC4] hover:bg-[#2a2a2a]'
                }`}
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                  fontSize: '14px',
                  lineHeight: 1.4,
                  letterSpacing: '0.01em',
                  border: 'none',
                  cursor: 'pointer'
                }}
                onClick={() => setActiveTab(tab.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {tab.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Tab 内容区域 */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
            {/* 当前 Tab 的描述 */}
            <motion.div 
              className="text-center mb-8"
              variants={itemVariants}
            >
              <p 
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: 1.4,
                  color: '#CBCCC4'
                }}
              >
                {activeTabData?.description}
              </p>
            </motion.div>

            {/* 服务卡片网格 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {activeTabData?.data && activeTabData.data.length > 0 ? activeTabData.data.map((service, index) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ y: -3, scale: 1.01 }}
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
                          <h4 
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
                          </h4>
                          
                          {/* 推荐标签 */}
                          {service.highlight && (
                            <span className="bg-[#0E352C] text-[#E9EBDF] px-2 py-0.5 rounded text-xs border border-[#433E38] flex items-center gap-1">
                              <Star size={10} fill="currentColor" />
                              <span>推荐</span>
                            </span>
                          )}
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
                          const subject = encodeURIComponent(`咨询服务：${service.title}`);
                          const body = encodeURIComponent(`您好，我对您的"${service.title}"服务很感兴趣，希望了解更多详情。\n\n`);
                          window.location.href = `mailto:martinwm2011@hotmail.com?subject=${subject}&body=${body}`;
                        }}
                      >
                        {service.buttonText}
                      </Button>
                    </div>
                  </motion.div>
                </motion.div>
              )) : (
                <div className="col-span-full text-center py-8">
                  <p style={{ 
                    fontFamily: 'Inter, sans-serif',
                    color: '#8B867F',
                    fontSize: '14px'
                  }}>
                    暂无服务数据
                  </p>
                </div>
              )}
            </div>
        </motion.div>

        {/* 底部说明 */}
        <motion.div 
          className="text-center"
          variants={itemVariants}
        >
          <p 
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 400,
              fontSize: '13.34px',
              lineHeight: 1.4,
              color: '#8B867F'
            }}
          >
            有特殊需求？也可以{' '}
            <span 
              className="text-[#0E352C] cursor-pointer hover:underline"
              onClick={() => {
                const subject = encodeURIComponent('定制化服务咨询');
                const body = encodeURIComponent('您好，我希望咨询定制化服务方案。\n\n');
                window.location.href = `mailto:martinwm2011@hotmail.com?subject=${subject}&body=${body}`;
              }}
            >
              联系我
            </span>{' '}
            讨论定制化服务方案
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default ServicesSection;