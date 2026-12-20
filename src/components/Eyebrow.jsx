import React from 'react';

export default function Eyebrow({ children, dark = false, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-2 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] ${
        dark
          ? 'border border-white/15 bg-white/10 text-white backdrop-blur-sm'
          : 'border border-paper-line bg-white text-ink'
      } ${className}`}
    >
      <span
        className={`inline-block h-1.5 w-1.5 ${
          dark ? 'bg-lime-plug' : 'bg-ink'
        }`}
      />
      {children}
    </span>
  );
}
