import { Check, Minus } from 'lucide-react';
import { ProjectCostEstimator } from '../components/features/ProjectCostEstimator';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Section } from '../components/ui/Section';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SeoHead } from '../components/ui/SeoHead';

const COST_FACTORS = [
  'Number of pages, user roles, or operational modules',
  'Custom logic, third-party APIs, or payment integrations',
  'Bespoke UI/UX design depth versus clean modular components',
  'Content readiness and target delivery schedule',
];

const QUOTE_INCLUDES = [
  'Detailed written scope and functional deliverables',
  'Estimated milestone schedule and launch window',
  'Agreed revision rounds at design and staging stages',
  'Post-launch handover walkthrough and initial stability support',
];

const QUOTE_EXCLUDES = [
  'Domain registration, cloud hosting, and third-party SaaS/API usage fees (billed directly under your account)',
  'Paid stock licences, copywriting, or photography unless explicitly added',
  'Major new features requested after scope sign-off (quoted transparently as Phase 2)',
];

export function PricingPage() {
  return (
    <>
      <SeoHead
        title="Pricing & Cost Estimator"
        description="Understand KLYROVA Technologies' transparent quotation-based pricing model and use our interactive Project Cost Estimator for an indicative planning range."
        path="/pricing"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Pricing', path: '/pricing' },
        ]}
      />

      <Section tone="deep" className="py-16 md:py-24">
        <div className="hero-entrance max-w-3xl">
          <p className="text-sm font-medium text-[#38BDF8]">Transparent Pricing Approach</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Quotation-based pricing with <span className="text-[#38BDF8]">clear deliverables</span>.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            Instead of forcing every project into rigid one-size-fits-all packages, we scope what
            your organisation genuinely needs and issue a clear written quotation before work
            begins.
          </p>
        </div>
      </Section>

      {/* Estimator Section */}
      <Section tone="dark" className="pt-4 md:pt-8">
        <ProjectCostEstimator />
      </Section>

      {/* Pricing Transparency Breakdown (Light) */}
      <Section tone="light">
        <SectionHeader
          tone="light"
          kicker="How Quotes Work"
          title="No hidden surprises in our proposals."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card tone="light" interactive={false}>
            <h2 className="text-lg font-bold text-[#0B1220]">What affects project cost</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {COST_FACTORS.map((item) => (
                <li key={item}>· {item}</li>
              ))}
            </ul>
          </Card>

          <Card tone="light" interactive={false}>
            <h2 className="text-lg font-bold text-[#0B1220]">What every quote includes</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {QUOTE_INCLUDES.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card tone="light" interactive={false}>
            <h2 className="text-lg font-bold text-[#0B1220]">What is excluded by default</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {QUOTE_EXCLUDES.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Minus className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Button to="/contact?tab=wizard" variant="primary" size="lg">
            Request a Formal Quotation
          </Button>
          <Button to="/faq" variant="secondary" surface="light" size="lg">
            Read Pricing FAQs
          </Button>
        </div>
      </Section>
    </>
  );
}
