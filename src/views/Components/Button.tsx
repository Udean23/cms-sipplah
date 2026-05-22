import React from 'react';
import type { LucideIcon } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
}

export const Button: React.FC<ButtonProps> = ({
  children,
  isLoading = false,
  icon: Icon,
  iconPosition = 'right',
  className = '',
  disabled,
  ...props
}) => {
  return (
    <button
      disabled={disabled || isLoading}
      className={`
        relative w-full py-4 px-6 rounded-xl font-semibold text-white font-sans
        bg-brand-500 hover:bg-brand-600 active:bg-brand-700
        focus:outline-none focus:ring-4 focus:ring-brand-500/20
        disabled:opacity-70 disabled:cursor-not-allowed
        flex items-center justify-center gap-2 shadow-lg shadow-brand-500/20
        transform hover:-translate-y-0.5 active:translate-y-0
        transition-all duration-200 ease-in-out cursor-pointer
        ${className}
      `}
      {...props}
    >
      {/* Loading Spinner */}
      {isLoading ? (
        <svg
          className="animate-spin -ml-1 mr-2 h-5 w-5 text-white"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
      ) : (
        <>
          {Icon && iconPosition === 'left' && (
            <Icon size={18} strokeWidth={2.5} className="flex-shrink-0" />
          )}
          <span>{children}</span>
          {Icon && iconPosition === 'right' && (
            <Icon size={18} strokeWidth={2.5} className="flex-shrink-0" />
          )}
        </>
      )}
    </button>
  );
};
