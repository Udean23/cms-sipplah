import React from 'react';
import type { LucideIcon } from 'lucide-react';

export interface AlertProps {
  title: string;
  message: string;
  icon: LucideIcon;
  variant?: 'warning' | 'error' | 'success' | 'info';
  className?: string;
}

export const Alert: React.FC<AlertProps> = ({
  title,
  message,
  icon: Icon,
  variant = 'warning',
  className = '',
}) => {
  const styles = {
    warning: {
      container: 'bg-[#fff5f5] border border-red-100 rounded-2xl p-4 flex gap-4 text-left shadow-sm',
      iconColor: 'text-[#ef4444]',
      titleColor: 'text-[#ef4444] font-bold text-xs uppercase tracking-wider',
      messageColor: 'text-[#f87171] text-[11px] leading-relaxed font-medium mt-1',
    },
    error: {
      container: 'bg-red-50 border border-red-200 rounded-2xl p-4 flex gap-4 text-left shadow-sm',
      iconColor: 'text-red-600',
      titleColor: 'text-red-800 font-semibold text-sm',
      messageColor: 'text-red-700 text-xs mt-1',
    },
    success: {
      container: 'bg-emerald-50 border border-emerald-100 rounded-2xl p-4 flex gap-4 text-left shadow-sm',
      iconColor: 'text-emerald-600',
      titleColor: 'text-emerald-800 font-semibold text-sm',
      messageColor: 'text-emerald-700 text-xs mt-1',
    },
    info: {
      container: 'bg-brand-50 border border-brand-100 rounded-2xl p-4 flex gap-4 text-left shadow-sm',
      iconColor: 'text-brand-500',
      titleColor: 'text-brand-800 font-semibold text-sm',
      messageColor: 'text-brand-700 text-xs mt-1',
    },
  };

  const currentStyle = styles[variant];

  return (
    <div className={`${currentStyle.container} ${className} animate-fadeIn font-sans`}>
      {/* Icon Area */}
      <div className={`${currentStyle.iconColor} flex-shrink-0 mt-0.5`}>
        <Icon size={20} strokeWidth={2} />
      </div>

      {/* Content Area */}
      <div className="flex flex-col">
        <h4 className={currentStyle.titleColor}>{title}</h4>
        <p className={currentStyle.messageColor}>{message}</p>
      </div>
    </div>
  );
};
