import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, MessageSquare, User, Check, AlertCircle } from 'lucide-react';
import { Card, Button, Input, useIsMobile } from '../../design-system';

/**
 * ContactSection - 联系我表单组件
 * 极简的联系表单设计，支持表单验证和提交状态
 */
export const ContactSection = ({ 
  onSubmit,
  className = ""
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const isMobile = useIsMobile();

  // 表单验证
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = '请输入您的姓名';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = '请输入邮箱地址';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = '请输入有效的邮箱地址';
    }
    
    if (!formData.subject.trim()) {
      newErrors.subject = '请输入邮件主题';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = '请输入您的消息';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = '消息内容至少需要10个字符';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 处理表单提交
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // 模拟提交延迟
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      if (onSubmit) {
        await onSubmit(formData);
      }
      
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('提交失败:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // 处理输入变化
  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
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

  if (submitted) {
    return (
      <motion.section 
        className={`py-16 md:py-24 px-6 ${className}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ 
              type: "spring",
              stiffness: 200,
              damping: 10,
              delay: 0.2
            }}
          >
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#0E352C] flex items-center justify-center">
              <Check size={40} className="text-[#E9EBDF]" />
            </div>
          </motion.div>
          
          <motion.h3
            className="mb-4"
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 300,
              fontSize: '1.75rem',
              lineHeight: 1.29,
              letterSpacing: '-0.01em',
              color: '#E9EBDF'
            }}
            variants={itemVariants}
          >
            消息发送成功！
          </motion.h3>
          
          <motion.p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 400,
              fontSize: '13.34px',
              lineHeight: 1.5,
              color: '#CBCCC4'
            }}
            variants={itemVariants}
          >
            感谢您的联系，我会尽快回复您的消息。
          </motion.p>
          
          <motion.div className="mt-8" variants={itemVariants}>
            <Button
              variant="ghost"
              onClick={() => setSubmitted(false)}
            >
              发送另一条消息
            </Button>
          </motion.div>
        </div>
      </motion.section>
    );
  }

  return (
    <motion.section 
      id="contact"
      className={`py-16 md:py-24 px-6 ${className}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      <div className="max-w-4xl mx-auto">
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
            联系我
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
            有项目合作想法？我很乐意与您交流
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* 联系信息 */}
          <motion.div className="lg:col-span-2" variants={itemVariants}>
            <Card className="h-full">
              <div className="p-8">
                <h3 
                  className="mb-6"
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 300,
                    fontSize: '1.25rem',
                    lineHeight: 1.29,
                    letterSpacing: '-0.01em',
                    color: '#E9EBDF'
                  }}
                >
                  让我们开始对话
                </h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#0E352C] flex items-center justify-center flex-shrink-0">
                      <Mail size={18} className="text-[#E9EBDF]" />
                    </div>
                    <div>
                      <h4 
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontWeight: 400,
                          fontSize: '13.34px',
                          lineHeight: 1.05,
                          color: '#E9EBDF',
                          marginBottom: '0.25rem'
                        }}
                      >
                        邮箱
                      </h4>
                      <a 
                        href="mailto:martinwm2011@hotmail.com"
                        className="text-[#CBCCC4] hover:text-[#E9EBDF] transition-colors duration-200"
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontWeight: 400,
                          fontSize: '13.34px',
                          lineHeight: 1.05
                        }}
                      >
                        martinwm2011@hotmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#0E352C] flex items-center justify-center flex-shrink-0">
                      <MessageSquare size={18} className="text-[#E9EBDF]" />
                    </div>
                    <div>
                      <h4 
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontWeight: 400,
                          fontSize: '13.34px',
                          lineHeight: 1.05,
                          color: '#E9EBDF',
                          marginBottom: '0.25rem'
                        }}
                      >
                        响应时间
                      </h4>
                      <p 
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontWeight: 400,
                          fontSize: '13.34px',
                          lineHeight: 1.05,
                          color: '#CBCCC4'
                        }}
                      >
                        通常在24小时内回复
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-4 bg-[#151515] rounded-lg border border-[#433E38]">
                  <p 
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 400,
                      fontSize: '11px',
                      lineHeight: 1.3,
                      letterSpacing: '0.01em',
                      textTransform: 'uppercase',
                      color: '#8B867F',
                      marginBottom: '0.5rem'
                    }}
                  >
                    当前状态
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#0E352C] rounded-full"></div>
                    <span 
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 400,
                        fontSize: '13.34px',
                        lineHeight: 1.05,
                        color: '#CBCCC4'
                      }}
                    >
                      接受新项目
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* 联系表单 */}
          <motion.div className="lg:col-span-3" variants={itemVariants}>
            <Card>
              <form onSubmit={handleSubmit} className="contact-form p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <Input
                    label="姓名"
                    placeholder="请输入您的姓名"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    icon={<User size={16} />}
                    state={errors.name ? 'error' : 'default'}
                    errorMessage={errors.name}
                    required
                  />
                  
                  <Input
                    label="邮箱"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    icon={<Mail size={16} />}
                    state={errors.email ? 'error' : 'default'}
                    errorMessage={errors.email}
                    required
                  />
                </div>

                <div className="mb-6">
                  <Input
                    label="主题"
                    placeholder="邮件主题"
                    value={formData.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    state={errors.subject ? 'error' : 'default'}
                    errorMessage={errors.subject}
                    required
                  />
                </div>

                <div className="mb-8">
                  <label 
                    className="block mb-2"
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 400,
                      fontSize: '13.34px',
                      lineHeight: 1.05,
                      color: '#E9EBDF'
                    }}
                  >
                    消息 *
                  </label>
                  <textarea
                    placeholder="请描述您的项目需求或想法..."
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    rows={6}
                    className={`
                      w-full px-4 py-3 rounded-lg
                      bg-[#242424] border 
                      ${errors.message ? 'border-red-500' : 'border-[#433E38]'}
                      text-[#E9EBDF] placeholder-[#8B867F]
                      focus:outline-none focus:border-[#E9EBDF]
                      transition-colors duration-200
                      resize-none
                    `}
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 400,
                      fontSize: '13.34px',
                      lineHeight: 1.5
                    }}
                  />
                  {errors.message && (
                    <div className="flex items-center gap-1 mt-2 text-red-400">
                      <AlertCircle size={14} />
                      <span className="text-xs">{errors.message}</span>
                    </div>
                  )}
                </div>

                <Button
                  type="submit"
                  variant="accent"
                  size="lg"
                  fullWidth
                  loading={isSubmitting}
                  icon={<Send size={18} />}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? '发送中...' : '发送消息'}
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default ContactSection;
