import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { Button } from '../ui/Button';
import { trackEvent } from '../../lib/analytics';

export function BrandLogo() {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <span className="inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight text-[#F8FAFC] whitespace-nowrap shrink-0">
        <span className="text-[#0057FF]">K</span>
        <span>KLYROVA</span>
      </span>
    );
  }

  return (
    <img
      src={siteConfig.logoPath}
      alt="KLYROVA Technologies"
      onError={() => setImgError(true)}
      className="h-8 w-auto object-contain mix-blend-screen select-none sm:h-9"
    />
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#050811]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand wordmark / official logo */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#38BDF8] rounded"
          aria-label="KLYROVA Technologies Home"
        >
          <BrandLogo />
        </Link>

        {/* Zone 2: Primary navigation links (desktop) */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
          {siteConfig.navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 py-1 border-b-2 ${
                  isActive
                    ? 'text-[#38BDF8] border-[#38BDF8]'
                    : 'text-slate-300 border-transparent hover:text-white hover:border-slate-500'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:block">
            <Button
              to="/contact"
              variant="primary"
              onClick={() => trackEvent('cta_clicked', { location: 'header' })}
            >
              Start a Project
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 text-slate-200 hover:border-slate-700 hover:text-white lg:hidden cursor-pointer"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-slate-800 bg-[#050811] px-4 pb-6 pt-4 lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {siteConfig.navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#111B2E] text-[#38BDF8]'
                      : 'text-slate-200 hover:bg-[#111B2E]/60 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 pt-4 border-t border-slate-800/80">
            <Button
              to="/contact"
              variant="primary"
              className="w-full"
              onClick={() => {
                trackEvent('cta_clicked', { location: 'mobile_drawer' });
                setMobileOpen(false);
              }}
            >
              Start a Project
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
