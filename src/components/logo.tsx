import React from 'react';

const Logo = () => (
  <div className="flex items-center justify-center gap-2">
    <svg
      width="40"
      height="40"
      viewBox="0 0 50 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
    >
      <path
        d="M25 5 L45 25 L25 45 L5 25 Z"
        stroke="hsl(var(--primary))"
        strokeWidth="4"
        fill="none"
      />
       <path
        d="M25 5 L5 25 L25 45 L45 25 Z"
        fill="hsl(var(--primary))"
        fillOpacity="0.1"
      />
    </svg>
    <span className="font-headline text-2xl md:text-3xl font-bold uppercase tracking-wider text-foreground">
      Terra Capital MID
    </span>
  </div>
);

export default Logo;
