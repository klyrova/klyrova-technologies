import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { trackEvent } from '../../lib/analytics';
import { BrandLogo } from './Header';

export function Footer() {
  return (
    <footer className="border-t border-slate-800/90 bg-[#050811] text-slate-300">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Column 1: Brand summary */}
          <div className="md:col-span-5 space-y-3">
            <Link to="/" className="inline-block" aria-label="KLYROVA Technologies Home">
              <BrandLogo />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              {siteConfig.description}
            </p>
            <p className="text-sm font-medium text-[#F8FAFC]">
              Where <span className="text-[#38BDF8]">Innovation</span> Meets{' '}
              <span className="text-[#38BDF8]">Intelligence</span>.
            </p>
          </div>

          {/* Column 2: Explore & Legal */}
          <div className="grid grid-cols-2 gap-8 md:col-span-4">
            <div>
              <h3 className="text-sm font-semibold text-white">Explore</h3>
              <ul className="mt-3.5 space-y-2.5 text-sm">
                {siteConfig.footerLinks.explore.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-slate-400 hover:text-[#38BDF8] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white">Trust & Legal</h3>
              <ul className="mt-3.5 space-y-2.5 text-sm">
                {siteConfig.footerLinks.legal.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-slate-400 hover:text-[#38BDF8] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 3: Direct Contact & Support */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Direct Contact</h3>
            <div className="space-y-2.5 text-sm">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-2 text-slate-300 hover:text-[#38BDF8] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                <span>{siteConfig.contact.email}</span>
              </a>
              <div className="flex items-start gap-2 text-slate-300">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 tabular-nums">
                  {siteConfig.contact.phones.map((phone, idx) => (
                    <span key={phone.display} className="inline-flex items-center">
                      <a
                        href={phone.whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent('whatsapp_clicked', {
                            location: 'footer',
                            number: phone.display,
                          })
                        }
                        className="hover:text-[#38BDF8] transition-colors whitespace-nowrap"
                      >
                        {phone.display}
                      </a>
                      {idx < siteConfig.contact.phones.length - 1 && (
                        <span aria-hidden="true" className="text-slate-500">
                          ,
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-5 pt-2 text-sm">
              <a
                href={siteConfig.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
              >
                <span>Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} KLYROVA Technologies. All rights reserved.</p>
          <p>{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
