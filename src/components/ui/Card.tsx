import type { ReactNode } from 'react';

interface CardProps {
  tone?: 'dark' | 'light';
  interactive?: boolean;
  className?: string;
  children: ReactNode;
}

export function Card({
  tone = 'dark',
  interactive = true,
  className = '',
  children,
}: CardProps) {
  const base =
    tone === 'dark'
      ? 'bg-[#111B2E]/90 border border-slate-800/90 text-[#F8FAFC]'
      : 'bg-white border border-slate-200 text-[#0B1220]';

  const hover = interactive
    ? tone === 'dark'
      ? 'transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/50 hover:shadow-lg hover:shadow-[#0057FF]/10'
      : 'transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:shadow-md hover:shadow-slate-200/70'
    : '';

  return <div className={`rounded-xl p-6 sm:p-7 ${base} ${hover} ${className}`}>{children}</div>;
}
