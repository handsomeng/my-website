import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../design-system';
import { tokens } from '../design-system';

// 设计 Tokens 可视化展示组件
export const TokensDisplay = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 mb-16">
      <motion.h2 
        className="text-3xl font-light mb-8 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        🎨 设计 Tokens
      </motion.h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 颜色系统 */}
        <Card title="颜色系统" subtitle="从 Figma 提取的色彩方案" hover interactive>
          <div className="space-y-4">
            {/* 主色彩 */}
            <div>
              <h4 className="text-sm font-medium text-[#E9EBDF] mb-2">主色彩</h4>
              <div className="space-y-2">
                {Object.entries(tokens.colors.primary).slice(0, 4).map(([name, color]) => (
                  <motion.div 
                    key={name} 
                    className="flex items-center gap-3 p-2 rounded hover:bg-[#151515] transition-colors"
                    whileHover={{ x: 4 }}
                  >
                    <div 
                      className="w-10 h-10 rounded-lg border border-[#433E38] shadow-sm"
                      style={{ backgroundColor: color }}
                    />
                    <div className="flex-1">
                      <div className="text-sm font-medium">{name}</div>
                      <div className="text-xs text-[#8B867F] font-mono">{color}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* 语义化颜色 */}
            <div>
              <h4 className="text-sm font-medium text-[#E9EBDF] mb-2">语义化颜色</h4>
              <div className="space-y-1">
                {Object.entries(tokens.colors.semantic.background).map(([name, color]) => (
                  <div key={name} className="flex items-center gap-2 text-xs">
                    <div 
                      className="w-4 h-4 rounded border border-[#433E38]"
                      style={{ backgroundColor: color }}
                    />
                    <span className="text-[#CBCCC4]">{name}</span>
                    <span className="text-[#8B867F] font-mono ml-auto">{color}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* 间距系统 */}
        <Card title="间距系统" subtitle="统一的空间规范" hover interactive>
          <div className="space-y-3">
            {Object.entries(tokens.spacing).slice(0, 7).map(([name, size]) => (
              <motion.div 
                key={name} 
                className="flex items-center gap-3 p-2 rounded hover:bg-[#151515] transition-colors"
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center gap-2 flex-1">
                  <div 
                    className="bg-[#0E352C] rounded-sm border border-[#433E38]"
                    style={{ width: size, height: '12px', minWidth: '4px' }}
                  />
                  <div className="text-sm font-medium">{name}</div>
                </div>
                <div className="text-xs text-[#8B867F] font-mono">{size}</div>
              </motion.div>
            ))}
            
            {/* 间距示例 */}
            <div className="mt-4 p-3 bg-[#151515] rounded border border-[#433E38]">
              <div className="text-xs text-[#CBCCC4] mb-2">间距应用示例:</div>
              <div className="flex gap-2">
                <div className="w-4 h-4 bg-[#0E352C] rounded" style={{ margin: tokens.spacing.xs }}></div>
                <div className="w-4 h-4 bg-[#0E352C] rounded" style={{ margin: tokens.spacing.sm }}></div>
                <div className="w-4 h-4 bg-[#0E352C] rounded" style={{ margin: tokens.spacing.md }}></div>
              </div>
            </div>
          </div>
        </Card>

        {/* 字体系统 */}
        <Card title="字体系统" subtitle="层次化的文字规范" hover interactive>
          <div className="space-y-4">
            {Object.entries(tokens.typography.fontSize).map(([name, size]) => (
              <motion.div 
                key={name} 
                className="space-y-1 p-2 rounded hover:bg-[#151515] transition-colors"
                whileHover={{ x: 2 }}
              >
                <div 
                  className="font-light text-[#E9EBDF]"
                  style={{ 
                    fontSize: size,
                    lineHeight: name === '2xl' ? '1.1' : '1.2' 
                  }}
                >
                  字体样式 {name}
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-[#8B867F]">{name}</span>
                  <span className="text-xs text-[#8B867F] font-mono">{size}</span>
                </div>
              </motion.div>
            ))}
            
            {/* 字体族信息 */}
            <div className="mt-4 p-3 bg-[#151515] rounded border border-[#433E38]">
              <div className="text-xs text-[#CBCCC4] mb-1">字体族:</div>
              <div className="text-xs text-[#8B867F] font-mono">
                {tokens.typography.fontFamily.primary}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default TokensDisplay;
