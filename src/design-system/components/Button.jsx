import React from 'react';
import { motion } from 'framer-motion';
import { tv } from 'tailwind-variants';
import { clsx } from 'clsx';

// 按钮变体样式配置
const buttonVariants = tv({
  base: [
    'inline-flex items-center justify-center gap-2',
    'font-inter font-normal text-sm leading-tight',
    'transition-all duration-200 ease-in-out',
    'focus:outline-none focus:ring-2 focus:ring-offset-2',
    'disabled:opacity-50 disabled:pointer-events-none'
  ],
  variants: {
    variant: {
      primary: [
        'bg-[#E9EBDF] text-[#151515]',
        'hover:bg-[#CBCCC4] hover:scale-105',
        'focus:ring-[#E9EBDF]'
      ],
      secondary: [
        'bg-[#242424] text-[#E9EBDF] border border-[#8B867F]',
        'hover:bg-[#433E38] hover:border-[#CBCCC4]',
        'focus:ring-[#242424]'
      ],
      accent: [
        'bg-[#0E352C] text-[#E9EBDF]',
        'hover:bg-[#433E38] hover:scale-105',
        'focus:ring-[#0E352C]'
      ],
      ghost: [
        'bg-transparent text-[#E9EBDF] border border-[#433E38]',
        'hover:bg-[#242424] hover:border-[#E9EBDF]',
        'focus:ring-[#433E38]'
      ]
    },
    size: {
      sm: 'px-3 py-1.5 text-xs rounded-lg h-8',
      md: 'px-5 py-2.5 text-sm rounded-lg h-10', 
      lg: 'px-6 py-3 text-base rounded-xl h-12'
    },
    fullWidth: {
      true: 'w-full'
    }
  },
  defaultVariants: {
    variant: 'primary',
    size: 'md'
  }
});

// 动画配置
const buttonAnimation = {
  whileHover: { scale: 1.02 },
  whileTap: { scale: 0.98 },
  transition: { type: "spring", stiffness: 400, damping: 10 }
};

/**
 * Button 组件 - 基于 Retool 设计系统
 * @param {Object} props
 * @param {React.ReactNode} props.children - 按钮内容
 * @param {'primary'|'secondary'|'accent'|'ghost'} props.variant - 按钮变体
 * @param {'sm'|'md'|'lg'} props.size - 按钮大小
 * @param {boolean} props.fullWidth - 是否全宽
 * @param {boolean} props.disabled - 是否禁用
 * @param {boolean} props.loading - 是否加载中
 * @param {React.ReactNode} props.icon - 图标
 * @param {string} props.className - 额外样式类
 * @param {Function} props.onClick - 点击事件
 */
export const Button = ({
  children,
  variant = 'primary',
  size = 'md', 
  fullWidth = false,
  disabled = false,
  loading = false,
  icon,
  className,
  onClick,
  ...props
}) => {
  const buttonClasses = buttonVariants({
    variant,
    size,
    fullWidth,
    className: clsx(
      loading && 'cursor-wait',
      className
    )
  });

  return (
    <motion.button
      className={buttonClasses}
      disabled={disabled || loading}
      onClick={onClick}
      {...buttonAnimation}
      {...props}
    >
      {loading && (
        <motion.div
          className="w-4 h-4 border-2 border-current border-t-transparent rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
      )}
      {icon && !loading && (
        <span className="flex-shrink-0">
          {icon}
        </span>
      )}
      {children}
    </motion.button>
  );
};

export default Button;
