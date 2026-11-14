import * as React from 'react';
import { cn } from '../../utils/cn';

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
  optional?: boolean;
}

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, children, required, optional, ...props }, ref) => {
    return (
      <label
        ref={ref}
        className={cn(
          'flex items-center text-xs font-semibold text-[#2D2D2D] tracking-wide mb-1.5 select-none',
          className
        )}
        {...props}
      >
        <span>{children}</span>
        {required && <span className="ml-1 text-rose-500 font-bold">*</span>}
        {optional && (
          <span className="ml-1.5 text-[11px] font-normal text-[#7E776C]">
            (Optional)
          </span>
        )}
      </label>
    );
  }
);
Label.displayName = 'Label';
