// 可复用 UI 组件统一导出
export { Button, default as ButtonDefault } from './Button.jsx';
export { Input, default as InputDefault } from './Input.jsx';
export { 
  Card, 
  CardHeader, 
  CardContent, 
  CardFooter,
  default as CardDefault 
} from './Card.jsx';

// 导入组件用于创建 components 对象
import { Button } from './Button.jsx';
import { Input } from './Input.jsx';
import { Card, CardHeader, CardContent, CardFooter } from './Card.jsx';

// 方便批量导入的对象
export const components = {
  Button,
  Input,
  Card,
  CardHeader,
  CardContent,
  CardFooter
};

export default components;
