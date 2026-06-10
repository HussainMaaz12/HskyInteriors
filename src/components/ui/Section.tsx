import React from 'react';
import { cn } from '../../lib/utils';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  containerClassName?: string;
  id?: string;
}

export function Section({ children, className, containerClassName, id, ...props }: SectionProps) {
  return (
    <section id={id} className={cn('py-20 md:py-32', className)} {...props}>
      <div className={cn('mx-auto max-w-7xl px-4 sm:px-6 lg:px-8', containerClassName)}>
        {children}
      </div>
    </section>
  );
}
