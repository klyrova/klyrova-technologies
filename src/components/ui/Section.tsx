import type { ReactNode } from 'react';

interface SectionProps {
  id?: string;
  tone?: 'deep' | 'dark' | 'light';
  className?: string;
  children: ReactNode;
  background?: ReactNode;
}

export function Section({
  id,
  tone = 'dark',
  className = '',
  children,
  background,
}: SectionProps) {
  const toneClasses = {
    deep: 'bg-[#050811] text-[#F8FAFC]',
    dark: 'bg-[#0B1220] text-[#F8FAFC]',
    light: 'bg-[#F8FAFC] text-[#0B1220]',
  }[tone];

  return (
    <section id={id} className={`relative overflow-hidden py-16 md:py-24 ${toneClasses} ${className}`}>
      {background}
      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}
