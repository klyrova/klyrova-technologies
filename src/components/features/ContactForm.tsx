import { useState, type FormEvent } from 'react';
import { servicesData } from '../../content/services';
import { enquirySchema } from '../../shared/validation';
import { trackEvent } from '../../lib/analytics';
import { buildWhatsAppMessageUrl, launchWhatsAppLink } from '../../lib/whatsapp';
import { Button } from '../ui/Button';
import { Toast, type ToastMessage } from '../ui/Toast';

interface ContactFormProps {
  defaultService?: string;
  sourcePage?: string;
}

export function ContactForm({
  defaultService = servicesData[0].shortTitle,
  sourcePage = '/contact',
}: ContactFormProps) {
  const matchedService = servicesData.find(
    (s) => s.shortTitle === defaultService || s.title === defaultService
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [serviceInterest, setServiceInterest] = useState(
    matchedService ? matchedService.shortTitle : servicesData[0].shortTitle
  );
  const [message, setMessage] = useState('');
  const [sendToWhatsApp, setSendToWhatsApp] = useState(true);
  const [honeypot, setHoneypot] = useState('');

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setToast(null);
    setFieldErrors({});
    setLastWhatsAppUrl(null);

    const payload = {
      name,
      email,
      phone: phone || undefined,
      company: company || undefined,
      service_interest: serviceInterest,
      message,
      source_page: sourcePage,
      website_honeypot: honeypot,
    };

    const parsed = enquirySchema.safeParse(payload);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || 'form');
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setFieldErrors(nextErrors);
      setToast({
        type: 'error',
        text: parsed.error.issues[0]?.message || 'Please review the highlighted fields.',
      });
      return;
    }

    const whatsappUrl = buildWhatsAppMessageUrl([
      'Hello KLYROVA Technologies — New Enquiry',
      `Name: ${parsed.data.name}`,
      `Email: ${parsed.data.email}`,
      parsed.data.phone ? `Phone: ${parsed.data.phone}` : null,
      parsed.data.company ? `Organisation: ${parsed.data.company}` : null,
      `Service: ${parsed.data.service_interest}`,
      `Message: ${parsed.data.message}`,
    ]);

    if (sendToWhatsApp && !parsed.data.website_honeypot) {
      setLastWhatsAppUrl(whatsappUrl);
      launchWhatsAppLink(whatsappUrl);
      trackEvent('whatsapp_clicked', { location: 'contact_form_submit' });
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
        keepalive: true,
      });
      const json = (await res.json()) as { ok: boolean; message?: string; error?: string };
      if (!res.ok || !json.ok) {
        setToast({ type: 'error', text: json.error || 'Unable to submit enquiry right now.' });
        return;
      }

      trackEvent('enquiry_submitted', { service: serviceInterest });
      const sentToWa = sendToWhatsApp && !parsed.data.website_honeypot;
      setToast({
        type: 'success',
        title: sentToWa
          ? 'Message sent to KLYROVA & prepared for WhatsApp'
          : 'Message sent to KLYROVA',
        text:
          json.message ||
          'Thank you. Your enquiry has been received and we will respond within 1 business day.',
        channels: sentToWa
          ? [
              'Saved securely to the KLYROVA backend',
              'Pre-filled WhatsApp message opened (+91 90329 26925)',
            ]
          : ['Saved securely to the KLYROVA backend'],
        actionHref: sentToWa ? whatsappUrl : undefined,
        actionLabel: sentToWa ? 'Open Message in WhatsApp' : undefined,
      });
      setName('');
      setEmail('');
      setPhone('');
      setCompany('');
      setMessage('');
    } catch {
      setToast({ type: 'error', text: 'Network error. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className="block text-sm font-medium text-slate-200">
            Full Name <span className="text-[#38BDF8]">*</span>
          </label>
          <input
            id="enquiry-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            placeholder="Your name"
            className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#38BDF8] focus:outline-none"
          />
          {fieldErrors.name && (
            <p className="mt-1 text-xs text-rose-400">{fieldErrors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-email" className="block text-sm font-medium text-slate-200">
            Email Address <span className="text-[#38BDF8]">*</span>
          </label>
          <input
            id="enquiry-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            placeholder="you@company.com"
            className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#38BDF8] focus:outline-none"
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs text-rose-400">{fieldErrors.email}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-phone" className="block text-sm font-medium text-slate-200">
            Phone or WhatsApp (Optional)
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={Boolean(fieldErrors.phone)}
            placeholder="+91 90000 00000"
            className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#38BDF8] focus:outline-none"
          />
          {fieldErrors.phone && (
            <p className="mt-1 text-xs text-rose-400">{fieldErrors.phone}</p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-company" className="block text-sm font-medium text-slate-200">
            Organisation / Business Name
          </label>
          <input
            id="enquiry-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company or school name"
            className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#38BDF8] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-service" className="block text-sm font-medium text-slate-200">
          Area of Interest <span className="text-[#38BDF8]">*</span>
        </label>
        <select
          id="enquiry-service"
          value={serviceInterest}
          onChange={(e) => setServiceInterest(e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
        >
          {servicesData.map((s) => (
            <option key={s.slug} value={s.shortTitle}>
              {s.title}
            </option>
          ))}
          <option value="General Enquiry">General Enquiry / Not Sure Yet</option>
        </select>
      </div>

      <div>
        <label htmlFor="enquiry-message" className="block text-sm font-medium text-slate-200">
          How can we help? <span className="text-[#38BDF8]">*</span>
        </label>
        <textarea
          id="enquiry-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          placeholder="Tell us briefly about your business, what problem you want to solve, and your rough timeline."
          className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#38BDF8] focus:outline-none"
        />
        {fieldErrors.message && (
          <p className="mt-1 text-xs text-rose-400">{fieldErrors.message}</p>
        )}
      </div>

      <label className="flex items-start gap-2.5 text-sm text-slate-300 cursor-pointer">
        <input
          type="checkbox"
          checked={sendToWhatsApp}
          onChange={(e) => setSendToWhatsApp(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-slate-600 bg-[#0B1220] text-[#2563EB] focus:ring-[#38BDF8]"
        />
        <span>Also open this message in WhatsApp (+91 90329 26925) for faster reply</span>
      </label>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" variant="primary" size="lg" disabled={submitting}>
          {submitting ? 'Sending Enquiry...' : 'Send Message'}
        </Button>

        {lastWhatsAppUrl && (
          <Button
            href={lastWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            size="lg"
          >
            Open in WhatsApp
          </Button>
        )}
      </div>

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </form>
  );
}
