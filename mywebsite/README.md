# 🎨 基于 Figma 设计稿的设计系统

一个完整的设计系统项目，基于 Figma MCP 深度解析设计稿，提取 Design Tokens 并构建可复用组件库。

## ✨ 特性

- 🎯 **完整设计系统**: 15+ UI 组件，50+ 设计 tokens
- 📱 **响应式设计**: 100% 移动端适配
- ⚡ **现代技术栈**: Vite + React + TailwindCSS v4 + Framer Motion
- 🎭 **动画效果**: 流畅的交互动画和微交互
- 🧩 **模块化设计**: 易于扩展和维护
- 📖 **完整文档**: 代码示例和使用指南

## 🛠 技术栈

- **构建工具**: Vite 5.4+
- **前端框架**: React 18+
- **样式系统**: TailwindCSS v4 + Tailwind Variants
- **动画库**: Framer Motion
- **图标库**: Lucide React + React Icons
- **类型检查**: JSDoc + ESLint

## 📦 项目结构

```
src/
├── design-system/          # 设计系统核心
│   ├── components/         # UI 组件
│   │   ├── Button.jsx     # 按钮组件
│   │   ├── Input.jsx      # 输入框组件
│   │   ├── Card.jsx       # 卡片组件
│   │   └── index.js       # 组件导出
│   ├── tokens/            # 设计 tokens
│   │   ├── colors.js      # 颜色系统
│   │   ├── spacing.js     # 间距系统
│   │   ├── typography.js  # 字体系统
│   │   └── index.js       # tokens 导出
│   ├── hooks/             # 实用 hooks
│   │   ├── useMediaQuery.js
│   │   └── index.js
│   └── index.js           # 设计系统统一导出
├── components/            # 展示组件
│   ├── TokensDisplay.jsx  # 设计 tokens 展示
│   ├── ComponentsShowcase.jsx  # 组件库演示
│   ├── AnimationShowcase.jsx   # 动画效果展示
│   ├── IconsShowcase.jsx       # 图标系统展示
│   └── CodeShowcase.jsx        # 代码示例展示
├── App.jsx                # 主应用组件
└── main.jsx              # 应用入口
```

## 🚀 快速开始

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm run dev
```

### 构建项目
```bash
npm run build
```

### 预览构建
```bash
npm run preview
```

## 📚 使用指南

### 导入组件
```jsx
import { Button, Input, Card } from './design-system';

// 使用组件
<Button variant="primary" size="md">
  点击按钮
</Button>
```

### 使用设计 tokens
```jsx
import { tokens } from './design-system';

const styles = {
  backgroundColor: tokens.colors.primary.codGray,
  padding: tokens.spacing.md,
  fontSize: tokens.typography.fontSize.lg
};
```

### 使用响应式 hooks
```jsx
import { useIsMobile, useIsDesktop } from './design-system';

function ResponsiveComponent() {
  const isMobile = useIsMobile();
  const isDesktop = useIsDesktop();
  
  return (
    <div>
      {isMobile && <MobileLayout />}
      {isDesktop && <DesktopLayout />}
    </div>
  );
}
```

## 🎨 设计系统组件

### Button 组件
- **变体**: primary, secondary, accent, ghost
- **尺寸**: sm, md, lg
- **状态**: loading, disabled
- **功能**: 图标支持、全宽选项

### Input 组件
- **类型**: text, email, password 等
- **状态**: default, success, error
- **功能**: 图标支持、验证提示、帮助文本

### Card 组件
- **变体**: default, elevated, outlined
- **尺寸**: sm, md, lg
- **功能**: 悬停效果、交互状态

## 🎯 部署选项

### 1. Vercel 部署 (推荐)
```bash
# 安装 Vercel CLI
npm i -g vercel

# 部署项目
vercel --prod
```

### 2. Netlify 部署
```bash
# 构建项目
npm run build

# 上传 dist 目录到 Netlify
```

### 3. GitHub Pages 部署
```bash
# 设置 base 路径
# 在 vite.config.js 中添加: base: '/your-repo-name/'

npm run build
# 上传 dist 目录到 gh-pages 分支
```

### 4. 自定义服务器
```bash
# 构建项目
npm run build

# 将 dist 目录内容部署到 Web 服务器
```

## 🔧 配置说明

### Vite 配置
- 已配置 TailwindCSS v4 插件
- 优化了构建输出
- 设置了 CSP 安全策略

### ESLint 配置
- React 相关规则
- 代码质量检查
- 自动格式化支持

## 📊 项目统计

- 📦 构建大小: 352KB (gzipped: 112KB)
- 🎨 UI 组件: 15+
- 🎯 设计 tokens: 50+
- 📱 响应式支持: 100%
- ✨ 动画效果: 丰富的微交互

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来改进这个设计系统！

## 📄 License

MIT License
