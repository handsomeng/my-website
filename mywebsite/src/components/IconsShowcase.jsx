import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Heart, Star, Sparkles, Zap, Code, Palette, Settings, User, Mail, Search, 
  Eye, EyeOff, Copy, Check, Github, Linkedin, Twitter, ArrowUp, Download,
  Play, Pause, Volume2, VolumeX, Sun, Moon, Menu, X, Plus, Minus,
  ChevronLeft, ChevronRight, Home, Bookmark, Bell, MessageCircle
} from 'lucide-react';
import { SiGithub, SiX, SiLinkedin, SiReact, SiFigma, SiTailwindcss, SiFramer } from 'react-icons/si';
import { Card, Button } from '../design-system';

export const IconsShowcase = () => {
  const [selectedCategory, setSelectedCategory] = useState('lucide');
  const [copiedIcon, setCopiedIcon] = useState(null);

  const iconCategories = {
    lucide: {
      name: 'Lucide React',
      description: '现代简洁的图标库',
      icons: [
        { name: 'Heart', icon: <Heart size={24} />, code: '<Heart size={24} />' },
        { name: 'Star', icon: <Star size={24} />, code: '<Star size={24} />' },
        { name: 'Sparkles', icon: <Sparkles size={24} />, code: '<Sparkles size={24} />' },
        { name: 'Zap', icon: <Zap size={24} />, code: '<Zap size={24} />' },
        { name: 'Code', icon: <Code size={24} />, code: '<Code size={24} />' },
        { name: 'Palette', icon: <Palette size={24} />, code: '<Palette size={24} />' },
        { name: 'Settings', icon: <Settings size={24} />, code: '<Settings size={24} />' },
        { name: 'User', icon: <User size={24} />, code: '<User size={24} />' },
        { name: 'Mail', icon: <Mail size={24} />, code: '<Mail size={24} />' },
        { name: 'Search', icon: <Search size={24} />, code: '<Search size={24} />' },
        { name: 'Eye', icon: <Eye size={24} />, code: '<Eye size={24} />' },
        { name: 'Copy', icon: <Copy size={24} />, code: '<Copy size={24} />' },
        { name: 'Home', icon: <Home size={24} />, code: '<Home size={24} />' },
        { name: 'Bell', icon: <Bell size={24} />, code: '<Bell size={24} />' },
        { name: 'MessageCircle', icon: <MessageCircle size={24} />, code: '<MessageCircle size={24} />' },
        { name: 'Plus', icon: <Plus size={24} />, code: '<Plus size={24} />' }
      ]
    },
    social: {
      name: 'Social Icons',
      description: '社交媒体和品牌图标',
      icons: [
        { name: 'SiGithub', icon: <SiGithub size={24} />, code: '<SiGithub size={24} />' },
        { name: 'SiX', icon: <SiX size={24} />, code: '<SiX size={24} />' },
        { name: 'SiLinkedin', icon: <SiLinkedin size={24} />, code: '<SiLinkedin size={24} />' },
        { name: 'SiReact', icon: <SiReact size={24} />, code: '<SiReact size={24} />' },
        { name: 'SiFigma', icon: <SiFigma size={24} />, code: '<SiFigma size={24} />' },
        { name: 'SiTailwindcss', icon: <SiTailwindcss size={24} />, code: '<SiTailwindcss size={24} />' },
        { name: 'SiFramer', icon: <SiFramer size={24} />, code: '<SiFramer size={24} />' }
      ]
    },
    ui: {
      name: 'UI Controls',
      description: '界面控制和导航图标',
      icons: [
        { name: 'Menu', icon: <Menu size={24} />, code: '<Menu size={24} />' },
        { name: 'X', icon: <X size={24} />, code: '<X size={24} />' },
        { name: 'ChevronLeft', icon: <ChevronLeft size={24} />, code: '<ChevronLeft size={24} />' },
        { name: 'ChevronRight', icon: <ChevronRight size={24} />, code: '<ChevronRight size={24} />' },
        { name: 'ArrowUp', icon: <ArrowUp size={24} />, code: '<ArrowUp size={24} />' },
        { name: 'Download', icon: <Download size={24} />, code: '<Download size={24} />' },
        { name: 'Play', icon: <Play size={24} />, code: '<Play size={24} />' },
        { name: 'Pause', icon: <Pause size={24} />, code: '<Pause size={24} />' },
        { name: 'Volume2', icon: <Volume2 size={24} />, code: '<Volume2 size={24} />' },
        { name: 'VolumeX', icon: <VolumeX size={24} />, code: '<VolumeX size={24} />' },
        { name: 'Sun', icon: <Sun size={24} />, code: '<Sun size={24} />' },
        { name: 'Moon', icon: <Moon size={24} />, code: '<Moon size={24} />' }
      ]
    }
  };

  const handleCopyCode = async (code, iconName) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedIcon(iconName);
      setTimeout(() => setCopiedIcon(null), 2000);
    } catch (err) {
      console.log('复制失败:', err);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-6 mb-16">
      <motion.h2 
        className="text-3xl font-light mb-8 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        🎯 图标系统
      </motion.h2>

      {/* 分类选择 */}
      <div className="flex justify-center gap-4 mb-8">
        {Object.entries(iconCategories).map(([key, category]) => (
          <Button
            key={key}
            variant={selectedCategory === key ? 'accent' : 'ghost'}
            size="sm"
            onClick={() => setSelectedCategory(key)}
          >
            {category.name}
          </Button>
        ))}
      </div>

      {/* 当前分类信息 */}
      <motion.div 
        className="text-center mb-8"
        key={selectedCategory}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h3 className="text-xl font-light text-[#E9EBDF] mb-2">
          {iconCategories[selectedCategory].name}
        </h3>
        <p className="text-[#8B867F]">
          {iconCategories[selectedCategory].description}
        </p>
      </motion.div>

      {/* 图标网格 */}
      <Card>
        <motion.div 
          className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4"
          key={selectedCategory}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          {iconCategories[selectedCategory].icons.map((iconItem, index) => (
            <motion.div
              key={iconItem.name}
              className="group relative"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
            >
              <button
                className="w-full aspect-square flex flex-col items-center justify-center p-3 rounded-lg bg-[#151515] border border-[#433E38] hover:border-[#E9EBDF] hover:bg-[#242424] transition-all duration-200 group-hover:scale-105"
                onClick={() => handleCopyCode(iconItem.code, iconItem.name)}
                title={`点击复制 ${iconItem.name} 代码`}
              >
                <div className="text-[#E9EBDF] mb-2 group-hover:text-[#CBCCC4] transition-colors">
                  {iconItem.icon}
                </div>
                <div className="text-xs text-[#8B867F] text-center leading-tight">
                  {iconItem.name}
                </div>
                
                {/* 复制确认 */}
                <motion.div
                  className="absolute -top-2 -right-2"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ 
                    scale: copiedIcon === iconItem.name ? 1 : 0,
                    opacity: copiedIcon === iconItem.name ? 1 : 0
                  }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                >
                  <div className="bg-[#0E352C] text-[#E9EBDF] rounded-full p-1">
                    <Check size={12} />
                  </div>
                </motion.div>
              </button>
            </motion.div>
          ))}
        </motion.div>

        {/* 使用说明 */}
        <div className="mt-8 p-4 bg-[#151515] rounded-lg border border-[#433E38]">
          <h4 className="text-sm font-medium text-[#E9EBDF] mb-2">使用方法:</h4>
          <div className="space-y-2 text-sm text-[#8B867F]">
            <div>• 点击图标即可复制对应的 JSX 代码</div>
            <div>• Lucide React: <code className="text-[#CBCCC4] bg-[#242424] px-1 rounded">import &#123; Heart &#125; from 'lucide-react'</code></div>
            <div>• React Icons: <code className="text-[#CBCCC4] bg-[#242424] px-1 rounded">import &#123; SiGithub &#125; from 'react-icons/si'</code></div>
            <div>• 所有图标都支持 size、color 等属性定制</div>
          </div>
        </div>
      </Card>

      {/* 图标统计 */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        {Object.entries(iconCategories).map(([key, category]) => (
          <Card key={key} size="sm" hover>
            <div className="text-center">
              <div className="text-2xl font-light text-[#E9EBDF] mb-1">
                {category.icons.length}
              </div>
              <div className="text-sm text-[#CBCCC4] mb-1">
                {category.name}
              </div>
              <div className="text-xs text-[#8B867F]">
                可用图标
              </div>
            </div>
          </Card>
        ))}
      </motion.div>
    </section>
  );
};

export default IconsShowcase;
