import { useEffect, useState, type FormEvent } from 'react';
import { productsData } from '../../content/products';
import { waitlistSchema } from '../../shared/validation';
import { trackEvent } from '../../lib/analytics';
import { Button } from '../ui/Button';
import { Toast, type ToastMessage } from '../ui/Toast';

interface WaitlistFormProps {
  selectedProduct?: string;
}

export function WaitlistForm({ selectedProduct }: WaitlistFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [productInterest, setProductInterest] = useState(
    selectedProduct || productsData[0].name
  );
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    if (selectedProduct) {
      setProductInterest(selectedProduct);
    }
  }, [selectedProduct]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setToast(null);

    const parsed = waitlistSchema.safeParse({
      name: name.trim() || undefined,
      email,
      product_interest: productInterest,
      website_honeypot: honeypot,
    });

    if (!parsed.success) {
      setToast({
        type: 'error',
        text: parsed.error.issues[0]?.message || 'Please enter a valid email address.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      const json = (await res.json()) as { ok: boolean; message?: string; error?: string };
      if (!res.ok || !json.ok) {
        setToast({ type: 'error', text: json.error || 'Could not join waitlist right now.' });
        return;
      }

      trackEvent('waitlist_joined', { product: productInterest });
      setToast({
        type: 'success',
        text: json.message || 'You are on the early-access waitlist.',
      });
      setName('');
      setEmail('');
    } catch {
      setToast({ type: 'error', text: 'Network error. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="waitlist-name" className="block text-sm font-medium text-slate-200">
            Name (Optional)
          </label>
          <input
            id="waitlist-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#38BDF8] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="waitlist-email" className="block text-sm font-medium text-slate-200">
            Email Address <span className="text-[#38BDF8]">*</span>
          </label>
          <input
            id="waitlist-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#38BDF8] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="waitlist-product" className="block text-sm font-medium text-slate-200">
            Product Interest
          </label>
          <select
            id="waitlist-product"
            value={productInterest}
            onChange={(e) => setProductInterest(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
          >
            {productsData.map((p) => (
              <option key={p.id} value={p.name}>
                {p.name}
              </option>
            ))}
            <option value="All KLYROVA Products">All KLYROVA Products</option>
          </select>
        </div>
      </div>

      <Button type="submit" variant="primary" disabled={submitting}>
        {submitting ? 'Joining Waitlist...' : 'Join Early-Access Waitlist'}
      </Button>

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </form>
  );
}
