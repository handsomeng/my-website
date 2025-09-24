import React from 'react';
import { motion } from 'framer-motion';
import { 
  MessageCircle, 
  Mail, 
  Zap,
  Phone
} from 'lucide-react';

/**
 * SocialStrip - 联系方式展示条
 * 超级简单的测试版本
 */
export const SocialStrip = ({ 
  socialLinks = [],
  className = ""
}) => {
  // 联系方式数据
  const defaultSocialLinks = [
    {
      name: '公众号',
      content: '蒙在鼓里',
      icon: <MessageCircle size={20} />,
      description: '关注我的公众号'
    },
    {
      name: '微信',
      content: 'DamonWang1993',
      icon: <Phone size={20} />,
      description: '添加微信好友'
    },
    {
      name: '即刻',
      content: 'HandsoMeng',
      icon: <Zap size={20} />,
      description: '即刻 App 关注我'
    },
    {
      name: '邮箱',
      content: 'martinwm2011@hotmail.com',
      icon: <Mail size={20} />,
      description: '发送邮件联系'
    }
  ];

  const linksToShow = socialLinks.length > 0 ? socialLinks : defaultSocialLinks;

  return (
    <section className={`py-12 md:py-16 px-6 ${className}`}>
      <div className="max-w-2xl mx-auto">
        {/* 标题 */}
        <div className="text-center mb-8">
          <h3 style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 400,
            fontSize: '11px',
            lineHeight: 1.3,
            letterSpacing: '0.01em',
            textTransform: 'uppercase',
            color: '#8B867F',
            marginBottom: '8px'
          }}>
            与我连接
          </h3>
          <div className="w-8 h-px bg-[#433E38] mx-auto" />
        </div>

        {/* 联系方式图标列表 - 支持复制版本 */}
        <div className="contact-icons flex justify-center items-center gap-4 md:gap-6">
          {linksToShow.map((link, index) => {
            const handleMouseEnter = () => {
              const container = document.querySelectorAll('.tooltip-container')[index];
              const tooltip = container.querySelector('.tooltip');
              if (tooltip) {
                tooltip.style.visibility = 'visible';
                tooltip.style.opacity = '1';
                tooltip.style.pointerEvents = 'auto'; // 允许交互
              }
            };

            const handleMouseLeave = () => {
              const container = document.querySelectorAll('.tooltip-container')[index];
              const tooltip = container.querySelector('.tooltip');
              if (tooltip) {
                // 延迟检查，给用户时间移动到 tooltip
                setTimeout(() => {
                  if (!container.matches(':hover')) {
                    tooltip.style.opacity = '0';
                    tooltip.style.pointerEvents = 'none';
                    setTimeout(() => {
                      if (tooltip.style.opacity === '0') {
                        tooltip.style.visibility = 'hidden';
                      }
                    }, 200);
                  }
                }, 150);
              }
            };

            return (
              <div 
                key={link.name}
                className="tooltip-container"
                style={{ position: 'relative' }}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                {/* 图标 */}
                <div 
                  className="contact-icon"
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    border: '1px solid #433E38',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#242424',
                    color: '#8B867F',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                >
                  {/* 动态渲染图标 */}
                  {link.icon === 'MessageCircle' && <MessageCircle size={20} />}
                  {link.icon === 'Phone' && <Phone size={20} />}
                  {link.icon === 'Zap' && <Zap size={20} />}
                  {link.icon === 'Mail' && <Mail size={20} />}
                  {typeof link.icon === 'string' && !['MessageCircle', 'Phone', 'Zap', 'Mail'].includes(link.icon) && link.icon}
                  {typeof link.icon !== 'string' && link.icon}
                </div>

                {/* 联系信息tooltip - 可交互和复制 */}
                <div 
                  className="tooltip"
                  style={{
                    position: 'absolute',
                    top: '60px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    backgroundColor: '#242424',
                    border: '1px solid #433E38',
                    borderRadius: '8px',
                    padding: '12px 16px',
                    minWidth: '180px',
                    zIndex: 9999,
                    boxShadow: '0 8px 25px rgba(0,0,0,0.6)',
                    visibility: 'hidden',
                    opacity: '0',
                    transition: 'all 0.3s ease',
                    pointerEvents: 'none', // 初始不可交互
                    textAlign: 'center',
                    lineHeight: '1.4',
                    userSelect: 'text', // 允许文字选择
                    cursor: 'text' // 文字光标
                  }}
                >
                  <div style={{ 
                    color: '#8B867F', 
                    fontSize: '12px', 
                    marginBottom: '6px',
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 400,
                    userSelect: 'text'
                  }}>
                    {link.description}
                  </div>
                  <div style={{ 
                    color: '#E9EBDF', 
                    fontSize: '14px', 
                    fontWeight: '500',
                    fontFamily: 'Inter, sans-serif',
                    userSelect: 'text',
                    cursor: 'text'
                  }}>
                    {link.content}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SocialStrip;