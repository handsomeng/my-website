import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Code, FileText, Folder } from 'lucide-react';
import { Card, Button } from '../design-system';

export const CodeShowcase = () => {
  const [selectedExample, setSelectedExample] = useState('button');
  const [copiedCode, setCopiedCode] = useState(false);

  const codeExamples = {
    button: {
      title: 'Button 组件使用',
      description: '多种变体和状态的按钮组件',
      code: `import { Button } from './design-system';

// 基础用法
<Button variant="primary">Primary Button</Button>
<Button variant="secondary">Secondary Button</Button>
<Button variant="accent">Accent Button</Button>
<Button variant="ghost">Ghost Button</Button>

// 带图标
<Button variant="primary" icon={<Heart size={16} />}>
  With Icon
</Button>

// 不同尺寸
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>

// 状态
<Button loading>Loading...</Button>
<Button disabled>Disabled</Button>

// 全宽
<Button fullWidth>Full Width Button</Button>`
    },
    input: {
      title: 'Input 组件使用',
      description: '灵活的输入框组件',
      code: `import { Input } from './design-system';
import { Mail, User, Search } from 'lucide-react';

// 基础用法
<Input
  label="邮箱地址"
  placeholder="请输入邮箱"
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>

// 带图标
<Input
  label="用户名"
  placeholder="请输入用户名"
  icon={<User size={16} />}
  rightIcon={<Search size={16} />}
/>

// 状态和验证
<Input
  label="密码"
  type="password"
  state="error"
  errorMessage="密码长度至少8位"
  helpText="请输入安全的密码"
/>

// 不同尺寸
<Input size="sm" placeholder="Small" />
<Input size="md" placeholder="Medium" />
<Input size="lg" placeholder="Large" />`
    },
    card: {
      title: 'Card 组件使用',
      description: '灵活的卡片容器组件',
      code: `import { Card, CardHeader, CardContent, CardFooter } from './design-system';

// 基础用法
<Card title="卡片标题" subtitle="卡片副标题">
  <p>卡片内容</p>
</Card>

// 组合式用法
<Card>
  <CardHeader>
    <h3>自定义头部</h3>
  </CardHeader>
  <CardContent>
    <p>卡片主要内容</p>
  </CardContent>
  <CardFooter>
    <Button>操作按钮</Button>
  </CardFooter>
</Card>

// 变体和交互
<Card variant="elevated" hover interactive>
  <CardContent>
    <p>悬停查看效果</p>
  </CardContent>
</Card>

// 不同尺寸
<Card size="sm">小卡片</Card>
<Card size="md">中等卡片</Card>
<Card size="lg">大卡片</Card>`
    },
    tokens: {
      title: 'Design Tokens 使用',
      description: '设计令牌的使用方式',
      code: `import { tokens } from './design-system';

// 使用颜色 tokens
const styles = {
  backgroundColor: tokens.colors.primary.codGray,
  color: tokens.colors.primary.greenWhite,
  borderColor: tokens.colors.primary.armadillo
};

// 使用间距 tokens
const spacing = {
  padding: tokens.spacing.md,
  margin: tokens.spacing.lg,
  gap: tokens.spacing.sm
};

// 使用字体 tokens
const typography = {
  fontFamily: tokens.typography.fontFamily.primary,
  fontSize: tokens.typography.fontSize.lg,
  fontWeight: tokens.typography.fontWeight.light
};

// 在 CSS-in-JS 中使用
const StyledComponent = styled.div\`
  background: \${tokens.colors.semantic.background.primary};
  padding: \${tokens.spacing.md};
  font-size: \${tokens.typography.fontSize.base};
\`;`
    },
    hooks: {
      title: 'Hooks 使用',
      description: '响应式和实用 hooks',
      code: `import { useMediaQuery, useIsMobile, useIsDesktop } from './design-system';

function ResponsiveComponent() {
  // 使用预定义的响应式 hooks
  const isMobile = useIsMobile();
  const isDesktop = useIsDesktop();
  
  // 自定义媒体查询
  const isLargeScreen = useMediaQuery('(min-width: 1200px)');
  const isDarkMode = useMediaQuery('(prefers-color-scheme: dark)');
  
  return (
    <div>
      {isMobile && <MobileLayout />}
      {isDesktop && <DesktopLayout />}
      {isLargeScreen && <LargeScreenFeatures />}
    </div>
  );
}

// 自定义断点
const isTablet = useMediaQuery('(min-width: 768px) and (max-width: 1023px)');`
    },
    animation: {
      title: 'Framer Motion 动画',
      description: '动画组件的使用示例',
      code: `import { motion } from 'framer-motion';

// 基础动画
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  内容
</motion.div>

// 悬停动画
<motion.div
  whileHover={{ scale: 1.05, y: -2 }}
  whileTap={{ scale: 0.95 }}
  transition={{ type: "spring", stiffness: 400 }}
>
  交互元素
</motion.div>

// 交错动画
<motion.div
  variants={{
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }}
  initial="hidden"
  animate="visible"
>
  {items.map(item => (
    <motion.div
      key={item.id}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
      }}
    >
      {item.content}
    </motion.div>
  ))}
</motion.div>`
    }
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(codeExamples[selectedExample].code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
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
        transition={{ delay: 0.2 }}
      >
        📝 代码示例
      </motion.h2>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 示例选择器 */}
        <div className="lg:col-span-1">
          <Card title="代码示例" subtitle="选择查看不同组件的用法">
            <div className="space-y-2">
              {Object.entries(codeExamples).map(([key, example]) => (
                <button
                  key={key}
                  onClick={() => setSelectedExample(key)}
                  className={`w-full text-left p-3 rounded-lg transition-all duration-200 ${
                    selectedExample === key
                      ? 'bg-[#0E352C] text-[#E9EBDF] border border-[#433E38]'
                      : 'hover:bg-[#151515] text-[#CBCCC4] border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Code size={14} />
                    <span className="text-sm font-medium">{example.title}</span>
                  </div>
                  <div className="text-xs text-[#8B867F]">{example.description}</div>
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* 代码展示区 */}
        <div className="lg:col-span-3">
          <Card>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-light text-[#E9EBDF]">
                  {codeExamples[selectedExample].title}
                </h3>
                <p className="text-sm text-[#8B867F]">
                  {codeExamples[selectedExample].description}
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                icon={copiedCode ? <Check size={16} /> : <Copy size={16} />}
                onClick={handleCopyCode}
              >
                {copiedCode ? '已复制' : '复制代码'}
              </Button>
            </div>

            <div className="relative">
              <pre className="bg-[#151515] border border-[#433E38] rounded-lg p-4 overflow-x-auto">
                <code className="text-sm text-[#E9EBDF] font-mono leading-relaxed">
                  {codeExamples[selectedExample].code}
                </code>
              </pre>
            </div>
          </Card>

          {/* 快速开始指南 */}
          <Card title="快速开始" subtitle="如何在项目中使用设计系统" className="mt-6">
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium text-[#E9EBDF] mb-2 flex items-center gap-2">
                  <Folder size={16} />
                  1. 导入设计系统
                </h4>
                <pre className="bg-[#151515] border border-[#433E38] rounded p-3 text-sm">
                  <code className="text-[#CBCCC4]">
{`// 导入单个组件
import { Button, Input, Card } from './design-system';

// 导入 tokens
import { tokens } from './design-system';

// 导入 hooks
import { useIsMobile } from './design-system';`}
                  </code>
                </pre>
              </div>

              <div>
                <h4 className="text-sm font-medium text-[#E9EBDF] mb-2 flex items-center gap-2">
                  <FileText size={16} />
                  2. 项目结构
                </h4>
                <pre className="bg-[#151515] border border-[#433E38] rounded p-3 text-sm">
                  <code className="text-[#8B867F]">
{`src/
├── design-system/
│   ├── components/    # UI 组件
│   ├── tokens/        # 设计令牌
│   ├── hooks/         # 实用 hooks
│   └── index.js       # 统一导出
└── components/        # 业务组件`}
                  </code>
                </pre>
              </div>

              <div>
                <h4 className="text-sm font-medium text-[#E9EBDF] mb-2">
                  3. 最佳实践
                </h4>
                <ul className="text-sm text-[#8B867F] space-y-1 ml-4">
                  <li>• 优先使用设计系统中的组件和 tokens</li>
                  <li>• 保持组件的一致性和可复用性</li>
                  <li>• 利用 TypeScript 获得更好的开发体验</li>
                  <li>• 遵循响应式设计原则</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default CodeShowcase;
