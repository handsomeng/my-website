import React from 'react';
import { motion } from 'framer-motion';
import { tv } from 'tailwind-variants';
import { clsx } from 'clsx';

// 卡片变体样式配置
const cardVariants = tv({
  base: [
    'bg-[#242424] rounded-lg border border-[#433E38]',
    'transition-all duration-200 ease-in-out'
  ],
  variants: {
    variant: {
      default: 'bg-[#242424] border-[#433E38]',
      elevated: 'bg-[#242424] border-[#433E38] shadow-lg shadow-black/20',
      outlined: 'bg-transparent border-[#433E38] border-2',
      filled: 'bg-[#151515] border-[#433E38]'
    },
    size: {
      sm: 'p-4',
      md: 'p-6',
      lg: 'p-8'
    },
    hover: {
      true: 'hover:border-[#E9EBDF] hover:shadow-lg hover:shadow-black/10 cursor-pointer',
      false: ''
    },
    interactive: {
      true: 'hover:scale-[1.02] active:scale-[0.98]',
      false: ''
    }
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
    hover: false,
    interactive: false
  }
});

// 动画配置
const cardAnimation = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.3, ease: "easeOut" }
};

const hoverAnimation = {
  whileHover: { y: -2 },
  transition: { type: "spring", stiffness: 400, damping: 10 }
};

/**
 * Card 组件 - 基于 Retool 设计系统
 * @param {Object} props
 * @param {React.ReactNode} props.children - 卡片内容
 * @param {'default'|'elevated'|'outlined'|'filled'} props.variant - 卡片变体
 * @param {'sm'|'md'|'lg'} props.size - 卡片大小
 * @param {boolean} props.hover - 是否启用悬停效果
 * @param {boolean} props.interactive - 是否启用交互动画
 * @param {React.ReactNode} props.header - 卡片头部
 * @param {React.ReactNode} props.footer - 卡片底部
 * @param {string} props.title - 卡片标题
 * @param {string} props.subtitle - 卡片副标题
 * @param {string} props.className - 额外样式类
 * @param {Function} props.onClick - 点击事件
 */
export const Card = ({
  children,
  variant = 'default',
  size = 'md',
  hover = false,
  interactive = false,
  header,
  footer,
  title,
  subtitle,
  className,
  onClick,
  ...props
}) => {
  const cardClasses = cardVariants({
    variant,
    size,
    hover,
    interactive,
    className
  });

  const CardComponent = interactive ? motion.div : motion.div;
  const animationProps = interactive ? hoverAnimation : {};

  return (
    <CardComponent
      className={cardClasses}
      onClick={onClick}
      {...cardAnimation}
      {...animationProps}
      {...props}
    >
      {/* 头部区域 */}
      {(header || title || subtitle) && (
        <div className="mb-4">
          {header}
          {title && (
            <h3 className="text-lg font-light text-[#E9EBDF] leading-tight">
              {title}
            </h3>
          )}
          {subtitle && (
            <p className="text-sm text-[#CBCCC4] mt-1">
              {subtitle}
            </p>
          )}
        </div>
      )}

      {/* 主要内容 */}
      <div className="text-[#E9EBDF]">
        {children}
      </div>

      {/* 底部区域 */}
      {footer && (
        <div className="mt-4 pt-4 border-t border-[#433E38]">
          {footer}
        </div>
      )}
    </CardComponent>
  );
};

/**
 * CardHeader 组件 - 卡片头部
 */
export const CardHeader = ({ children, className, ...props }) => (
  <div className={clsx('mb-4', className)} {...props}>
    {children}
  </div>
);

/**
 * CardContent 组件 - 卡片内容
 */
export const CardContent = ({ children, className, ...props }) => (
  <div className={clsx('text-[#E9EBDF]', className)} {...props}>
    {children}
  </div>
);

/**
 * CardFooter 组件 - 卡片底部
 */
export const CardFooter = ({ children, className, ...props }) => (
  <div className={clsx('mt-4 pt-4 border-t border-[#433E38]', className)} {...props}>
    {children}
  </div>
);

export default Card;
