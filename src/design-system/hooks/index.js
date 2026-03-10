// 通用 UI hooks 统一导出
export { 
  useMediaQuery,
  useBreakpoint, 
  useIsMobile,
  useIsTablet,
  useIsDesktop,
  breakpoints,
  default as useMediaQueryDefault 
} from './useMediaQuery.js';

// 导入 hooks 用于创建 hooks 对象
import { 
  useMediaQuery,
  useBreakpoint, 
  useIsMobile,
  useIsTablet,
  useIsDesktop
} from './useMediaQuery.js';

// 方便批量导入的对象
export const hooks = {
  useMediaQuery,
  useBreakpoint,
  useIsMobile, 
  useIsTablet,
  useIsDesktop
};

export default hooks;
