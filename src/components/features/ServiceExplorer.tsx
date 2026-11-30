import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { servicesData } from '../../content/services';
import { Button } from '../ui/Button';

export function ServiceExplorer() {
  const [selectedSlug, setSelectedSlug] = useState(servicesData[0].slug);
  const active = servicesData.find((s) => s.slug === selectedSlug) ?? servicesData[0];

  return (
    <div className="rounded-xl border border-slate-800 bg-[#111B2E]/90 p-6 sm:p-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-sm font-medium text-[#38BDF8]">Interactive Service Explorer</p>
          <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
            What are you trying to accomplish?
          </h3>
          <p className="mt-2 text-sm text-slate-300">
            Select your primary goal to see the recommended KLYROVA service, deliverables, and next step.
          </p>

          <div role="tablist" aria-label="Choose your project goal" className="mt-6 flex flex-col gap-2">
            {servicesData.map((service) => {
              const isSelected = service.slug === active.slug;
              return (
                <button
                  key={service.slug}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedSlug(service.slug)}
                  className={`flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left text-sm font-medium transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? 'border-[#38BDF8] bg-[#2563EB]/20 text-white'
                      : 'border-slate-800 bg-[#0B1220]/80 text-slate-300 hover:border-slate-700 hover:text-white'
                  }`}
                >
                  <span>{service.explorerGoal}</span>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isSelected ? 'text-[#38BDF8] translate-x-0.5' : 'text-slate-500'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          aria-live="polite"
          className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-slate-800/90 bg-[#0B1220] p-6 sm:p-7"
        >
          <div>
            <p className="text-xs font-medium text-[#38BDF8]">
              {active.number}. Recommended Service
            </p>
            <h4 className="mt-2 text-2xl font-bold text-white">{active.title}</h4>
            <p className="mt-3 text-base leading-relaxed text-slate-300">{active.whatItIs}</p>

            <div className="mt-6">
              <p className="text-sm font-semibold text-white">Typical deliverables</p>
              <ul className="mt-3 space-y-2.5">
                {active.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-slate-800 pt-4 text-sm text-slate-300">
              <p className="font-medium text-white">{active.indicativeTimeline}</p>
              <p className="mt-1 text-slate-400">{active.explorerNextStep}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
            <Button to={`/services/${active.slug}`} variant="primary">
              View Full Service Details
            </Button>
            <Button to={`/contact?tab=wizard&service=${encodeURIComponent(active.shortTitle)}`} variant="secondary">
              Start Project Brief
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
