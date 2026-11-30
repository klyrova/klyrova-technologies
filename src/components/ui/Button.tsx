import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSurface = 'dark' | 'light';

interface ButtonBaseProps {
  variant?: ButtonVariant;
  surface?: ButtonSurface;
  size?: 'md' | 'lg';
  className?: string;
  children: ReactNode;
}

interface ButtonAsButton extends ButtonBaseProps {
  to?: never;
  href?: never;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: () => void;
}

interface ButtonAsLink extends ButtonBaseProps {
  to: string;
  href?: never;
  onClick?: () => void;
}

interface ButtonAsAnchor extends ButtonBaseProps {
  href: string;
  to?: never;
  target?: string;
  rel?: string;
  onClick?: () => void;
}

export type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

export function Button({
  variant = 'primary',
  surface = 'dark',
  size = 'md',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const sizeClasses =
    size === 'lg' ? 'px-6 py-3 text-sm font-semibold' : 'px-5 py-2.5 text-sm font-medium';

  const variantClasses: Record<ButtonVariant, string> = {
    primary:
      'bg-[#2563EB] text-white hover:bg-[#0057FF] active:translate-y-px shadow-sm shadow-[#0057FF]/20 border border-transparent',
    secondary:
      surface === 'dark'
        ? 'bg-[#111B2E] text-[#F8FAFC] border border-slate-700/80 hover:border-[#38BDF8]/60 hover:text-white'
        : 'bg-white text-[#0B1220] border border-slate-300 hover:border-[#2563EB] hover:text-[#2563EB]',
    ghost:
      surface === 'dark'
        ? 'bg-transparent text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
        : 'bg-transparent text-slate-700 hover:text-[#0B1220] hover:bg-slate-200/60 border border-transparent',
  };

  const baseClasses = `inline-flex items-center justify-center gap-2 rounded-lg whitespace-nowrap shrink-0 transition-all duration-150 ease-out focus-visible:outline-2 focus-visible:outline-[#38BDF8] focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer ${sizeClasses} ${variantClasses[variant]} ${className}`;

  if ('to' in rest && rest.to) {
    return (
      <Link to={rest.to} onClick={rest.onClick} className={baseClasses}>
        {children}
      </Link>
    );
  }

  if ('href' in rest && rest.href) {
    return (
      <a
        href={rest.href}
        target={rest.target}
        rel={rest.rel}
        onClick={rest.onClick}
        className={baseClasses}
      >
        {children}
      </a>
    );
  }

  const { type = 'button', disabled, onClick } = rest as ButtonAsButton;
  return (
    <button type={type} disabled={disabled} onClick={onClick} className={baseClasses}>
      {children}
    </button>
  );
}
