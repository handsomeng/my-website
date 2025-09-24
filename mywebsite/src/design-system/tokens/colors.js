// 基于 Figma 设计稿的颜色系统
export const colors = {
  // 主色彩
  primary: {
    greenWhite: '#E9EBDF',      // retool.com/Green White - 主要文字和UI元素
    codGray: '#151515',         // retool.com/Cod Gray - 主要背景色
    mineShaft: '#242424',       // retool.com/Mine Shaft - 次级背景色
    bush: '#0E352C',            // retool.com/Bush - 强调色（按钮等）
    kangaroo: '#CBCCC4',        // retool.com/Kangaroo - 次级文字颜色
    armadillo: '#433E38',       // retool.com/Armadillo - 边框颜色
    naturalGray: '#8B867F',     // retool.com/Natural Gray - 边框次级颜色
    black: '#000000',           // retool.com/Black - 纯黑色
  },

  // 透明度变体
  opacity: {
    greenWhite20: 'rgba(233, 235, 223, 0.2)',    // 20% 透明度
    greenWhite12: 'rgba(233, 235, 223, 0.12)',   // 12% 透明度
  },

  // 语义化颜色
  semantic: {
    background: {
      primary: '#151515',      // 主背景
      secondary: '#242424',    // 次级背景
      accent: '#0E352C',       // 强调背景
    },
    text: {
      primary: '#E9EBDF',      // 主文字
      secondary: '#CBCCC4',    // 次级文字
      muted: '#8B867F',        // 弱化文字
    },
    border: {
      primary: '#433E38',      // 主边框
      secondary: '#8B867F',    // 次级边框
      subtle: 'rgba(233, 235, 223, 0.12)', // 微妙边框
    }
  }
};

export default colors;
