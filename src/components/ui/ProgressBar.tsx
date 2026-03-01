import React from 'react';
import { motion } from 'framer-motion';
interface ProgressBarProps {
  progress: number; // 0 to 100
  variant?: 'default' | 'success' | 'warning' | 'error';
  showLabel?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}
export function ProgressBar({
  progress,
  variant = 'default',
  showLabel = false,
  size = 'md',
  className = ''
}: ProgressBarProps) {
  const colors = {
    default: 'bg-blue-600',
    success: 'bg-emerald-500',
    warning: 'bg-amber-500',
    error: 'bg-red-500'
  };
  const heights = {
    sm: 'h-1.5',
    md: 'h-2.5'
  };
  return (
    <div className={`w-full ${className}`}>
      {showLabel &&
      <div className="flex justify-between mb-1">
          <span className="text-xs font-medium text-slate-700">Progress</span>
          <span className="text-xs font-medium text-slate-700">
            {Math.round(progress)}%
          </span>
        </div>
      }
      <div
        className={`w-full bg-slate-100 rounded-full overflow-hidden ${heights[size]}`}>

        <motion.div
          className={`h-full rounded-full ${colors[variant]}`}
          initial={{
            width: 0
          }}
          animate={{
            width: `${Math.max(0, Math.min(100, progress))}%`
          }}
          transition={{
            duration: 0.5,
            ease: 'easeOut'
          }} />

      </div>
    </div>);

}