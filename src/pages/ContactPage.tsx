import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Clock, Globe, Mail, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { trackEvent } from '../lib/analytics';
import { ContactForm } from '../components/features/ContactForm';
import { Button } from '../components/ui/Button';
import { LayeredSvgBg } from '../components/ui/LayeredSvgBg';
import { Section } from '../components/ui/Section';
import { SeoHead } from '../components/ui/SeoHead';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const defaultService = searchParams.get('service') || undefined;

  return (
    <>
      <SeoHead
        title="Contact & Support"
        description="Send a message to KLYROVA Technologies for project enquiries, support, or consultations—saved to our backend and ready for WhatsApp."
        path="/contact"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact & Support', path: '/contact' },
        ]}
      />

      <Section tone="deep" background={<LayeredSvgBg variant="contact" />} className="py-16 md:py-24">
        <div className="hero-entrance max-w-3xl">
          <p className="text-sm font-medium text-[#38BDF8]">Contact & Support</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Let’s move your <span className="text-[#38BDF8]">idea forward</span>.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            Tell us what you want to build or need help with. Your message goes straight to our
            team and opens in WhatsApp for quick follow-up.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Single Clear Message Form */}
          <div className="lg:col-span-8 rounded-xl border border-slate-800 bg-[#111B2E]/95 p-6 sm:p-8">
            <div className="border-b border-slate-800 pb-4 mb-6">
              <h2 className="text-xl font-bold text-white">Send Us a Message</h2>
              <p className="mt-1 text-sm text-slate-400">
                For new projects, questions, or ongoing technical support.
              </p>
            </div>
            <ContactForm defaultService={defaultService} />
          </div>

          {/* Right: Direct Channels & Commitments */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-xl border border-slate-800 bg-[#0B1220] p-6 space-y-5">
              <h2 className="text-lg font-bold text-white">Direct Contact Channels</h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-400">Business Email</p>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="font-medium text-white hover:text-[#38BDF8]"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-slate-400">Phone & WhatsApp</p>
                    <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 font-medium text-white tabular-nums">
                      {siteConfig.contact.phones.map((phone, idx) => (
                        <span key={phone.display} className="inline-flex items-center">
                          <a
                            href={phone.tel}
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
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-400">Response Commitment</p>
                    <p className="text-slate-200">{siteConfig.contact.responseCommitment}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-400">Location & Hours</p>
                    <p className="text-slate-200">{siteConfig.contact.timezone}</p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Button
                  href={siteConfig.contact.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  className="w-full"
                  onClick={() => trackEvent('whatsapp_clicked', { location: 'contact_sidebar' })}
                >
                  Message on WhatsApp
                </Button>
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#0B1220] p-6">
              <h3 className="text-sm font-semibold text-white">Social Profiles</h3>
              <div className="mt-3 flex flex-col gap-2 text-sm">
                <a
                  href={siteConfig.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between text-slate-300 hover:text-[#38BDF8]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={siteConfig.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between text-slate-300 hover:text-[#38BDF8]"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
