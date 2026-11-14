import * as React from 'react';
import { cn } from '../../utils/cn';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'teal';
  size?: 'sm' | 'md' | 'lg' | 'icon';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const baseStyles =
      'inline-flex items-center justify-center font-medium transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-xl select-none';

    const variants = {
      primary:
        'bg-[#B8860B] hover:bg-[#996515] text-white shadow-sm focus:ring-[#C5A059] active:bg-[#855E06]',
      teal:
        'bg-[#C5A059] hover:bg-[#B8860B] text-white shadow-sm focus:ring-[#C5A059] active:bg-[#996515]',
      secondary:
        'bg-[#FAF9F6] hover:bg-[#F4F1EA] text-[#2D2D2D] border border-[#E8E4DA] focus:ring-[#C5A059] active:bg-[#EBE6DC]',
      outline:
        'border border-[#E0DBCF] bg-white hover:bg-[#FAF9F6] text-[#2D2D2D] shadow-sm focus:ring-[#C5A059] active:bg-[#F4F1EA]',
      ghost:
        'text-[#4A4A4A] hover:text-[#2D2D2D] hover:bg-[#FAF9F6] focus:ring-[#C5A059]',
      danger:
        'bg-rose-50 hover:bg-rose-100 text-rose-700 hover:text-rose-800 focus:ring-rose-400 border border-rose-200',
    };

    const sizes = {
      sm: 'text-xs px-3 py-1.5 gap-1.5',
      md: 'text-sm px-4 py-2.5 gap-2',
      lg: 'text-base px-5 py-3 gap-2.5 font-semibold',
      icon: 'h-9 w-9 p-0',
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
