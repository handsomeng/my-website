import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Mail, Search, User, Settings, Eye, EyeOff, Copy, Check } from 'lucide-react';
import { Button, Input, Card, CardHeader, CardContent, CardFooter } from '../design-system';

export const ComponentsShowcase = () => {
  const [count, setCount] = useState(0);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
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
        transition={{ delay: 0.4 }}
      >
        🧩 UI 组件库
      </motion.h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* 按钮组件展示 */}
        <Card title="Button 组件" subtitle="支持多种变体、大小和状态" hover>
          <div className="space-y-6">
            {/* 基础变体 */}
            <div>
              <h4 className="text-sm font-medium text-[#E9EBDF] mb-3">变体样式</h4>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary" onClick={() => setCount(count + 1)}>
                  Primary ({count})
                </Button>
                <Button variant="secondary" icon={<Heart size={16} />}>
                  Secondary
                </Button>
                <Button variant="accent" size="sm">
                  Accent
                </Button>
                <Button variant="ghost" size="lg">
                  Ghost
                </Button>
              </div>
            </div>

            {/* 状态展示 */}
            <div>
              <h4 className="text-sm font-medium text-[#E9EBDF] mb-3">状态展示</h4>
              <div className="flex flex-wrap gap-3">
                <Button loading>Loading</Button>
                <Button disabled>Disabled</Button>
                <Button variant="accent" icon={<Copy size={16} />}>
                  With Icon
                </Button>
              </div>
            </div>

            {/* 尺寸展示 */}
            <div>
              <h4 className="text-sm font-medium text-[#E9EBDF] mb-3">尺寸选项</h4>
              <div className="flex items-end gap-3">
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
              </div>
            </div>

            {/* 全宽按钮 */}
            <div>
              <h4 className="text-sm font-medium text-[#E9EBDF] mb-3">全宽按钮</h4>
              <Button variant="primary" fullWidth>
                Full Width Button
              </Button>
            </div>
          </div>
        </Card>

        {/* 输入框组件展示 */}
        <Card title="Input 组件" subtitle="灵活的表单输入控件" hover>
          <div className="space-y-4">
            {/* 基础输入框 */}
            <Input
              label="邮箱地址"
              placeholder="请输入邮箱"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<Mail size={16} />}
              helpText="我们不会分享您的邮箱地址"
            />

            {/* 带验证的输入框 */}
            <Input
              label="用户名"
              placeholder="请输入用户名"
              value={name}
              onChange={(e) => setName(e.target.value)}
              icon={<User size={16} />}
              state={name.length > 0 ? (name.length >= 3 ? 'success' : 'error') : 'default'}
              errorMessage={name.length > 0 && name.length < 3 ? '用户名至少需要3个字符' : ''}
              helpText={name.length === 0 ? '用户名用于登录系统' : ''}
            />

            {/* 密码输入框 */}
            <Input
              label="密码"
              placeholder="请输入密码"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={<Settings size={16} />}
              rightIcon={
                <button 
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-[#8B867F] hover:text-[#E9EBDF] transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              }
            />

            {/* 搜索框 */}
            <Input
              placeholder="搜索内容..."
              icon={<Search size={16} />}
              rightIcon={
                <button 
                  onClick={() => handleCopy('搜索示例')}
                  className="text-[#8B867F] hover:text-[#E9EBDF] transition-colors"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </button>
              }
              size="sm"
            />

            {/* 不同尺寸 */}
            <div className="space-y-2">
              <div className="text-sm font-medium text-[#E9EBDF]">尺寸选项</div>
              <div className="space-y-2">
                <Input placeholder="Small size" size="sm" />
                <Input placeholder="Medium size (default)" size="md" />
                <Input placeholder="Large size" size="lg" />
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* 卡片组件展示 */}
      <div className="mt-8">
        <Card title="Card 组件展示" subtitle="灵活的容器组件，支持多种配置">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 基础卡片 */}
            <Card variant="default" size="sm">
              <CardContent>
                <h4 className="text-lg font-light mb-2">基础卡片</h4>
                <p className="text-sm text-[#CBCCC4]">这是一个基础的卡片组件，适用于大多数场景。</p>
              </CardContent>
            </Card>

            {/* 悬停卡片 */}
            <Card variant="elevated" hover interactive>
              <CardContent>
                <h4 className="text-lg font-light mb-2">交互卡片</h4>
                <p className="text-sm text-[#CBCCC4]">悬停查看交互效果，支持点击和动画。</p>
              </CardContent>
              <CardFooter>
                <Button size="sm" variant="accent" fullWidth>
                  了解更多
                </Button>
              </CardFooter>
            </Card>

            {/* 边框卡片 */}
            <Card variant="outlined">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Settings size={20} />
                  <h4 className="text-lg font-light">设置卡片</h4>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-[#CBCCC4]">带有头部图标的卡片组件。</p>
              </CardContent>
            </Card>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default ComponentsShowcase;
