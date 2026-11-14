import * as React from 'react';
import { cn } from '../../utils/cn';
import { ChevronDown } from 'lucide-react';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options?: { value: string; label: string }[];
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, options, children, ...props }, ref) => {
    return (
      <div className="relative w-full">
        <select
          ref={ref}
          className={cn(
            'w-full appearance-none rounded-xl border border-[#DCD5C5] bg-white px-3.5 py-2.5 pr-10 text-sm text-[#2D2D2D] transition-all duration-150',
            'focus:border-[#B8860B] focus:outline-none focus:ring-2 focus:ring-[#C5A059]/20',
            'hover:border-[#C5A059] disabled:cursor-not-allowed disabled:bg-[#FAF9F6] disabled:text-[#9E988E]',
            className
          )}
          {...props}
        >
          {options
            ? options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))
            : children}
        </select>
        <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8C8275]">
          <ChevronDown className="h-4 w-4" />
        </div>
      </div>
    );
  }
);
Select.displayName = 'Select';
