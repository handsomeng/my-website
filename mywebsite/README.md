# 王蒙 - HandsoMeng 个人主页

> 独立开发者 & 自媒体 & 互联网增长专家的个人作品集网站

## 🎯 项目概览

基于现代 Web 技术栈构建的个人主页，展示个人信息、工作经历、项目作品和服务内容。

## ✨ 核心功能

### 📱 主要模块
- **个人简介** - 头像展示、个人标签、位置信息
- **工作经历** - 2019-2025年职业发展时间线
- **项目作品** - AI产品、移动应用、自媒体三大类别
- **服务项目** - 从1v1咨询到企业级代运营的完整服务体系
- **智能联系** - 悬停显示联系信息，支持文字选择复制
- **联系表单** - 邮件发送功能

### 🎨 设计特色
- **小而美的卡片设计** - 统一的高度和按钮对齐
- **流畅动画体验** - Framer Motion 驱动的交互效果
- **响应式布局** - 完美适配移动端和桌面端
- **深色主题** - 基于设计系统的配色方案

## 🛠️ 技术栈

### 前端框架
- **React 18.3.1** - 现代化 UI 库
- **Vite 5.4.8** - 快速构建工具
- **TailwindCSS v4.1.13** - 原子化 CSS 框架

### 组件库
- **Framer Motion 12.23.21** - 动画和交互
- **Lucide React 0.544.0** - 图标库
- **React Icons 5.5.0** - 扩展图标

### 工具链
- **ESLint** - 代码质量检查
- **Tailwind Merge** - 样式冲突处理
- **Tailwind Variants** - 组件变体管理

## 🚀 部署配置

### Cloudflare Pages 优化
- **Node.js 版本**: 18.17.0 (通过 .nvmrc 固定)
- **构建命令**: `npm run build`
- **输出目录**: `dist`
- **专用构建脚本**: `npm run build:cf`

### 安全配置
```
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

## 📦 快速开始

### 环境要求
- Node.js >= 18.17.0
- npm >= 9.6.7

### 安装依赖
```bash
npm install
```

### 开发环境
```bash
npm run dev
```
访问 http://localhost:5173

### 生产构建
```bash
npm run build
```

### 预览构建
```bash
npm run preview
```

## 📂 项目结构

```
src/
├── design-system/          # 设计系统组件
│   ├── components/         # UI 组件 (Button, Card, Input)
│   ├── hooks/             # 响应式 hooks
│   └── tokens/            # 设计令牌 (颜色、字体、间距)
├── portfolio/             # 个人主页模块
│   └── sections/          # 页面区块组件
│       ├── BioHeader.jsx      # 个人简介
│       ├── ResumeTimeline.jsx # 工作经历
│       ├── PortfolioGallery.jsx # 项目作品
│       ├── ServicesSection.jsx # 服务项目
│       ├── SocialStrip.jsx    # 联系方式
│       ├── ContactSection.jsx # 联系表单
│       └── GlobalFooter.jsx   # 页面页脚
└── AppPortfolio.jsx       # 主应用入口
```

## 🎨 设计系统

### 色彩系统
- **主色调**: #E9EBDF (浅色文字)
- **次要色**: #CBCCC4 (中性文字)
- **辅助色**: #8B867F (次要文字)
- **背景色**: #242424 (深色背景)
- **边框色**: #433E38 (分割线)
- **强调色**: #0E352C (绿色强调)

### 字体系统
- **主字体**: Inter
- **字重**: 300 (Light), 400 (Regular), 500 (Medium)
- **字号**: 11px - 1.125rem (响应式)

## 📱 联系信息

- **公众号**: 蒙在鼓里
- **微信**: DamonWang1993
- **即刻**: HandsoMeng
- **邮箱**: martinwm2011@hotmail.com

## 📝 更新日志

### v1.1.0 (2025-09-25)
- 🐛 修复 Cloudflare Pages 构建失败问题
- ⚡ 优化构建配置和依赖管理
- 🔒 增强网站安全性配置
- 📦 添加环境版本固定

### v1.0.0 (2025-09-25)
- ✨ 完成个人主页核心功能开发
- 🎨 实现设计系统统一规范
- 📱 智能联系方式交互功能
- 🚀 响应式布局和动画效果

## 📄 许可证

© 2025 王蒙 (HandsoMeng) - 保留所有权利