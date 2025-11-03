
import React from 'react';

interface IconProps {
  className?: string;
}

const defaultClassName = "w-7 h-7";

export const FrameworkIcon: React.FC<IconProps> = ({ className = defaultClassName }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3L2 7l10 4 10-4-10-4z"></path>
    <path d="M2 17l10 4 10-4"></path>
    <path d="M2 12l10 4 10-4"></path>
  </svg>
);

export const KeyIcon: React.FC<IconProps> = ({ className = defaultClassName }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path>
  </svg>
);

export const IterateIcon: React.FC<IconProps> = ({ className = defaultClassName }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 12c0-2.2-1.8-4-4-4s-4 1.8-4 4 1.8 4 4 4 4-1.8 4-4Z"></path>
    <path d="M20 12h-4"></path>
    <path d="M4 12c0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 4-4 4-4-1.8-4-4Z"></path>
    <path d="M12 12H8"></path>
    <path d="M12 8V5c0-1.7-1.3-3-3-3S6 3.3 6 5v3"></path>
    <path d="M12 16v3c0 1.7 1.3 3 3 3s3-1.3 3-3v-3"></path>
  </svg>
);

export const MultimodalIcon: React.FC<IconProps> = ({ className = defaultClassName }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
    <circle cx="8.5" cy="8.5" r="1.5"></circle>
    <polyline points="21 15 16 10 5 21"></polyline>
    <line x1="12" y1="3" x2="12" y2="21"></line>
  </svg>
);

export const ShieldIcon: React.FC<IconProps> = ({ className = defaultClassName }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
  </svg>
);
