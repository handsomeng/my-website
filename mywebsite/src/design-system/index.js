// 设计系统顶层导出 - 方便业务代码导入整个设计系统

// ===== 设计 Tokens =====
export { 
  tokens,
  colors, 
  spacing, 
  typography 
} from './tokens/index.js';

// ===== UI 组件 =====
export { 
  Button,
  Input,
  Card,
  CardHeader,
  CardContent, 
  CardFooter,
  components 
} from './components/index.js';

// ===== UI Hooks =====
export {
  useMediaQuery,
  useBreakpoint,
  useIsMobile,
  useIsTablet, 
  useIsDesktop,
  breakpoints,
  hooks
} from './hooks/index.js';

// 导入用于创建 designSystem 对象
import { tokens } from './tokens/index.js';
import { 
  Button,
  Input,
  Card,
  CardHeader,
  CardContent, 
  CardFooter
} from './components/index.js';
import {
  useMediaQuery,
  useBreakpoint,
  useIsMobile,
  useIsTablet, 
  useIsDesktop
} from './hooks/index.js';

// ===== 完整设计系统对象 =====
export const designSystem = {
  // Tokens
  tokens,
  
  // 组件
  components: {
    Button,
    Input, 
    Card,
    CardHeader,
    CardContent,
    CardFooter
  },
  
  // Hooks
  hooks: {
    useMediaQuery,
    useBreakpoint,
    useIsMobile,
    useIsTablet,
    useIsDesktop
  }
};

// 默认导出整个设计系统
export default designSystem;
