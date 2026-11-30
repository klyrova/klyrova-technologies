import { ArrowRight, Bot, Code2, Globe, Layers, Workflow, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import { servicesData } from '../content/services';
import { ServiceExplorer } from '../components/features/ServiceExplorer';
import Ballpit from '../components/ui/Ballpit';
import { Card } from '../components/ui/Card';
import { Section } from '../components/ui/Section';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SeoHead } from '../components/ui/SeoHead';

const SERVICE_ICONS = [Globe, Code2, Bot, Workflow, Layers, Wrench];

function ServicesHeroBg() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <div className="h-full w-full opacity-75">
        <Ballpit
          count={55}
          colors={['#0F172A', '#1E3A8A', '#0057FF', '#38BDF8', '#111B2E']}
          material="satin"
          minSize={0.45}
          maxSize={0.95}
          gravity={0}
          drift={0.35}
          depth={2.2}
          followCursor
          cursorSize={0.85}
          grab
          clickEffect="burst"
          lightColor="#38BDF8"
          lightIntensity={0.85}
          exposure={0.9}
          shadows={0.5}
        />
      </div>
      {/* Subtle dark scrim for crisp foreground legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050811]/65 via-[#050811]/45 to-[#050811]/85" />
    </div>
  );
}

export function ServicesPage() {
  return (
    <>
      <SeoHead
        title="Services"
        description="Explore KLYROVA Technologies' engineering services: websites, custom software, AI solutions, process automation, UI/UX design, and technical support."
        path="/services"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ]}
      />

      {/* Hero + Interactive Explorer */}
      <Section tone="deep" background={<ServicesHeroBg />} className="py-16 md:py-24">
        <div className="hero-entrance max-w-3xl">
          <p className="text-sm font-medium text-[#38BDF8]">Our Services</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Focused digital engineering for <span className="text-[#38BDF8]">real outcomes</span>.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            Pick your goal below to see the right capability, deliverables, and next step—or
            browse all six services.
          </p>
        </div>

        <div className="mt-12">
          <ServiceExplorer />
        </div>
      </Section>

      {/* Six Services Grid (Light) */}
      <Section tone="light">
        <SectionHeader
          tone="light"
          kicker="All Capabilities"
          title="Detailed service specifications."
          subtitle="Select any service to see deliverables, workflow, and indicative timelines."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service, index) => {
            const Icon = SERVICE_ICONS[index] ?? Globe;
            return (
              <Card key={service.slug} tone="light" className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-6 w-6 text-[#2563EB]" aria-hidden="true" />
                    <span className="font-mono text-xs text-slate-500 tabular-nums">
                      {service.number}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[#0B1220]">{service.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{service.summary}</p>
                </div>

                <div className="mt-6 border-t border-slate-200 pt-4">
                  <p className="text-xs text-slate-500">{service.indicativeTimeline}</p>
                  <Link
                    to={`/services/${service.slug}`}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#0057FF]"
                  >
                    <span>View Service Details</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </Section>
    </>
  );
}
