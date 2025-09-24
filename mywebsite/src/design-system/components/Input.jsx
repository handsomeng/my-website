import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { tv } from 'tailwind-variants';
import { clsx } from 'clsx';

// 输入框变体样式配置
const inputVariants = tv({
  base: [
    'w-full px-3 py-2',
    'font-inter text-sm text-[#E9EBDF] placeholder-[#8B867F]',
    'bg-[#242424] border border-[#433E38]',
    'rounded-lg transition-all duration-200',
    'focus:outline-none focus:ring-2 focus:ring-[#E9EBDF] focus:border-[#E9EBDF]',
    'disabled:opacity-50 disabled:cursor-not-allowed'
  ],
  variants: {
    size: {
      sm: 'px-2.5 py-1.5 text-xs h-8',
      md: 'px-3 py-2 text-sm h-10',
      lg: 'px-4 py-3 text-base h-12'
    },
    state: {
      default: 'border-[#433E38]',
      error: 'border-red-500 focus:ring-red-500 focus:border-red-500',
      success: 'border-green-500 focus:ring-green-500 focus:border-green-500'
    }
  },
  defaultVariants: {
    size: 'md',
    state: 'default'
  }
});

const labelVariants = tv({
  base: [
    'block text-sm font-normal text-[#E9EBDF] mb-2'
  ],
  variants: {
    size: {
      sm: 'text-xs mb-1',
      md: 'text-sm mb-2', 
      lg: 'text-base mb-3'
    }
  },
  defaultVariants: {
    size: 'md'
  }
});

/**
 * Input 组件 - 基于 Retool 设计系统
 * @param {Object} props
 * @param {string} props.label - 输入框标签
 * @param {string} props.placeholder - 占位符文本
 * @param {'sm'|'md'|'lg'} props.size - 输入框大小
 * @param {'default'|'error'|'success'} props.state - 输入框状态
 * @param {string} props.errorMessage - 错误消息
 * @param {string} props.helpText - 帮助文本
 * @param {React.ReactNode} props.icon - 左侧图标
 * @param {React.ReactNode} props.rightIcon - 右侧图标
 * @param {boolean} props.disabled - 是否禁用
 * @param {string} props.className - 额外样式类
 * @param {string} props.type - 输入类型
 */
export const Input = forwardRef(({
  label,
  placeholder,
  size = 'md',
  state = 'default', 
  errorMessage,
  helpText,
  icon,
  rightIcon,
  disabled = false,
  className,
  type = 'text',
  ...props
}, ref) => {
  const inputClasses = inputVariants({
    size,
    state,
    className: clsx(
      icon && 'pl-10',
      rightIcon && 'pr-10',
      className
    )
  });

  const labelClasses = labelVariants({ size });

  return (
    <motion.div 
      className="w-full"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      {label && (
        <label className={labelClasses}>
          {label}
        </label>
      )}
      
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#8B867F]">
            {icon}
          </div>
        )}
        
        <input
          ref={ref}
          type={type}
          placeholder={placeholder}
          disabled={disabled}
          className={inputClasses}
          {...props}
        />
        
        {rightIcon && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#8B867F]">
            {rightIcon}
          </div>
        )}
      </div>
      
      {errorMessage && state === 'error' && (
        <motion.p 
          className="mt-1 text-xs text-red-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
        >
          {errorMessage}
        </motion.p>
      )}
      
      {helpText && !errorMessage && (
        <p className="mt-1 text-xs text-[#8B867F]">
          {helpText}
        </p>
      )}
    </motion.div>
  );
});

Input.displayName = 'Input';

export default Input;
