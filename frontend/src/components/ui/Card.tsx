import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glass?: boolean;
}

export const Card: React.FC<CardProps> = ({ className, glass = false, children, ...props }) => {
  return (
    <div
      className={cn(
        'rounded-2xl p-6 transition-all duration-200',
        glass 
          ? 'bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] shadow-2xl shadow-black/50' 
          : 'bg-[#121214] border border-white/[0.08] shadow-xl shadow-black/20',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
