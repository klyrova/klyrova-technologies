import { useState, type FormEvent } from 'react';
import { consultationSchema } from '../../shared/validation';
import { trackEvent } from '../../lib/analytics';
import { buildWhatsAppMessageUrl, launchWhatsAppLink } from '../../lib/whatsapp';
import { Button } from '../ui/Button';
import { Toast, type ToastMessage } from '../ui/Toast';

const TIME_SLOTS = [
  '10:00 AM – 11:00 AM',
  '11:30 AM – 12:30 PM',
  '02:00 PM – 03:00 PM',
  '04:00 PM – 05:00 PM',
  '06:00 PM – 07:00 PM',
];

const TIME_ZONES = [
  'IST (UTC+5:30) — India',
  'GST (UTC+4:00) — UAE / Gulf',
  'GMT / BST — UK',
  'CET / CEST — Europe',
  'EST / EDT — US Eastern',
  'PST / PDT — US Pacific',
  'SGT (UTC+8:00) — Singapore',
];

export function ConsultationForm() {
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState(tomorrow);
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[0]);
  const [timeZone, setTimeZone] = useState(TIME_ZONES[0]);
  const [topic, setTopic] = useState('');
  const [sendToWhatsApp, setSendToWhatsApp] = useState(true);
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setToast(null);
    setLastWhatsAppUrl(null);

    const payload = {
      name,
      email,
      phone: phone || undefined,
      preferred_date: preferredDate,
      preferred_time: preferredTime,
      time_zone: timeZone,
      topic,
      website_honeypot: honeypot,
    };

    const parsed = consultationSchema.safeParse(payload);
    if (!parsed.success) {
      setToast({
        type: 'error',
        text: parsed.error.issues[0]?.message || 'Please check the highlighted fields.',
      });
      return;
    }

    const whatsappUrl = buildWhatsAppMessageUrl([
      'Hello KLYROVA Technologies — Consultation Request',
      `Name: ${parsed.data.name}`,
      `Email: ${parsed.data.email}`,
      parsed.data.phone ? `Phone: ${parsed.data.phone}` : null,
      `Preferred Date: ${parsed.data.preferred_date}`,
      `Preferred Slot: ${parsed.data.preferred_time}`,
      `Time Zone: ${parsed.data.time_zone}`,
      `Topic: ${parsed.data.topic}`,
    ]);

    if (sendToWhatsApp && !parsed.data.website_honeypot) {
      setLastWhatsAppUrl(whatsappUrl);
      launchWhatsAppLink(whatsappUrl);
      trackEvent('whatsapp_clicked', { location: 'consultation_form_submit' });
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
        keepalive: true,
      });
      const json = (await res.json()) as { ok: boolean; message?: string; error?: string };
      if (!res.ok || !json.ok) {
        setToast({ type: 'error', text: json.error || 'Could not request consultation.' });
        return;
      }

      trackEvent('consultation_booked', { time_zone: timeZone });
      const sentToWa = sendToWhatsApp && !parsed.data.website_honeypot;
      setToast({
        type: 'success',
        title: sentToWa
          ? 'Consultation saved & prepared for WhatsApp'
          : 'Consultation request saved',
        text:
          json.message ||
          'Consultation request received. We will send a calendar confirmation shortly.',
        channels: sentToWa
          ? [
              'Saved securely to the KLYROVA backend',
              'Pre-filled WhatsApp booking opened (+91 90329 26925)',
            ]
          : ['Saved securely to the KLYROVA backend'],
        actionHref: sentToWa ? whatsappUrl : undefined,
        actionLabel: sentToWa ? 'Open Request in WhatsApp' : undefined,
      });
      setName('');
      setEmail('');
      setPhone('');
      setTopic('');
    } catch {
      setToast({ type: 'error', text: 'Network error. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="consult-name" className="block text-sm font-medium text-slate-200">
            Full Name <span className="text-[#38BDF8]">*</span>
          </label>
          <input
            id="consult-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#38BDF8] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="consult-email" className="block text-sm font-medium text-slate-200">
            Email Address <span className="text-[#38BDF8]">*</span>
          </label>
          <input
            id="consult-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#38BDF8] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="consult-date" className="block text-sm font-medium text-slate-200">
            Preferred Date <span className="text-[#38BDF8]">*</span>
          </label>
          <input
            id="consult-date"
            type="date"
            min={tomorrow}
            required
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="consult-time" className="block text-sm font-medium text-slate-200">
            Preferred Slot <span className="text-[#38BDF8]">*</span>
          </label>
          <select
            id="consult-time"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="consult-tz" className="block text-sm font-medium text-slate-200">
            Time Zone <span className="text-[#38BDF8]">*</span>
          </label>
          <select
            id="consult-tz"
            value={timeZone}
            onChange={(e) => setTimeZone(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
          >
            {TIME_ZONES.map((tz) => (
              <option key={tz} value={tz}>
                {tz}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="consult-phone" className="block text-sm font-medium text-slate-200">
          Phone / WhatsApp (Optional — helpful if you prefer a quick call)
        </label>
        <input
          id="consult-phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+91 90000 00000"
          className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#38BDF8] focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="consult-topic" className="block text-sm font-medium text-slate-200">
          Discussion Topic <span className="text-[#38BDF8]">*</span>
        </label>
        <textarea
          id="consult-topic"
          rows={3}
          required
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="What would you like to cover in our 30-minute consultation?"
          className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#38BDF8] focus:outline-none"
        />
      </div>

      <label className="flex items-start gap-2.5 text-sm text-slate-300 cursor-pointer">
        <input
          type="checkbox"
          checked={sendToWhatsApp}
          onChange={(e) => setSendToWhatsApp(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-slate-600 bg-[#0B1220] text-[#2563EB] focus:ring-[#38BDF8]"
        />
        <span>Also open this consultation request in WhatsApp (+91 90329 26925)</span>
      </label>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" variant="primary" size="lg" disabled={submitting}>
          {submitting ? 'Requesting Slot...' : 'Request Free Consultation'}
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
