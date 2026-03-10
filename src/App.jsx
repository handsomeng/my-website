import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Code, Palette } from 'lucide-react';
import { SiGithub, SiX, SiLinkedin } from 'react-icons/si';
import { Button, useIsMobile, useIsDesktop } from './design-system';
import { TokensDisplay } from './components/TokensDisplay';
import { ComponentsShowcase } from './components/ComponentsShowcase';
import { AnimationShowcase } from './components/AnimationShowcase';
import { IconsShowcase } from './components/IconsShowcase';
import { CodeShowcase } from './components/CodeShowcase';
import './App.css';

function App() {
  const isMobile = useIsMobile();
  const isDesktop = useIsDesktop();

  return (
    <div className="min-h-screen bg-[#151515] text-[#E9EBDF] font-inter">
      {/* 头部标题 */}
      <motion.header 
        className="text-center py-16 px-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="inline-flex items-center gap-3 mb-6"
        >
          <div className="p-3 bg-[#0E352C] rounded-xl">
            <Palette size={32} className="text-[#E9EBDF]" />
          </div>
          <div className="p-3 bg-[#433E38] rounded-xl">
            <Code size={32} className="text-[#E9EBDF]" />
          </div>
          <div className="p-3 bg-[#8B867F] rounded-xl">
            <Sparkles size={32} className="text-[#E9EBDF]" />
          </div>
        </motion.div>

        <h1 className="text-6xl font-light leading-tight tracking-tight mb-4">
          基于 Figma 设计稿的
          <br />
          <span className="text-[#CBCCC4]">设计系统预览</span>
        </h1>
        <p className="text-lg text-[#8B867F] max-w-2xl mx-auto mb-6">
          使用 Figma MCP 深度解析设计稿，提取 Design Tokens 并构建可复用组件库
        </p>
        
        <motion.div 
          className="flex items-center justify-center gap-6 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <div className="flex items-center gap-2 text-[#8B867F]">
            <span>响应式状态:</span>
            <span className="text-[#E9EBDF] font-medium">
              {isMobile ? '📱 移动端' : isDesktop ? '🖥️ 桌面端' : '📟 平板端'}
            </span>
          </div>
          
          <div className="flex items-center gap-2 text-[#8B867F]">
            <span>组件数量:</span>
            <span className="text-[#E9EBDF] font-medium">15+</span>
          </div>
          
          <div className="flex items-center gap-2 text-[#8B867F]">
            <span>动画效果:</span>
            <span className="text-[#E9EBDF] font-medium">✨ 活跃</span>
          </div>
        </motion.div>

        {/* 快速导航 */}
        <motion.div 
          className="flex flex-wrap justify-center gap-3 mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <Button 
            variant="accent" 
            size="sm"
            icon={<Palette size={16} />}
            onClick={() => document.getElementById('tokens').scrollIntoView({ behavior: 'smooth' })}
          >
            设计 Tokens
          </Button>
          <Button 
            variant="secondary" 
            size="sm"
            icon={<Code size={16} />}
            onClick={() => document.getElementById('components').scrollIntoView({ behavior: 'smooth' })}
          >
            UI 组件
          </Button>
          <Button 
            variant="ghost" 
            size="sm"
            icon={<Sparkles size={16} />}
            onClick={() => document.getElementById('animations').scrollIntoView({ behavior: 'smooth' })}
          >
            动画效果
          </Button>
          <Button 
            variant="ghost" 
            size="sm"
            icon={<Heart size={16} />}
            onClick={() => document.getElementById('icons').scrollIntoView({ behavior: 'smooth' })}
          >
            图标系统
          </Button>
          <Button 
            variant="secondary" 
            size="sm"
            icon={<Code size={16} />}
            onClick={() => document.getElementById('code').scrollIntoView({ behavior: 'smooth' })}
          >
            代码示例
          </Button>
        </motion.div>
      </motion.header>

      {/* 设计 Tokens 展示 */}
      <div id="tokens">
        <TokensDisplay />
      </div>

      {/* 组件展示 */}
      <div id="components">
        <ComponentsShowcase />
      </div>

      {/* 动画展示 */}
      <div id="animations">
        <AnimationShowcase />
      </div>

      {/* 图标展示 */}
      <div id="icons">
        <IconsShowcase />
      </div>

      {/* 代码示例 */}
      <div id="code">
        <CodeShowcase />
      </div>

      {/* 页脚 */}
      <motion.footer 
        className="text-center py-12 px-6 border-t border-[#433E38]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6 }}
          >
            <h3 className="text-xl font-light text-[#E9EBDF] mb-2">
              🎉 设计系统构建完成！
            </h3>
            <p className="text-[#CBCCC4] max-w-2xl mx-auto">
              基于 Figma MCP 深度解析设计稿，成功提取 Design Tokens 并构建了完整的可复用组件库。
              包含 15+ 组件、响应式设计、动画效果和完整的代码示例。
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
          >
            <div className="text-center p-4 bg-[#242424] rounded-lg border border-[#433E38]">
              <div className="text-2xl font-light text-[#E9EBDF]">15+</div>
              <div className="text-sm text-[#8B867F]">UI 组件</div>
            </div>
            <div className="text-center p-4 bg-[#242424] rounded-lg border border-[#433E38]">
              <div className="text-2xl font-light text-[#E9EBDF]">50+</div>
              <div className="text-sm text-[#8B867F]">设计 Tokens</div>
            </div>
            <div className="text-center p-4 bg-[#242424] rounded-lg border border-[#433E38]">
              <div className="text-2xl font-light text-[#E9EBDF]">100%</div>
              <div className="text-sm text-[#8B867F]">响应式</div>
            </div>
            <div className="text-center p-4 bg-[#242424] rounded-lg border border-[#433E38]">
              <div className="text-2xl font-light text-[#E9EBDF]">∞</div>
              <div className="text-sm text-[#8B867F]">可扩展</div>
            </div>
          </motion.div>

          <motion.div 
            className="flex justify-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
          >
            <Button variant="ghost" size="sm" icon={<SiGithub size={16} />}>
              查看源码
            </Button>
            <Button variant="ghost" size="sm" icon={<SiX size={16} />}>
              分享项目
            </Button>
            <Button variant="ghost" size="sm" icon={<SiLinkedin size={16} />}>
              联系作者
            </Button>
          </motion.div>

          <motion.div 
            className="text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2 }}
          >
            <p className="text-xs text-[#8B867F] mb-2">
              技术栈: Vite + React + TailwindCSS v4 + Framer Motion + Figma MCP
            </p>
            <p className="text-xs text-[#8B867F]">
              🎨 从设计到代码，一键生成完整设计系统
            </p>
          </motion.div>
        </div>
      </motion.footer>
    </div>
  );
}

export default App;
