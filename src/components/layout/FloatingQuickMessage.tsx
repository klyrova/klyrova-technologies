import { siteConfig } from '../../config/siteConfig';
import { trackEvent } from '../../lib/analytics';

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 shrink-0"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 shrink-0"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function FloatingQuickMessage() {
  return (
    <aside
      aria-label="Quick message channels"
      className="fixed bottom-4 right-4 z-40 flex items-center gap-2 sm:bottom-6 sm:right-6"
    >
      <a
        href={siteConfig.contact.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Quick message on WhatsApp"
        onClick={() => trackEvent('whatsapp_clicked', { location: 'floating_bar' })}
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-[#0B1220]/95 px-3 py-2.5 text-sm font-medium text-[#F8FAFC] shadow-lg shadow-black/40 backdrop-blur-md transition-all duration-150 hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-[#111B2E] focus-visible:outline-2 focus-visible:outline-[#38BDF8] focus-visible:outline-offset-2 sm:px-4 whitespace-nowrap shrink-0"
      >
        <span className="text-emerald-400">
          <WhatsAppIcon />
        </span>
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      <a
        href={siteConfig.contact.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Quick message on Instagram"
        onClick={() => trackEvent('instagram_clicked', { location: 'floating_bar' })}
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-xl border border-slate-700/90 bg-[#0B1220]/95 px-3 py-2.5 text-sm font-medium text-[#F8FAFC] shadow-lg shadow-black/40 backdrop-blur-md transition-all duration-150 hover:-translate-y-0.5 hover:border-[#38BDF8] hover:bg-[#111B2E] focus-visible:outline-2 focus-visible:outline-[#38BDF8] focus-visible:outline-offset-2 sm:px-4 whitespace-nowrap shrink-0"
      >
        <span className="text-[#38BDF8]">
          <InstagramIcon />
        </span>
        <span className="hidden sm:inline">Instagram</span>
      </a>
    </aside>
  );
}
