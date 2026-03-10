// 设计 Tokens 统一导出
export { colors, default as colorsDefault } from './colors.js';
export { spacing, default as spacingDefault } from './spacing.js'; 
export { typography, default as typographyDefault } from './typography.js';

// 完整的设计 tokens 对象
export const tokens = {
  colors: {
    primary: {
      greenWhite: '#E9EBDF',
      codGray: '#151515', 
      mineShaft: '#242424',
      bush: '#0E352C',
      kangaroo: '#CBCCC4',
      armadillo: '#433E38',
      naturalGray: '#8B867F',
      black: '#000000',
    },
    opacity: {
      greenWhite20: 'rgba(233, 235, 223, 0.2)',
      greenWhite12: 'rgba(233, 235, 223, 0.12)',
    },
    semantic: {
      background: {
        primary: '#151515',
        secondary: '#242424', 
        accent: '#0E352C',
      },
      text: {
        primary: '#E9EBDF',
        secondary: '#CBCCC4',
        muted: '#8B867F',
      },
      border: {
        primary: '#433E38',
        secondary: '#8B867F',
        subtle: 'rgba(233, 235, 223, 0.12)',
      }
    }
  },
  
  spacing: {
    xs: '4px', sm: '8px', md: '16px', lg: '24px', xl: '32px', '2xl': '40px', '3xl': '64px'
  },
  
  typography: {
    fontFamily: {
      primary: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    fontSize: {
      xs: '11px', sm: '11.25px', base: '13.34px', lg: '22.31px', xl: '30px', '2xl': '55.9px'
    },
    fontWeight: {
      light: 300, normal: 400
    }
  }
};

export default tokens;
