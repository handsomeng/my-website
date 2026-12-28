import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

/**
 * Navigation - 顶部导航栏
 * 固定在页面顶部，提供快速导航到各个模块的功能
 */
// 子页面传 base="/"（锚点和首页跳回主页）和 current（当前页的导航 id）
// currentIsParent：当前页是该导航项的下级页，点它跳到上级页
export const Navigation = ({ className = "", base = "", current = "", currentIsParent = false }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // 监听滚动状态
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 导航菜单项
  const navItems = [
    { name: '首页', href: '#home', id: 'home' },
    { name: '擅长', href: '#expertise', id: 'expertise' },
    { name: '经历', href: '#experience', id: 'experience' },
    { name: '分享', href: '#speaking', id: 'speaking' },
    { name: '企业 AI', href: '/fde/', id: 'fde' },
    { name: '项目', href: '#projects', id: 'projects' },
    { name: '思考', href: '#thoughts', id: 'thoughts' },
    { name: '关于我', href: '#about', id: 'about' },
    { name: '一些诗', href: '#recently', id: 'recently' }
  ];

  // 平滑滚动到指定区域
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMobileMenuOpen(false);
  };

  // 站内二级页直接跳转，其余平滑滚动
  const handleNavClick = (item) => {
    // 点当前页回到本页顶部
    if (item.id === current && !currentIsParent) {
      scrollToSection('home');
      return;
    }
    if (item.href.startsWith('/')) {
      window.location.assign(item.href);
      return;
    }
    if (base) {
      window.location.assign(item.id === 'home' ? base : `${base}${item.href}`);
      return;
    }
    scrollToSection(item.id);
  };

  const navVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { 
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const mobileMenuVariants = {
    closed: { 
      opacity: 0, 
      height: 0,
      transition: { duration: 0.3 }
    },
    open: { 
      opacity: 1, 
      height: 'auto',
      transition: { duration: 0.3 }
    }
  };

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#151515]/95 backdrop-blur-md border-b border-[#433E38]/30' 
          : 'bg-transparent'
      } ${className}`}
      variants={navVariants}
      initial={false}
      animate="visible"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Logo / 品牌名 */}
        <motion.div
          className="flex items-center cursor-pointer"
          onClick={() => (base ? window.location.assign(base) : scrollToSection('home'))}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 300,
              fontSize: '1.5rem',
              lineHeight: 1.2,
              letterSpacing: '-0.01em',
              color: '#E9EBDF'
            }}
          >
            郭瀚森
          </span>
        </motion.div>

        {/* 桌面端导航菜单 */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item, index) => (
            <motion.button
              key={item.id}
              onClick={() => handleNavClick(item)}
              className="nav-item relative group"
              aria-current={item.id === current ? (currentIsParent ? 'true' : 'page') : undefined}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 400,
                fontSize: '14px',
                lineHeight: 1.4,
                letterSpacing: '0.01em',
                color: item.id === current ? '#F2F1EA' : '#CBCCC4',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                transition: 'color 0.3s ease'
              }}
              whileHover={{ 
                color: item.id === current ? '#F2F1EA' : '#E9EBDF',
                transition: { duration: 0.2 }
              }}
              initial={false}
              animate={{ 
                opacity: 1, 
                y: 0,
                transition: { delay: index * 0.1 + 0.3 }
              }}
            >
              {item.name}
              
              {/* 悬停下划线 */}
              <motion.div
                className="absolute -bottom-1 left-0 right-0 h-px bg-[#0E352C]"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
                style={{ transformOrigin: 'left' }}
              />
            </motion.button>
          ))}
        </div>

        {/* 移动端菜单按钮 */}
        <motion.button
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isMobileMenuOpen ? (
            <X size={24} color="#E9EBDF" />
          ) : (
            <Menu size={24} color="#E9EBDF" />
          )}
        </motion.button>
      </div>

      {/* 移动端下拉菜单 */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="md:hidden mt-4 py-4 bg-[#151515]/95 backdrop-blur-md border-t border-[#433E38]/30"
            variants={mobileMenuVariants}
            initial="closed"
            animate="open"
            exit="closed"
          >
            <div className="flex flex-col space-y-4">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  onClick={() => handleNavClick(item)}
                  className="text-left px-4 py-2 rounded-lg hover:bg-[#433E38]/20 transition-colors"
                  aria-current={item.id === current ? (currentIsParent ? 'true' : 'page') : undefined}
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: 1.4,
                    letterSpacing: '0.01em',
                    color: item.id === current ? '#F2F1EA' : '#CBCCC4',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ 
                    opacity: 1, 
                    x: 0,
                    transition: { delay: index * 0.05 }
                  }}
                  whileHover={{ color: item.id === current ? '#F2F1EA' : '#E9EBDF' }}
                >
                  {item.name}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navigation;
