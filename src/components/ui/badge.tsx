import * as React from 'react';
import { cn } from '../../utils/cn';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'teal' | 'secondary' | 'outline' | 'success';
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = 'primary',
  children,
  ...props
}) => {
  const variants = {
    primary: 'bg-[#FAF4E6] text-[#8B6508] border-[#E8D7B0]',
    teal: 'bg-[#FAF6EC] text-[#996515] border-[#E6D4AA]',
    secondary: 'bg-[#FAF9F6] text-[#2D2D2D] border-[#EAE6DC]',
    outline: 'bg-transparent text-[#2D2D2D] border-[#DCD5C5]',
    success: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
