// 基于 Figma 设计稿的间距系统
export const spacing = {
  // 基础间距单位
  xs: '4px',      // 极小间距
  sm: '8px',      // 小间距  
  md: '16px',     // 中等间距
  lg: '24px',     // 大间距
  xl: '32px',     // 超大间距
  '2xl': '40px',  // 2倍超大间距
  '3xl': '64px',  // 3倍超大间距

  // 内边距系统
  padding: {
    xs: '4px',
    sm: '8px', 
    md: '16px',
    lg: '24px',
    xl: '32px',
    '2xl': '40px',
    '3xl': '64px',
    
    // 组件特定内边距
    button: {
      sm: '2px 4px',      // 小按钮
      md: '6px 20px',     // 中等按钮  
      lg: '12px 24px',    // 大按钮
    },
    
    container: {
      sm: '16px',         // 小容器
      md: '24px',         // 中等容器
      lg: '40px',         // 大容器
      xl: '64px',         // 超大容器
    }
  },

  // 外边距系统  
  margin: {
    xs: '4px',
    sm: '8px',
    md: '16px', 
    lg: '24px',
    xl: '32px',
    '2xl': '40px',
    '3xl': '64px',
  },

  // 间隙系统
  gap: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px', 
    xl: '32px',
    '2xl': '40px',
  },

  // 布局间距
  layout: {
    section: '64px',     // 章节间距
    component: '32px',   // 组件间距
    element: '16px',     // 元素间距
  }
};

export default spacing;
