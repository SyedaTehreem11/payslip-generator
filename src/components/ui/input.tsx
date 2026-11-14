import * as React from 'react';
import { cn } from '../../utils/cn';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  prefixNode?: React.ReactNode;
  suffixNode?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', prefixNode, suffixNode, ...props }, ref) => {
    if (prefixNode || suffixNode) {
      return (
        <div className="relative flex items-center w-full">
          {prefixNode && (
            <div className="absolute left-3.5 flex items-center pointer-events-none text-[#8C8275] select-none">
              {prefixNode}
            </div>
          )}
          <input
            type={type}
            ref={ref}
            className={cn(
              'w-full rounded-xl border border-[#DCD5C5] bg-white px-3.5 py-2.5 text-sm text-[#2D2D2D] placeholder:text-[#9E988E] transition-all duration-150',
              'focus:border-[#B8860B] focus:outline-none focus:ring-2 focus:ring-[#C5A059]/20',
              'hover:border-[#C5A059] disabled:cursor-not-allowed disabled:bg-[#FAF9F6] disabled:text-[#9E988E]',
              prefixNode && 'pl-9',
              suffixNode && 'pr-9',
              className
            )}
            {...props}
          />
          {suffixNode && (
            <div className="absolute right-3.5 flex items-center pointer-events-none text-[#8C8275] select-none">
              {suffixNode}
            </div>
          )}
        </div>
      );
    }

    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          'w-full rounded-xl border border-[#DCD5C5] bg-white px-3.5 py-2.5 text-sm text-[#2D2D2D] placeholder:text-[#9E988E] transition-all duration-150',
          'focus:border-[#B8860B] focus:outline-none focus:ring-2 focus:ring-[#C5A059]/20',
          'hover:border-[#C5A059] disabled:cursor-not-allowed disabled:bg-[#FAF9F6] disabled:text-[#9E988E]',
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';
