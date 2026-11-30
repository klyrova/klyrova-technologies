import { useState, type FormEvent } from 'react';
import { useSubmit } from '@formspree/react';
import { servicesData } from '../../content/services';
import { enquirySchema } from '../../shared/validation';
import { trackEvent } from '../../lib/analytics';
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
  const [honeypot, setHoneypot] = useState('');

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const submitToFormspree = useSubmit('xoedovbj');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setToast(null);
    setFieldErrors({});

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

    setSubmitting(true);
    try {
      const result = await submitToFormspree(e);
      if (result.kind === 'error') {
        const nextErrors: Record<string, string> = {};
        for (const [field, errors] of result.getAllFieldErrors()) {
          if (errors[0]) nextErrors[String(field)] = errors[0].message;
        }
        setFieldErrors(nextErrors);
        setToast({
          type: 'error',
          text:
            result.getFormErrors()[0]?.message ||
            Object.values(nextErrors)[0] ||
            'Unable to submit enquiry right now.',
        });
        return;
      }

      trackEvent('enquiry_submitted', { service: serviceInterest });
      setToast({
        type: 'success',
        title: 'Message sent to KLYROVA',
        text: 'Thank you. Your enquiry has been received and we will respond within 1 business day.',
        channels: ['Submitted securely through Formspree'],
      });
      setName('');
      setEmail('');
      setPhone('');
      setCompany('');
      setMessage('');
    } catch (error) {
      setToast({
        type: 'error',
        text: error instanceof Error ? error.message : 'Network error. Please try again.',
      });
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
          name="_gotcha"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>
      <input type="hidden" name="source_page" value={sourcePage} />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className="block text-sm font-medium text-slate-200">
            Full Name <span className="text-[#38BDF8]">*</span>
          </label>
          <input
            id="enquiry-name"
            type="text"
            name="name"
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
            name="email"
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
            Phone (Optional)
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            name="phone"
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
            name="company"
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
          name="service_interest"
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
          name="message"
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

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" variant="primary" size="lg" disabled={submitting}>
          {submitting ? 'Sending Enquiry...' : 'Send Message'}
        </Button>
      </div>

      <Toast toast={toast} onDismiss={() => setToast(null)} showInlineSuccess={false} />
    </form>
  );
}
