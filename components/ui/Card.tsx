import React, { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  glass?: boolean;
  hoverable?: boolean;
}

export function Card({ className, glass = false, hoverable = false, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-3xl border border-warm-border p-5 transition-all duration-300',
        glass
          ? 'bg-white/80 backdrop-blur-md shadow-warm-sm'
          : 'bg-warm-card shadow-warm-sm',
        hoverable && 'hover:shadow-warm-md hover:border-warm-borderHover hover:-translate-y-0.5',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('flex items-center justify-between pb-3 mb-3 border-b border-warm-border/60', className)} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({ className, children, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3 className={cn('text-lg font-serif font-semibold text-warm-heading flex items-center gap-2', className)} {...props}>
      {children}
    </h3>
  );
}
