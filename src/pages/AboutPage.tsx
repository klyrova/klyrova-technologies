import { ArrowRight } from 'lucide-react';
import { processSteps } from '../content/process';
import { AboutCodeBackdrop } from '../components/features/AboutCodeBackdrop';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { LayeredSvgBg } from '../components/ui/LayeredSvgBg';
import { Section } from '../components/ui/Section';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SeoHead } from '../components/ui/SeoHead';

const CORE_VALUES = [
  {
    name: 'Innovation',
    description: 'Applying modern technology thoughtfully to simplify everyday operations.',
  },
  {
    name: 'Intelligence',
    description: 'Building practical AI and automation workflows grounded in real data.',
  },
  {
    name: 'Simplicity',
    description: 'Removing clutter so software feels clear and easy to use from day one.',
  },
  {
    name: 'Reliability',
    description: 'Engineering tested, dependable systems you can count on.',
  },
  {
    name: 'Growth',
    description: 'Creating clean technical foundations that grow smoothly with your team.',
  },
];

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Our Work"
        description="Learn how KLYROVA Technologies approaches digital engineering, our core principles, and our step-by-step workflow from Discovery to Support."
        path="/about"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ]}
      />

      {/* Hero */}
      <Section
        tone="deep"
        background={
          <>
            <AboutCodeBackdrop />
            <LayeredSvgBg variant="about" />
          </>
        }
        className="py-16 md:py-24"
      >
        <div className="hero-entrance max-w-2xl">
          <p className="text-sm font-medium text-[#38BDF8]">About KLYROVA Technologies</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Where <span className="text-[#38BDF8]">Innovation</span> Meets{' '}
            <span className="text-[#38BDF8]">Intelligence</span>.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            We don’t just build websites or software. We build solutions that solve real-world
            problems, simplify everyday tasks, and help businesses grow—making reliable digital
            engineering accessible to startups, schools, and growing teams.
          </p>
        </div>
      </Section>

      {/* Philosophy & Core Values (Light) */}
      <Section tone="light">
        <SectionHeader
          tone="light"
          kicker="Our Principles"
          title="Five values behind everything we build."
          subtitle="Inspired by Knowledge, Revolution, and Value, we focus on clear communication and dependable engineering."
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {CORE_VALUES.map((val, idx) => (
            <Card key={val.name} tone="light" interactive={false}>
              <p className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums">
                0{idx + 1}
              </p>
              <h2 className="mt-3 text-lg font-bold text-[#0B1220]">{val.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{val.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Clear Step-by-Step Workflow (Dark) */}
      <Section tone="dark">
        <SectionHeader
          tone="dark"
          kicker="How We Deliver"
          title="From Discovery to ongoing Support."
          subtitle="Every project follows a clear, predictable path so you always know what is happening and what comes next."
        />

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <Card key={step.stepNumber} tone="dark" interactive={false}>
              <div className="flex items-center justify-between">
                <p className="font-mono text-xs font-semibold text-[#38BDF8] tabular-nums">
                  {step.stepNumber}
                </p>
                <p className="text-xs text-slate-400">{step.estimatedDuration}</p>
              </div>
              <h3 className="mt-2.5 text-lg font-bold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.summary}</p>
              <p className="mt-3 border-t border-slate-800 pt-3 text-xs text-slate-400">
                <span className="font-medium text-slate-200">Deliverable:</span>{' '}
                {step.whatClientReceives}
              </p>
            </Card>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Button to="/work" variant="primary">
            Explore Our Work <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button to="/contact" variant="secondary">
            Contact & Support
          </Button>
        </div>
      </Section>
    </>
  );
}
