import React from 'react';
import { cn } from '@/lib/utils';

const TikTokIcon = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={cn("w-6 h-6", className)}
    {...props}
  >
    <path d="M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 12.32 10a4.28 4.28 0 0 1-4.28 4.28A4.28 4.28 0 0 1 3.76 10a4.28 4.28 0 0 1 4.28-4.28v3.22a1.09 1.09 0 0 0 1.08 1.08A1.09 1.09 0 0 0 10.2 10V1.45a6.83 6.83 0 0 0-4.71 2.13 6.83 6.83 0 0 0-2.13 4.71 6.83 6.83 0 0 0 2.13 4.71 6.83 6.83 0 0 0 4.71 2.13 6.83 6.83 0 0 0 4.71-2.13 6.83 6.83 0 0 0 2.13-4.71V5.82h-1.63a.5.5 0 0 1-.4-.8.5.5 0 0 1 .4-.8h1.63z"></path>
  </svg>
);

export default TikTokIcon;
