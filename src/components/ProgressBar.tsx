import React from 'react';
import { motion } from 'motion/react';

interface ProgressBarProps {
  label?: string;
  current: number;
  total: number;
  variant?: 'primary' | 'photo' | 'video' | 'info' | 'success';
  size?: 'sm' | 'md' | 'lg';
  showPercentage?: boolean;
  showNumbers?: boolean;
  animate?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  label,
  current,
  total,
  variant = 'primary',
  size = 'md',
  showPercentage = false,
  showNumbers = true,
  animate = true,
}) => {
  const percentage = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0;
  const isComplete = total > 0 && current >= total;

  const getHeightClass = () => {
    switch (size) {
      case 'sm':
        return 'h-1.5';
      case 'lg':
        return 'h-3';
      default:
        return 'h-2';
    }
  };

  const getGradient = () => {
    if (isComplete) {
      return 'bg-gradient-to-r from-emerald-500 to-[#22C55E]';
    }
    switch (variant) {
      case 'photo':
        return 'bg-gradient-to-r from-cyan-500 to-blue-500';
      case 'video':
        return 'bg-gradient-to-r from-[#FF3B30] to-[#FF7A00]';
      case 'info':
        return 'bg-gradient-to-r from-amber-500 to-orange-500';
      case 'success':
        return 'bg-gradient-to-r from-emerald-500 to-[#22C55E]';
      default:
        return 'bg-gradient-to-r from-[#FF3B30] to-[#FF7A00]';
    }
  };

  return (
    <div className="w-full">
      {(label || showNumbers || showPercentage) && (
        <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
          {label && <span className="text-[#A7A7B0] flex items-center gap-1.5">{label}</span>}
          <div className="flex items-center gap-1.5 ml-auto">
            {showNumbers && (
              <span className={`font-mono ${isComplete ? 'text-[#22C55E]' : 'text-white'}`}>
                {current}/{total}
              </span>
            )}
            {showPercentage && (
              <span
                className={`text-xs px-1.5 py-0.5 rounded font-mono ${
                  isComplete
                    ? 'bg-[#22C55E]/20 text-[#22C55E]'
                    : 'bg-white/10 text-white'
                }`}
              >
                {percentage}%
              </span>
            )}
          </div>
        </div>
      )}

      <div className={`w-full bg-[#12131A] rounded-full overflow-hidden border border-white/5 ${getHeightClass()}`}>
        {animate ? (
          <motion.div
            className={`h-full rounded-full ${getGradient()}`}
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        ) : (
          <div
            className={`h-full rounded-full transition-all duration-300 ${getGradient()}`}
            style={{ width: `${percentage}%` }}
          />
        )}
      </div>
    </div>
  );
};
