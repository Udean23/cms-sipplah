import React from 'react';
import type { ForwardRefRenderFunction } from 'react';
import type { LucideIcon } from 'lucide-react';

export interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  icon?: LucideIcon;
  rightIcon?: LucideIcon;
  onRightIconClick?: () => void;
}

const InputFieldComponent: ForwardRefRenderFunction<HTMLInputElement, InputFieldProps> = (
  { label, error, icon: Icon, rightIcon: RightIcon, onRightIconClick, className = '', id, ...props },
  ref
) => {
  const inputId = id || `input-${label.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <div className="flex flex-col gap-2 w-full text-left font-sans">
      <label
        htmlFor={inputId}
        className="text-xs font-semibold text-slate-700 tracking-wide"
      >
        {label}
      </label>
      <div className="relative flex items-center w-full">
        {/* Left Icon */}
        {Icon && (
          <div className="absolute left-4 text-slate-400 pointer-events-none flex items-center justify-center">
            <Icon size={18} strokeWidth={2} />
          </div>
        )}

        <input
          id={inputId}
          ref={ref}
          className={`
            w-full py-3.5 pr-4 pl-12 rounded-xl text-[15px] font-medium text-slate-800
            bg-[#f8fafc] border border-slate-200/80 outline-none
            placeholder:text-slate-400 placeholder:font-normal
            focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/10
            transition-all duration-200 ease-in-out
            ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/10' : ''}
            ${className}
          `}
          {...props}
        />

        {/* Right Icon */}
        {RightIcon && (
          <button
            type="button"
            onClick={onRightIconClick}
            className="absolute right-4 text-slate-400 hover:text-slate-600 focus:outline-none flex items-center justify-center cursor-pointer transition-colors"
          >
            <RightIcon size={18} strokeWidth={2} />
          </button>
        )}
      </div>

      {/* Validation Error Message */}
      {error && (
        <span className="text-xs font-medium text-red-500 mt-0.5 animate-fadeIn">
          {error}
        </span>
      )}
    </div>
  );
};

export const InputField = React.forwardRef(InputFieldComponent);
