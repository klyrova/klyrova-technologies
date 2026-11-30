import type { ReactNode } from 'react';

interface SectionHeaderProps {
  kicker?: string;
  title: ReactNode;
  subtitle?: string;
  tone?: 'dark' | 'light';
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeader({
  kicker,
  title,
  subtitle,
  tone = 'dark',
  align = 'left',
  className = '',
}: SectionHeaderProps) {
  const isDark = tone === 'dark';
  const alignClasses = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl ${alignClasses} ${className}`}>
      {kicker && (
        <p
          className={`mb-3 text-sm font-medium tracking-wide ${
            isDark ? 'text-[#38BDF8]' : 'text-[#2563EB]'
          }`}
        >
          {kicker}
        </p>
      )}
      <h2
        className={`text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl ${
          isDark ? 'text-[#F8FAFC]' : 'text-[#0B1220]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
