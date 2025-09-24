import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Github, Twitter, Linkedin, Mail, Search, User, Settings } from 'lucide-react';
import { SiGithub, SiX, SiLinkedin } from 'react-icons/si';
import { Button, Input, Card, CardHeader, CardContent, CardFooter, tokens, useIsMobile, useIsDesktop } from './design-system';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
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
        <h1 className="text-6xl font-light leading-tight tracking-tight mb-4">
          基于 Figma 设计稿的
          <br />
          <span className="text-[#CBCCC4]">设计系统预览</span>
        </h1>
        <p className="text-lg text-[#8B867F] max-w-2xl mx-auto">
          使用 Figma MCP 深度解析设计稿，提取 Design Tokens 并构建可复用组件库
        </p>
        <div className="flex items-center justify-center gap-2 mt-4 text-sm text-[#8B867F]">
          <span>响应式状态:</span>
          <span className="text-[#E9EBDF]">
            {isMobile ? '📱 移动端' : isDesktop ? '🖥️ 桌面端' : '📟 平板端'}
          </span>
        </div>
      </motion.header>

      {/* 设计 Tokens 展示 */}
      <section className="max-w-7xl mx-auto px-6 mb-16">
        <motion.h2 
          className="text-3xl font-light mb-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          🎨 设计 Tokens
        </motion.h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 颜色系统 */}
          <Card title="颜色系统" subtitle="从 Figma 提取的色彩方案">
            <div className="space-y-3">
              {Object.entries(tokens.colors.primary).map(([name, color]) => (
                <div key={name} className="flex items-center gap-3">
                  <div 
                    className="w-8 h-8 rounded border border-[#433E38]"
                    style={{ backgroundColor: color }}
                  />
                  <div>
                    <div className="text-sm font-medium">{name}</div>
                    <div className="text-xs text-[#8B867F]">{color}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* 间距系统 */}
          <Card title="间距系统" subtitle="统一的空间规范">
            <div className="space-y-3">
              {Object.entries(tokens.spacing).map(([name, size]) => (
                <div key={name} className="flex items-center gap-3">
                  <div 
                    className="bg-[#0E352C] rounded"
                    style={{ width: size, height: '16px' }}
                  />
                  <div>
                    <div className="text-sm font-medium">{name}</div>
                    <div className="text-xs text-[#8B867F]">{size}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* 字体系统 */}
          <Card title="字体系统" subtitle="层次化的文字规范">
            <div className="space-y-3">
              {Object.entries(tokens.typography.fontSize).map(([name, size]) => (
                <div key={name} className="space-y-1">
                  <div 
                    className="font-light"
                    style={{ fontSize: size }}
                  >
                    字体样式 {name}
                  </div>
                  <div className="text-xs text-[#8B867F]">{size}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* 组件展示 */}
      <section className="max-w-7xl mx-auto px-6 mb-16">
        <motion.h2 
          className="text-3xl font-light mb-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          🧩 UI 组件库
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 按钮组件 */}
          <Card title="Button 组件" subtitle="支持多种变体和状态">
            <div className="space-y-4">
              <div className="flex flex-wrap gap-3">
                <Button variant="primary" onClick={() => setCount(count + 1)}>
                  Primary ({count})
                </Button>
                <Button variant="secondary" icon={<Heart size={16} />}>
                  Secondary
                </Button>
                <Button variant="accent" size="sm">
                  Accent Small
                </Button>
                <Button variant="ghost" size="lg">
                  Ghost Large
                </Button>
              </div>
              <div className="flex gap-3">
                <Button loading>Loading</Button>
                <Button disabled>Disabled</Button>
              </div>
            </div>
          </Card>

          {/* 输入框组件 */}
          <Card title="Input 组件" subtitle="表单输入控件">
            <div className="space-y-4">
              <Input
                label="邮箱地址"
                placeholder="请输入邮箱"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={<Mail size={16} />}
              />
              <Input
                label="用户名"
                placeholder="请输入用户名"
                value={name}
                onChange={(e) => setName(e.target.value)}
                icon={<User size={16} />}
                state={name.length > 0 ? 'success' : 'default'}
                helpText="用户名用于登录系统"
              />
              <Input
                placeholder="搜索..."
                icon={<Search size={16} />}
                rightIcon={<Settings size={16} />}
                size="sm"
              />
            </div>
          </Card>
        </div>
      </section>

      {/* 动画展示 */}
      <section className="max-w-7xl mx-auto px-6 mb-16">
        <motion.h2 
          className="text-3xl font-light mb-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          ✨ Framer Motion 动画
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((item) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + item * 0.2 }}
            >
              <Card 
                hover 
                interactive
                title={`动画卡片 ${item}`}
                subtitle="悬停查看交互效果"
              >
                <p className="text-sm text-[#CBCCC4]">
                  这是一个带有滑入动画和悬停效果的卡片组件。点击查看更多交互。
                </p>
                <div className="mt-4">
                  <Button variant="accent" size="sm" fullWidth>
                    了解更多
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 图标展示 */}
      <section className="max-w-7xl mx-auto px-6 mb-16">
        <motion.h2 
          className="text-3xl font-light mb-8 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          🎯 图标系统
        </motion.h2>

        <Card title="图标库集成" subtitle="Phosphor React + React Icons">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center space-y-2">
              <div className="text-2xl"><Heart /></div>
              <div className="text-sm">Lucide React</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-2xl"><SiGithub /></div>
              <div className="text-sm">React Icons</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-2xl"><User /></div>
              <div className="text-sm">System Icons</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-2xl"><Settings /></div>
              <div className="text-sm">UI Icons</div>
            </div>
          </div>
        </Card>
      </section>

      {/* 页脚 */}
      <motion.footer 
        className="text-center py-12 px-6 border-t border-[#433E38]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        <div className="space-y-4">
          <p className="text-[#CBCCC4]">
            设计系统构建完成！基于 Figma 设计稿深度解析
          </p>
          <div className="flex justify-center gap-4">
            <Button variant="ghost" size="sm" icon={<SiGithub size={16} />}>
              GitHub
            </Button>
            <Button variant="ghost" size="sm" icon={<SiX size={16} />}>
              Twitter
            </Button>
            <Button variant="ghost" size="sm" icon={<SiLinkedin size={16} />}>
              LinkedIn
            </Button>
          </div>
          <p className="text-xs text-[#8B867F]">
            Powered by Vite + React + TailwindCSS + Framer Motion
          </p>
        </div>
      </motion.footer>
    </div>
  );
}

export default App;
