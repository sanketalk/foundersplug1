import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

/**
 * Signature split editorial button matching the reference:
 * [ LABEL ] [ → ]
 */
export default function ActionButton({
  children,
  to,
  href,
  onClick,
  variant = 'lime',
  icon = 'arrow',
  className = '',
  type = 'button',
  external = false,
}) {
  const Icon = icon === 'up-right' ? ArrowUpRight : ArrowRight;

  const variants = {
    lime: {
      body: 'bg-lime-plug text-ink hover:bg-lime-bright',
      cap: 'bg-ink text-white group-hover:bg-ink-soft',
    },
    dark: {
      body: 'bg-ink text-white hover:bg-ink-soft',
      cap: 'bg-lime-plug text-ink group-hover:bg-lime-bright',
    },
    white: {
      body: 'bg-white text-ink hover:bg-paper-soft',
      cap: 'bg-ink text-white group-hover:bg-ink-soft',
    },
    outline: {
      body: 'border border-ink/20 bg-transparent text-ink hover:border-ink hover:bg-ink/5',
      cap: 'bg-ink text-white group-hover:bg-lime-plug group-hover:text-ink',
    },
  };

  const styles = variants[variant] || variants.lime;
  const content = (
    <>
      <span
        className={`flex h-11 items-center px-5 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors duration-200 ${styles.body}`}
      >
        {children}
      </span>
      <span
        className={`flex h-11 w-11 items-center justify-center transition-all duration-200 ${styles.cap}`}
      >
        <Icon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      </span>
    </>
  );

  const baseClass = `group inline-flex items-center gap-[3px] select-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-plug ${className}`;

  if (to) {
    return (
      <Link to={to} className={baseClass}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={baseClass}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={baseClass}>
      {content}
    </button>
  );
}
