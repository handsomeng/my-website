import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageCircle, 
  Mail, 
  Zap,
  Phone
} from 'lucide-react';

/**
 * FloatingSocial - 右侧悬浮联系方式
 * 固定在页面右侧，提供快速联系功能
 */
export const FloatingSocial = ({ 
  socialLinks = [],
  className = ""
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [hoveredQrCode, setHoveredQrCode] = useState(null); // 当前悬浮显示的二维码

  // 默认联系方式数据
  const defaultSocialLinks = [
    {
      name: '公众号',
      content: '蒙在鼓里',
      icon: 'MessageCircle',
      description: '关注我的公众号',
      qrCode: '/images/qrcodes/wechat-public.png'
    },
    {
      name: '微信',
      content: 'DamonWang1993',
      icon: 'Phone',
      description: '添加微信好友',
      qrCode: '/images/qrcodes/wechat-friend.png'
    },
    {
      name: '即刻',
      content: 'HandsoMeng',
      icon: 'Zap',
      description: '即刻 App 关注我'
    },
    {
      name: '邮箱',
      content: 'martinwm2011@hotmail.com',
      icon: 'Mail',
      description: '发送邮件联系'
    }
  ];

  const linksToShow = socialLinks.length > 0 ? socialLinks : defaultSocialLinks;

  // 处理联系方式点击
  const handleContactClick = (link) => {
    if (link.name === '邮箱' || link.icon === 'Mail') {
      // 邮箱：调起邮件客户端
      const subject = encodeURIComponent('来自个人网站的联系');
      const body = encodeURIComponent('您好，我通过您的个人网站联系您。\n\n');
      window.location.href = `mailto:${link.content}?subject=${subject}&body=${body}`;
    } else {
      // 其他联系方式：复制到剪贴板
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(link.content).then(() => {
          console.log('已复制到剪贴板:', link.content);
        }).catch(() => {
          console.log('复制失败，请手动复制:', link.content);
        });
      }
    }
  };

  // 渲染图标
  const renderIcon = (iconName, size = 20) => {
    const iconMap = {
      MessageCircle: <MessageCircle size={size} />,
      Phone: <Phone size={size} />,
      Zap: <Zap size={size} />,
      Mail: <Mail size={size} />
    };
    return iconMap[iconName] || iconName;
  };

  const containerVariants = {
    collapsed: {
      width: 60,
      transition: { duration: 0.2, ease: "easeInOut" }
    },
    expanded: {
      width: 280,
      transition: { duration: 0.25, ease: "easeOut" }
    }
  };

  const contentVariants = {
    hidden: { 
      opacity: 0, 
      x: 20,
      transition: { duration: 0.15 }
    },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.2, delay: 0.05 }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      x: 20, 
      scale: 0.8 
    },
    visible: (index) => ({
      opacity: 1, 
      x: 0, 
      scale: 1,
      transition: { 
        delay: index * 0.05 + 0.2,
        duration: 0.3,
        type: "spring",
        stiffness: 300,
        damping: 20
      }
    })
  };

  return (
    <>
      <motion.div
        className={`fixed right-6 top-1/2 -translate-y-1/2 z-40 ${className}`}
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
      >
      <motion.div
        className="bg-[#242424]/95 backdrop-blur-md border border-[#433E38] rounded-2xl shadow-2xl overflow-hidden"
        variants={containerVariants}
        animate={isExpanded ? "expanded" : "collapsed"}
      >
        <div className="p-4">
          {/* 标题 - 始终显示 */}
          <div className="text-center mb-4">
            <motion.h3
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 400,
                fontSize: '11px',
                lineHeight: 1.3,
                letterSpacing: '0.01em',
                color: '#8B867F',
                textTransform: 'uppercase'
              }}
            >
              与我连接
            </motion.h3>
          </div>

          {/* 联系方式列表 */}
          <div className="space-y-3">
            {isExpanded ? (
              // 展开状态 - 显示完整信息
              <AnimatePresence>
                {linksToShow.map((link, index) => (
                  <motion.div
                    key={link.name}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#433E38]/20 transition-colors cursor-pointer group relative"
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    custom={index}
                    whileHover={{ x: 4, scale: 1.02 }}
                    onClick={() => handleContactClick(link)}
                    onMouseEnter={() => {
                      if (link.qrCode) {
                        setHoveredQrCode(link.qrCode);
                      }
                    }}
                    onMouseLeave={() => {
                      setHoveredQrCode(null);
                    }}
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#151515] flex items-center justify-center flex-shrink-0">
                      {renderIcon(link.icon, 16)}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontWeight: 400,
                          fontSize: '12px',
                          lineHeight: 1.3,
                          letterSpacing: '0.01em',
                          color: '#8B867F',
                          marginBottom: '2px'
                        }}
                      >
                        {link.description}
                      </div>
                      <div
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontWeight: 500,
                          fontSize: '13px',
                          lineHeight: 1.2,
                          letterSpacing: '0.01em',
                          color: '#E9EBDF'
                        }}
                        className="truncate group-hover:text-[#0E352C] transition-colors"
                      >
                        {link.content}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            ) : (
              // 收缩状态 - 只显示图标
              <div className="space-y-2">
                {linksToShow.slice(0, 4).map((link, index) => (
                  <motion.div
                    key={link.name}
                    className="w-8 h-8 rounded-lg bg-[#151515] flex items-center justify-center cursor-pointer hover:bg-[#0E352C] transition-colors group"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ 
                      opacity: 1, 
                      scale: 1,
                      transition: { 
                        delay: index * 0.1 + 0.5,
                        type: "spring",
                        stiffness: 300
                      }
                    }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    title={link.description}
                    onClick={() => handleContactClick(link)}
                    onMouseEnter={() => {
                      if (link.qrCode) {
                        setHoveredQrCode(link.qrCode);
                      }
                    }}
                    onMouseLeave={() => {
                      setHoveredQrCode(null);
                    }}
                  >
                    {renderIcon(link.icon, 14)}
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* 底部装饰 */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                className="mt-4 pt-3 border-t border-[#433E38]/50"
                variants={contentVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
              >
                <div className="text-center">
                  <p
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 400,
                      fontSize: '11px',
                      lineHeight: 1.4,
                      letterSpacing: '0.01em',
                      color: '#8B867F'
                    }}
                  >
                    通常在 24 小时内回复
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
      </motion.div>

      {/* 二维码悬浮显示 - 遵循设计系统 */}
      <AnimatePresence>
        {hoveredQrCode && (
          <motion.div
            className="fixed right-80 top-1/2 -translate-y-1/2 z-50"
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.9 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <motion.div 
              className="bg-[#242424] border border-[#433E38] rounded-2xl shadow-2xl overflow-hidden backdrop-blur-md"
              style={{
                boxShadow: '0 25px 50px rgba(0,0,0,0.4), 0 0 0 1px rgba(233, 235, 223, 0.1)'
              }}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              {/* 二维码图片区域 */}
              <div className="p-4 bg-[#151515] border-b border-[#433E38]">
                <div className="bg-white rounded-xl p-2 shadow-inner">
                  <img 
                    src={hoveredQrCode}
                    alt="扫描二维码"
                    className="w-40 h-40 object-cover rounded-lg"
                    style={{
                      imageRendering: 'crisp-edges'
                    }}
                  />
                </div>
              </div>
              
              {/* 提示文字区域 */}
              <div className="p-4">
                <p 
                  className="text-center mb-2"
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 400,
                    fontSize: '13px',
                    lineHeight: 1.3,
                    letterSpacing: '0.01em',
                    color: '#E9EBDF'
                  }}
                >
                  扫描二维码添加
                </p>
                <p 
                  className="text-center"
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 400,
                    fontSize: '11px',
                    lineHeight: 1.3,
                    letterSpacing: '0.01em',
                    color: '#8B867F',
                    textTransform: 'uppercase'
                  }}
                >
                  QR Code
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default FloatingSocial;
