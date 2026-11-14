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
            <div className="absolute left-3.5 flex items-center pointer-events-none text-slate-400 select-none">
              {prefixNode}
            </div>
          )}
          <input
            type={type}
            ref={ref}
            className={cn(
              'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 transition-all duration-150',
              'focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100',
              'hover:border-slate-300 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400',
              prefixNode && 'pl-9',
              suffixNode && 'pr-9',
              className
            )}
            {...props}
          />
          {suffixNode && (
            <div className="absolute right-3.5 flex items-center pointer-events-none text-slate-400 select-none">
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
          'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 transition-all duration-150',
          'focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100',
          'hover:border-slate-300 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400',
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';
