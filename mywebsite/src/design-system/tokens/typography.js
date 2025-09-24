// 基于 Figma 设计稿的字体系统
export const typography = {
  // 字体族
  fontFamily: {
    primary: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    mono: 'Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'
  },

  // 字体大小
  fontSize: {
    xs: '11px',      // 11.0625px -> 11px
    sm: '11.25px',   // 11.25px 
    base: '13.34px', // 13.34375px -> 13.34px
    lg: '22.31px',   // 22.3125px -> 22.31px  
    xl: '30px',      // 30px
    '2xl': '55.9px', // 55.8984375px -> 55.9px
  },

  // 字体重量
  fontWeight: {
    light: 300,      // 用于标题
    normal: 400,     // 用于正文和链接
  },

  // 行高
  lineHeight: {
    tight: '1.1',    // 1.1270440251572327em -> 1.1
    normal: '1.13',  // 1.1199999491373698em -> 1.13
    relaxed: '1.29', // 1.2907562683276435em -> 1.29
    loose: '1.3',    // 1.3016948807710982em -> 1.3
  },

  // 字间距
  letterSpacing: {
    tight: '-2.15%',  // -2.1467506094132163%
    normal: '-1.07%', // -1.0756302280586307%
    wide: '1.05%',    // 1.0847457384659072%
    wider: '1.07%',   // 1.0666666428248088%
  },

  // 预定义文本样式（基于 Figma 中的样式）
  styles: {
    // 标题样式
    heading1: {
      fontFamily: 'Inter',
      fontWeight: 300,
      fontSize: '55.9px',
      lineHeight: '1.13',
      letterSpacing: '-2.15%',
    },
    
    heading2: {
      fontFamily: 'Inter', 
      fontWeight: 300,
      fontSize: '30px',
      lineHeight: '1.12',
      letterSpacing: '-1.07%',
    },

    heading3: {
      fontFamily: 'Inter',
      fontWeight: 300, 
      fontSize: '22.31px',
      lineHeight: '1.29',
      letterSpacing: '-1.08%',
    },

    heading4: {
      fontFamily: 'Inter',
      fontWeight: 400,
      fontSize: '11px',
      lineHeight: '1.3',
      letterSpacing: '1.08%',
      textTransform: 'uppercase',
    },

    // 正文样式
    link: {
      fontFamily: 'Inter',
      fontWeight: 400,
      fontSize: '13.34px', 
      lineHeight: '1.05',
    },

    linkUpper: {
      fontFamily: 'Inter',
      fontWeight: 400,
      fontSize: '11.25px',
      lineHeight: '1.28',
      letterSpacing: '1.07%',
      textTransform: 'uppercase',
    },
  }
};

export default typography;
