import { MessageSquare, Mail, LayoutGrid } from 'lucide-react';
import { communicationPlan, processSteps } from '../content/process';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Section } from '../components/ui/Section';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SeoHead } from '../components/ui/SeoHead';

const COMM_ICONS = [Mail, MessageSquare, LayoutGrid];

export function ProcessPage() {
  return (
    <>
      <SeoHead
        title="Process & Timeline"
        description="See KLYROVA Technologies' step-by-step engineering workflow from Discovery to Support, including estimated timelines and our communication plan."
        path="/process"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Process', path: '/process' },
        ]}
      />

      <Section tone="deep" className="py-16 md:py-24">
        <div className="hero-entrance max-w-3xl">
          <p className="text-sm font-medium text-[#38BDF8]">How We Work</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            A transparent process from <span className="text-[#38BDF8]">Discovery to Support</span>.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            You always know what stage your project is in, what we need from you, and what you
            will receive next. All durations below are estimates that depend on final project
            scope.
          </p>
        </div>
      </Section>

      {/* 7-Step Journey */}
      <Section tone="light">
        <SectionHeader
          tone="light"
          kicker="Seven Stages"
          title="Step-by-step delivery journey."
          subtitle="All durations are indicative estimates and confirmed in your written project proposal."
        />

        <div className="mt-10 space-y-5">
          {processSteps.map((step) => (
            <Card key={step.stepNumber} tone="light" interactive={false}>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <div className="flex items-center justify-between lg:block">
                    <p className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums">
                      Step {step.stepNumber}
                    </p>
                    <p className="text-xs font-medium text-slate-500 lg:mt-1">
                      {step.estimatedDuration}
                    </p>
                  </div>
                  <h2 className="mt-2 text-2xl font-bold text-[#0B1220]">{step.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.summary}</p>
                </div>

                <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-3 border-t border-slate-200 pt-4 lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0">
                  <div>
                    <p className="text-xs font-semibold text-[#0B1220]">What you do</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {step.whatClientDoes}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#0B1220]">What we do</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {step.whatWeDo}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#2563EB]">What you receive</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {step.whatClientReceives}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Communication Plan */}
      <Section tone="dark">
        <SectionHeader
          tone="dark"
          kicker="Communication Plan"
          title="Clear updates without chasing."
          subtitle="Structured communication keeps projects moving predictably from first call to handover."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card tone="dark" interactive={false}>
            <p className="text-xs font-medium text-[#38BDF8]">Point of Contact</p>
            <h3 className="mt-2 text-xl font-bold text-white">
              {communicationPlan.pointOfContact}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              You collaborate directly with the engineering lead responsible for your scope—never
              passed through disconnected account layers.
            </p>
          </Card>

          <Card tone="dark" interactive={false}>
            <p className="text-xs font-medium text-[#38BDF8]">Update Cadence</p>
            <h3 className="mt-2 text-xl font-bold text-white">
              {communicationPlan.updateCadence}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Every update covers what was finished, live staging links when ready, and any
              decisions needed from your team.
            </p>
          </Card>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {communicationPlan.tools.map((tool, index) => {
            const Icon = COMM_ICONS[index] ?? Mail;
            return (
              <Card key={tool.name} tone="dark" interactive={false}>
                <Icon className="h-5 w-5 text-[#38BDF8]" aria-hidden="true" />
                <h3 className="mt-3 text-lg font-bold text-white">{tool.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{tool.purpose}</p>
              </Card>
            );
          })}
        </div>

        <div className="mt-10">
          <Button to="/contact?tab=consultation" variant="primary" size="lg">
            Start Step 01: Book Discovery Call
          </Button>
        </div>
      </Section>
    </>
  );
}
