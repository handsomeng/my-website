import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Copyright, ArrowUp } from 'lucide-react';
import { Button } from '../../design-system';

/**
 * GlobalFooter - 全局页脚组件
 * 包含版权信息、备案信息和返回顶部功能
 */
export const GlobalFooter = ({ 
  copyright = "© 2024 张三",
  beianInfo = "京ICP备12345678号",
  showBackToTop = true,
  className = ""
}) => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.footer 
      className={`border-t border-[#433E38] bg-[#151515] ${className}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        {/* 主要内容 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-8">
          {/* 品牌信息 */}
          <div className="md:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3 
                className="mb-4"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 300,
                  fontSize: '1.25rem',
                  lineHeight: 1.29,
                  letterSpacing: '-0.01em',
                  color: '#E9EBDF'
                }}
              >
                王蒙
              </h3>
              <p 
                className="mb-4"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                  fontSize: '13.34px',
                  lineHeight: 1.5,
                  color: '#8B867F'
                }}
              >
                独立开发者 & 自媒体 & 互联网增长专家。
                <br />
                专注于创造有价值的产品和内容。
              </p>
              
              {/* 在线状态 */}
              <div className="flex items-center gap-2">
                <motion.div
                  className="w-2 h-2 bg-[#0E352C] rounded-full"
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.6, 1, 0.6]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <span 
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 400,
                    fontSize: '11px',
                    lineHeight: 1.3,
                    letterSpacing: '0.01em',
                    textTransform: 'uppercase',
                    color: '#8B867F'
                  }}
                >
                  当前在线
                </span>
              </div>
            </motion.div>
          </div>

          {/* 快速链接 */}
          <div className="md:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4 
                className="mb-4"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                  fontSize: '11px',
                  lineHeight: 1.3,
                  letterSpacing: '0.01em',
                  textTransform: 'uppercase',
                  color: '#8B867F'
                }}
              >
                快速导航
              </h4>
              <ul className="space-y-3">
                {[
                  { label: '关于我', href: '#bio' },
                  { label: '作品集', href: '#portfolio' },
                  { label: '经历', href: '#resume' },
                  { label: '联系我', href: '#contact' }
                ].map((link, index) => (
                  <li key={link.label}>
                    <motion.a
                      href={link.href}
                      className="text-[#CBCCC4] hover:text-[#E9EBDF] transition-colors duration-200"
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 400,
                        fontSize: '13.34px',
                        lineHeight: 1.05
                      }}
                      whileHover={{ x: 4 }}
                      onClick={(e) => {
                        e.preventDefault();
                        const element = document.querySelector(link.href);
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                    >
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* 联系信息 */}
          <div className="md:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h4 
                className="mb-4"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                  fontSize: '11px',
                  lineHeight: 1.3,
                  letterSpacing: '0.01em',
                  textTransform: 'uppercase',
                  color: '#8B867F'
                }}
              >
                联系方式
              </h4>
              <div className="space-y-3">
                <a
                  href="mailto:martinwm2011@hotmail.com"
                  className="block text-[#CBCCC4] hover:text-[#E9EBDF] transition-colors duration-200"
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 400,
                    fontSize: '13.34px',
                    lineHeight: 1.05
                  }}
                >
                  martinwm2011@hotmail.com
                </a>
                <p 
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 400,
                    fontSize: '13.34px',
                    lineHeight: 1.05,
                    color: '#8B867F'
                  }}
                >
                  银湖 · 杭州 · 北京
                </p>
              </div>

              {/* 返回顶部按钮 */}
              {showBackToTop && (
                <div className="mt-6">
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={<ArrowUp size={16} />}
                    onClick={scrollToTop}
                  >
                    返回顶部
                  </Button>
                </div>
              )}
            </motion.div>
          </div>
        </div>

        {/* 分割线 */}
        <motion.div
          className="h-px bg-gradient-to-r from-transparent via-[#433E38] to-transparent mb-8"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        />

        {/* 底部版权信息 */}
        <motion.div 
          className="footer-meta flex flex-col md:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
            <p 
              className="flex items-center gap-2"
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 400,
                fontSize: '13.34px',
                lineHeight: 1.05,
                color: '#8B867F'
              }}
            >
              <Copyright size={14} />
              {copyright}
            </p>
            
            {beianInfo && (
              <p 
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                  fontSize: '13.34px',
                  lineHeight: 1.05,
                  color: '#8B867F'
                }}
              >
                {beianInfo}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span 
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 400,
                fontSize: '13.34px',
                lineHeight: 1.05,
                color: '#8B867F'
              }}
            >
              用
            </span>
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                color: ['#8B867F', '#E9EBDF', '#8B867F']
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Heart size={14} fill="currentColor" />
            </motion.div>
            <span 
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 400,
                fontSize: '13.34px',
                lineHeight: 1.05,
                color: '#8B867F'
              }}
            >
              制作
            </span>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default GlobalFooter;
