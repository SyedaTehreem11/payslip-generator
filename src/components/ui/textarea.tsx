import * as React from 'react';
import { cn } from '../../utils/cn';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          'w-full rounded-xl border border-[#DCD5C5] bg-white px-3.5 py-2.5 text-sm text-[#2D2D2D] placeholder:text-[#9E988E] transition-all duration-150',
          'focus:border-[#B8860B] focus:outline-none focus:ring-2 focus:ring-[#C5A059]/20',
          'hover:border-[#C5A059] disabled:cursor-not-allowed disabled:bg-[#FAF9F6] disabled:text-[#9E988E]',
          'min-h-[80px] resize-y',
          className
        )}
        {...props}
      />
    );
  }
);
Textarea.displayName = 'Textarea';
