import React from 'react';
import { cn } from "@/lib/utils";

type LogoProps = {
    className?: string;
    iconClassName?: string;
    textClassName?: string;
    variant?: 'color' | 'white';
}

const Logo = ({ className, iconClassName, textClassName, variant = 'color' }: LogoProps) => (
  <div className={cn("flex items-center justify-center gap-2", className)}>
    <svg
      width="40"
      height="40"
      viewBox="0 0 50 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", iconClassName)}
    >
      <path
        d="M25 5 L45 25 L25 45 L5 25 Z"
        stroke={variant === 'white' ? 'white' : 'hsl(var(--primary))'}
        strokeWidth="4"
        fill="none"
      />
       <path
        d="M25 5 L5 25 L25 45 L45 25 Z"
        fill={variant === 'white' ? 'white' : 'hsl(var(--primary))'}
        fillOpacity="0.1"
      />
    </svg>
    <span className={cn(
        "font-headline text-2xl md:text-3xl font-bold uppercase tracking-wider",
        variant === 'white' ? 'text-white' : 'text-foreground',
        textClassName
        )}>
      Terra Capital MID
    </span>
  </div>
);

export default Logo;
