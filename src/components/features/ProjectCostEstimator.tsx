import { useMemo, useState, type FormEvent } from 'react';
import { Calculator, Info } from 'lucide-react';
import { calculateEstimate, estimatorConfig } from '../../config/estimatorConfig';
import { estimatorLeadSchema } from '../../shared/validation';
import { trackEvent } from '../../lib/analytics';
import { Button } from '../ui/Button';
import { Toast, type ToastMessage } from '../ui/Toast';

export function ProjectCostEstimator() {
  const [projectTypeId, setProjectTypeId] = useState(estimatorConfig.projectTypes[0].id);
  const [moduleScaleId, setModuleScaleId] = useState(estimatorConfig.moduleScales[0].id);
  const [featureIds, setFeatureIds] = useState<string[]>([]);
  const [designLevelId, setDesignLevelId] = useState(estimatorConfig.designLevels[0].id);
  const [urgencyId, setUrgencyId] = useState(estimatorConfig.urgencyLevels[0].id);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const estimate = useMemo(
    () =>
      calculateEstimate({
        projectTypeId,
        moduleScaleId,
        featureIds,
        designLevelId,
        urgencyId,
      }),
    [projectTypeId, moduleScaleId, featureIds, designLevelId, urgencyId]
  );

  function toggleFeature(id: string) {
    setFeatureIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  async function handleSaveEstimate(e: FormEvent) {
    e.preventDefault();
    setToast(null);

    const payload = {
      name: name.trim() || undefined,
      email: email.trim() || undefined,
      inputs: {
        projectType: projectTypeId,
        moduleScale: moduleScaleId,
        features: featureIds,
        designLevel: designLevelId,
        urgency: urgencyId,
      },
      estimated_range: `${estimate.formattedCostRange} (${estimate.formattedTimeline})`,
      website_honeypot: honeypot,
    };

    const parsed = estimatorLeadSchema.safeParse(payload);
    if (!parsed.success) {
      setToast({
        type: 'error',
        text: parsed.error.issues[0]?.message || 'Please enter a valid email address.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/estimator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      const json = (await res.json()) as { ok: boolean; message?: string; error?: string };
      if (!res.ok || !json.ok) {
        setToast({ type: 'error', text: json.error || 'Could not save your estimate.' });
        return;
      }

      trackEvent('estimator_completed', {
        project_type: projectTypeId,
        tier: estimate.tierLabel,
      });
      setToast({
        type: 'success',
        text:
          json.message ||
          'Estimate summary saved. Our team can walk through exact scope options with you.',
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
    <div className="rounded-xl border border-slate-800 bg-[#111B2E]/95 p-6 text-[#F8FAFC] sm:p-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Interactive Inputs */}
        <div className="space-y-6 lg:col-span-7">
          <div>
            <p className="text-sm font-medium text-[#38BDF8]">Interactive Planning Tool</p>
            <h3 className="mt-1 text-2xl font-bold text-white">Project Cost & Timeline Estimator</h3>
            <p className="mt-2 text-sm text-slate-300">
              Adjust your expected scope below to preview an indicative effort and budget range.
            </p>
          </div>

          {/* 1. Project Type */}
          <div>
            <label htmlFor="est-project-type" className="block text-sm font-medium text-white">
              1. Project Type
            </label>
            <select
              id="est-project-type"
              value={projectTypeId}
              onChange={(e) => setProjectTypeId(e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
            >
              {estimatorConfig.projectTypes.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          {/* 2. Module / Page Scale */}
          <div>
            <span className="block text-sm font-medium text-white">2. Number of Pages or Modules</span>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {estimatorConfig.moduleScales.map((scale) => {
                const selected = moduleScaleId === scale.id;
                return (
                  <button
                    key={scale.id}
                    type="button"
                    onClick={() => setModuleScaleId(scale.id)}
                    className={`rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer sm:text-sm ${
                      selected
                        ? 'border-[#38BDF8] bg-[#2563EB]/20 text-white'
                        : 'border-slate-700/80 bg-[#0B1220] text-slate-300 hover:border-slate-600 hover:text-white'
                    }`}
                  >
                    {scale.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Key Features */}
          <div>
            <span className="block text-sm font-medium text-white">3. Additional Capabilities</span>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {estimatorConfig.features.map((feat) => {
                const checked = featureIds.includes(feat.id);
                return (
                  <label
                    key={feat.id}
                    className={`flex items-center gap-3 rounded-lg border px-3.5 py-2.5 text-sm transition-colors cursor-pointer ${
                      checked
                        ? 'border-[#38BDF8] bg-[#2563EB]/15 text-white'
                        : 'border-slate-700/80 bg-[#0B1220] text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleFeature(feat.id)}
                      className="h-4 w-4 rounded border-slate-600 bg-[#0B1220] text-[#2563EB] focus:ring-[#38BDF8]"
                    />
                    <span>{feat.label}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* 4 & 5. Design Level & Timeline Urgency */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="est-design-level" className="block text-sm font-medium text-white">
                4. Design Level
              </label>
              <select
                id="est-design-level"
                value={designLevelId}
                onChange={(e) => setDesignLevelId(e.target.value)}
                className="mt-2 w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
              >
                {estimatorConfig.designLevels.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="est-urgency" className="block text-sm font-medium text-white">
                5. Timeline Urgency
              </label>
              <select
                id="est-urgency"
                value={urgencyId}
                onChange={(e) => setUrgencyId(e.target.value)}
                className="mt-2 w-full rounded-lg border border-slate-700 bg-[#0B1220] px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
              >
                {estimatorConfig.urgencyLevels.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Right: Indicative Summary & Lead Capture */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0B1220] p-6">
          <div>
            <div className="flex items-center gap-2 text-sm font-medium text-[#38BDF8]">
              <Calculator className="h-4 w-4" aria-hidden="true" />
              <span>Indicative Output · {estimate.tierLabel}</span>
            </div>

            <div className="mt-5 border-b border-slate-800 pb-5" aria-live="polite">
              <p className="text-xs font-medium text-slate-400">Indicative Investment Range</p>
              <p className="mt-1 font-mono text-2xl font-bold text-white tabular-nums sm:text-3xl">
                {estimate.formattedCostRange}
              </p>

              <p className="mt-4 text-xs font-medium text-slate-400">Estimated Delivery Window</p>
              <p className="mt-1 font-mono text-lg font-semibold text-[#38BDF8] tabular-nums">
                {estimate.formattedTimeline}
              </p>
            </div>

            <div className="mt-4 flex items-start gap-2.5 text-xs leading-relaxed text-slate-400">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
              <p>
                {estimatorConfig.disclaimer}
                {!estimatorConfig.ratesConfirmed &&
                  ' Baseline planning figures shown above are calibrated during Discovery based on region and exact requirements.'}
              </p>
            </div>
          </div>

          <form onSubmit={handleSaveEstimate} noValidate className="mt-6 space-y-3 border-t border-slate-800 pt-5">
            <p className="text-sm font-medium text-white">
              Request a formal quotation based on these selections
            </p>
            <div className="hidden" aria-hidden="true">
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="est-name" className="sr-only">
                Your name (optional)
              </label>
              <input
                id="est-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name (optional)"
                className="w-full rounded-lg border border-slate-700 bg-[#111B2E] px-3.5 py-2 text-sm text-white placeholder-slate-400 focus:border-[#38BDF8] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="est-email" className="sr-only">
                Email address (optional)
              </label>
              <input
                id="est-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email to receive tailored scope notes"
                className="w-full rounded-lg border border-slate-700 bg-[#111B2E] px-3.5 py-2 text-sm text-white placeholder-slate-400 focus:border-[#38BDF8] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Button type="submit" variant="primary" disabled={submitting} className="w-full">
                {submitting ? 'Saving Estimate...' : 'Save Estimate & Request Quote'}
              </Button>
            </div>

            <Toast toast={toast} onDismiss={() => setToast(null)} />
          </form>
        </div>
      </div>
    </div>
  );
}
