import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { servicesData } from '../../content/services';
import { projectRequestSchema } from '../../shared/validation';
import { trackEvent } from '../../lib/analytics';
import { buildWhatsAppMessageUrl, launchWhatsAppLink } from '../../lib/whatsapp';
import { Button } from '../ui/Button';
import { Toast, type ToastMessage } from '../ui/Toast';

const FEATURE_OPTIONS = [
  'User accounts & login',
  'Admin dashboard & reporting',
  'Online payments / invoicing',
  'AI assistant or document processing',
  'Automated email / WhatsApp notifications',
  'Third-party API / CRM integration',
  'SEO & analytics setup',
];

const BUDGET_RANGES = [
  'Under $1,500 (Focused Website / Script)',
  '$1,500 – $3,500',
  '$3,500 – $8,000',
  '$8,000+ (Comprehensive System)',
  'Not sure yet — looking for guidance',
];

const TIMELINES = [
  'Within 1 month',
  '1–2 months',
  '2–3 months',
  'Flexible / Exploring options',
];

interface ProjectWizardProps {
  defaultService?: string;
}

export function ProjectWizard({ defaultService }: ProjectWizardProps) {
  const [step, setStep] = useState(1);
  const [projectType, setProjectType] = useState(
    defaultService || servicesData[0].title
  );
  const [goals, setGoals] = useState('');
  const [features, setFeatures] = useState<string[]>([]);
  const [budgetRange, setBudgetRange] = useState(BUDGET_RANGES[1]);
  const [timeline, setTimeline] = useState(TIMELINES[1]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');
  const [sendToWhatsApp, setSendToWhatsApp] = useState(true);
  const [honeypot, setHoneypot] = useState('');

  const [stepError, setStepError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState<string | null>(null);

  function toggleFeature(item: string) {
    setFeatures((prev) =>
      prev.includes(item) ? prev.filter((f) => f !== item) : [...prev, item]
    );
  }

  function nextStep() {
    setStepError('');
    if (step === 1 && goals.trim().length < 10) {
      setStepError('Please describe your goals in at least 10 characters before continuing.');
      return;
    }
    setStep((s) => Math.min(4, s + 1));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStepError('');
    setToast(null);
    setLastWhatsAppUrl(null);

    const payload = {
      name,
      email,
      phone: phone || undefined,
      company: company || undefined,
      project_type: projectType,
      goals,
      features,
      budget_range: budgetRange,
      timeline,
      notes: notes || undefined,
      website_honeypot: honeypot,
    };

    const parsed = projectRequestSchema.safeParse(payload);
    if (!parsed.success) {
      setToast({
        type: 'error',
        text: parsed.error.issues[0]?.message || 'Please check your contact details.',
      });
      return;
    }

    const whatsappUrl = buildWhatsAppMessageUrl([
      'Hello KLYROVA Technologies — New Project Brief',
      `Name: ${parsed.data.name}`,
      `Email: ${parsed.data.email}`,
      parsed.data.phone ? `Phone: ${parsed.data.phone}` : null,
      parsed.data.company ? `Organisation: ${parsed.data.company}` : null,
      `Service: ${parsed.data.project_type}`,
      `Goals: ${parsed.data.goals}`,
      parsed.data.features.length > 0 ? `Features: ${parsed.data.features.join(', ')}` : null,
      `Budget Range: ${parsed.data.budget_range}`,
      `Timeline: ${parsed.data.timeline}`,
      parsed.data.notes ? `Notes: ${parsed.data.notes}` : null,
    ]);

    if (sendToWhatsApp && !parsed.data.website_honeypot) {
      setLastWhatsAppUrl(whatsappUrl);
      launchWhatsAppLink(whatsappUrl);
      trackEvent('whatsapp_clicked', { location: 'project_wizard_submit' });
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/project-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
        keepalive: true,
      });
      const json = (await res.json()) as { ok: boolean; message?: string; error?: string };
      if (!res.ok || !json.ok) {
        setToast({ type: 'error', text: json.error || 'Could not submit project brief.' });
        return;
      }

      trackEvent('project_brief_submitted', {
        project_type: projectType,
        budget_range: budgetRange,
      });
      const sentToWa = sendToWhatsApp && !parsed.data.website_honeypot;
      setToast({
        type: 'success',
        title: sentToWa
          ? 'Project brief saved & prepared for WhatsApp'
          : 'Project brief saved to KLYROVA',
        text:
          json.message ||
          'Your project brief has been received. We will review your scope and respond within 1 business day.',
        channels: sentToWa
          ? [
              'Saved securely to the KLYROVA backend',
              'Pre-filled WhatsApp brief opened (+91 90329 26925)',
            ]
          : ['Saved securely to the KLYROVA backend'],
        actionHref: sentToWa ? whatsappUrl : undefined,
        actionLabel: sentToWa ? 'Open Brief in WhatsApp' : undefined,
      });
      setStep(1);
      setGoals('');
      setFeatures([]);
      setName('');
      setEmail('');
      setPhone('');
      setCompany('');
      setNotes('');
    } catch {
      setToast({ type: 'error', text: 'Network error. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  }

  const steps = ['Service & Goal', 'Features', 'Budget & Timeline', 'Contact Details'];

  return (
    <div className="space-y-6">
      {/* Accessible Stepper */}
      <nav aria-label="Project brief steps">
        <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {steps.map((label, index) => {
            const num = index + 1;
            const isCurrent = step === num;
            const isCompleted = step > num;
            return (
              <li key={label}>
                <button
                  type="button"
                  onClick={() => {
                    if (num < step) setStep(num);
                  }}
                  disabled={num > step}
                  className={`flex w-full items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                    isCurrent
                      ? 'border-[#38BDF8] bg-[#2563EB]/20 text-white'
                      : isCompleted
                        ? 'border-slate-700 bg-[#0B1220] text-[#38BDF8] cursor-pointer hover:border-slate-600'
                        : 'border-slate-800 bg-[#0B1220]/60 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <span className="font-mono tabular-nums">
                    {isCompleted ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : `0${num}.`}
                  </span>
                  <span className="truncate">{label}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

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

        {step === 1 && (
          <div className="space-y-5">
            <div>
              <label htmlFor="wizard-type" className="block text-sm font-medium text-slate-200">
                Primary Service Needed
              </label>
              <select
                id="wizard-type"
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
              >
                {servicesData.map((s) => (
                  <option key={s.slug} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="wizard-goals" className="block text-sm font-medium text-slate-200">
                What problem are you solving or what are you building? <span className="text-[#38BDF8]">*</span>
              </label>
              <textarea
                id="wizard-goals"
                rows={4}
                value={goals}
                onChange={(e) => setGoals(e.target.value)}
                placeholder="Describe who will use it and the key outcome you want to achieve."
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#38BDF8] focus:outline-none"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-3">
            <p className="text-sm font-medium text-slate-200">
              Select any capabilities you expect to include (optional)
            </p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {FEATURE_OPTIONS.map((item) => {
                const checked = features.includes(item);
                return (
                  <label
                    key={item}
                    className={`flex items-center gap-3 rounded-lg border px-3.5 py-2.5 text-sm cursor-pointer transition-colors ${
                      checked
                        ? 'border-[#38BDF8] bg-[#2563EB]/15 text-white'
                        : 'border-slate-700 bg-[#0B1220] text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleFeature(item)}
                      className="h-4 w-4 rounded border-slate-600 bg-[#0B1220] text-[#2563EB] focus:ring-[#38BDF8]"
                    />
                    <span>{item}</span>
                  </label>
                );
              })}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="wizard-budget" className="block text-sm font-medium text-slate-200">
                Indicative Budget Range
              </label>
              <select
                id="wizard-budget"
                value={budgetRange}
                onChange={(e) => setBudgetRange(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
              >
                {BUDGET_RANGES.map((range) => (
                  <option key={range} value={range}>
                    {range}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="wizard-timeline" className="block text-sm font-medium text-slate-200">
                Target Timeline
              </label>
              <select
                id="wizard-timeline"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
              >
                {TIMELINES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="wizard-notes" className="block text-sm font-medium text-slate-200">
                Reference Links or Extra Context (Optional)
              </label>
              <textarea
                id="wizard-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share any existing website URLs or helpful notes."
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#38BDF8] focus:outline-none"
              />
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="wizard-name" className="block text-sm font-medium text-slate-200">
                Full Name <span className="text-[#38BDF8]">*</span>
              </label>
              <input
                id="wizard-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#38BDF8] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="wizard-email" className="block text-sm font-medium text-slate-200">
                Email Address <span className="text-[#38BDF8]">*</span>
              </label>
              <input
                id="wizard-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#38BDF8] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="wizard-phone" className="block text-sm font-medium text-slate-200">
                Phone / WhatsApp (Optional)
              </label>
              <input
                id="wizard-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 90000 00000"
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#38BDF8] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="wizard-company" className="block text-sm font-medium text-slate-200">
                Organisation (Optional)
              </label>
              <input
                id="wizard-company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Business or school name"
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#38BDF8] focus:outline-none"
              />
            </div>
          </div>
        )}

        {step === 4 && (
          <label className="flex items-start gap-2.5 text-sm text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={sendToWhatsApp}
              onChange={(e) => setSendToWhatsApp(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-600 bg-[#0B1220] text-[#2563EB] focus:ring-[#38BDF8]"
            />
            <span>Also open this project brief in WhatsApp (+91 90329 26925)</span>
          </label>
        )}

        {stepError && (
          <p role="alert" className="text-sm text-rose-400">
            {stepError}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          {step > 1 ? (
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setStepError('');
                setStep((s) => s - 1);
              }}
            >
              Previous
            </Button>
          ) : (
            <div />
          )}

          <div className="flex flex-wrap items-center gap-3">
            {lastWhatsAppUrl && (
              <Button
                href={lastWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
              >
                Open Brief in WhatsApp
              </Button>
            )}
            {step < 4 ? (
              <Button type="button" variant="primary" onClick={nextStep}>
                Continue
              </Button>
            ) : (
              <Button type="submit" variant="primary" size="lg" disabled={submitting}>
                {submitting ? 'Submitting Brief...' : 'Submit Project Brief'}
              </Button>
            )}
          </div>
        </div>

        <Toast toast={toast} onDismiss={() => setToast(null)} />
      </form>
    </div>
  );
}
