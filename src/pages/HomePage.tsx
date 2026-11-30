import { useState } from 'react';
import { ArrowRight, Bot, Code2, ExternalLink, Globe, Layers, Workflow, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import { servicesData } from '../content/services';
import { getSafeLiveUrl, workProjects } from '../content/work';
import { siteConfig } from '../config/siteConfig';
import { trackEvent } from '../lib/analytics';
import { ProjectVisual } from '../components/features/ProjectVisual';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { LayeredSvgBg } from '../components/ui/LayeredSvgBg';
import { Section } from '../components/ui/Section';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SeoHead } from '../components/ui/SeoHead';

const SERVICE_ICONS = [Globe, Code2, Bot, Workflow, Layers, Wrench];
const HERO_VISION_IMAGE = '/src/assets/images/klyrova_dreamer_cosmos_1795948265845.jpg';

const WORKFLOW_STEPS = [
  { step: '01', name: 'Understand', summary: 'Clarify your goals, users, and exact bottlenecks.' },
  { step: '02', name: 'Plan', summary: 'Define scope, deliverables, and timeline upfront.' },
  { step: '03', name: 'Build', summary: 'Engineer clean interfaces, APIs, and automations.' },
  { step: '04', name: 'Launch', summary: 'Verify quality, security, and mobile speed.' },
  { step: '05', name: 'Support', summary: 'Provide ongoing maintenance and direct assistance.' },
];

export function HomePage() {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <>
      <SeoHead
        title="KLYROVA Technologies — Technology that moves ideas forward."
        description="KLYROVA Technologies builds websites, custom software, AI-powered applications, and business automation."
        path="/"
      />

      {/* 1. Hero: Balanced 2-Column Split */}
      <Section tone="deep" background={<LayeredSvgBg variant="hero" />} className="py-16 md:py-24 lg:py-28">
        <div className="hero-entrance grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium tracking-wide text-[#38BDF8]">
              KLYROVA Technologies
            </p>
            <h1 className="mt-4 text-[clamp(2.25rem,3.6vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#F8FAFC]">
              Technology that moves <span className="text-[#38BDF8]">ideas forward</span>.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              We design and build websites, custom software, AI-powered applications, and automation
              that solve real business problems—backed by direct engineering support.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                to="/work"
                variant="primary"
                size="lg"
                onClick={() => trackEvent('cta_clicked', { location: 'home_hero_work' })}
              >
                Explore Our Work
              </Button>
              <Button
                to="/contact"
                variant="secondary"
                size="lg"
                onClick={() => trackEvent('cta_clicked', { location: 'home_hero_contact' })}
              >
                Contact & Support
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:min-h-[400px] overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0B1220]">
              {!heroImgError ? (
                <img
                  src={HERO_VISION_IMAGE}
                  alt="Young dreamer in a white astronaut helmet gazing up at a starry night sky with warm golden rim lighting"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div
                  className="flex h-full w-full flex-col items-center justify-center p-8 text-center"
                  style={{
                    background:
                      'radial-gradient(circle at 30% 30%, rgba(0,87,255,0.28), rgba(11,18,32,0.95) 70%)',
                  }}
                >
                  <Globe className="h-12 w-12 text-[#38BDF8]" aria-hidden="true" />
                  <p className="mt-3 text-sm font-medium text-slate-300">
                    Building a Smarter Tomorrow Together
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050811]/70 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* 2. What We Build (Light) */}
      <Section tone="light">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            tone="light"
            kicker="What We Build"
            title="Six focused engineering services."
            subtitle="Clear solutions built around your actual workflow—without unnecessary complexity."
          />
          <Button to="/services" variant="secondary" surface="light" className="self-start md:self-auto">
            Service Explorer
          </Button>
        </div>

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
                  <h3 className="mt-4 text-lg font-bold text-[#0B1220]">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.summary}</p>
                </div>
                <div className="mt-5 border-t border-slate-200 pt-4">
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#0057FF] transition-colors"
                  >
                    <span>View Details</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* 3. Selected Work Showcase (Dark) */}
      <Section tone="dark" background={<LayeredSvgBg variant="services" />}>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            tone="dark"
            kicker="Our Work"
            title={
              <>
                Projects and <span className="text-[#38BDF8]">reference architectures</span>.
              </>
            }
            subtitle="Inspect how we structure websites, custom management portals, and automated workflows."
          />
          <Button to="/work" variant="secondary" className="self-start md:self-auto">
            View All {workProjects.length} Projects
          </Button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {workProjects
            .filter((project) => project.featured)
            .map((project) => {
              const safeLiveUrl = getSafeLiveUrl(project.liveUrl);
              return (
                <Card
                  key={project.slug}
                  tone="dark"
                  className="group flex flex-col justify-between p-5"
                >
                  <div>
                    <Link
                      to={`/work/${project.slug}`}
                      aria-label={`Inspect ${project.title}`}
                      className="block"
                    >
                      <ProjectVisual project={project} />
                    </Link>
                    <p className="mt-4 text-xs font-medium text-[#38BDF8]">
                      <span className="font-mono tabular-nums">{project.code}</span>{' '}
                      <span aria-hidden="true">·</span> {project.label}{' '}
                      <span aria-hidden="true">·</span> {project.industry}
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-white">
                      <Link
                        to={`/work/${project.slug}`}
                        className="hover:text-[#38BDF8] transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {project.objective}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-800/80 pt-4">
                    <p className="text-xs text-slate-400 truncate">
                      {project.technologies.slice(0, 3).join(' · ')}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <Link
                        to={`/work/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#38BDF8] hover:text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Inspect Project</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      {safeLiveUrl && (
                        <a
                          href={safeLiveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackEvent('live_project_clicked', {
                              slug: project.slug,
                              location: 'home_featured',
                            })
                          }
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-200 hover:text-[#38BDF8] transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>Live Site</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </Card>
              );
            })}
        </div>
      </Section>

      {/* 4. Simple Flow + About Link (Light) */}
      <Section tone="light">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            tone="light"
            kicker="About Our Work"
            title="How every project moves from idea to support."
            subtitle="We keep our process straightforward so you always know what comes next."
          />
          <Button to="/about" variant="secondary" surface="light" className="self-start md:self-auto">
            About KLYROVA
          </Button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {WORKFLOW_STEPS.map((item) => (
            <div key={item.step} className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums">
                {item.step}
              </p>
              <h3 className="mt-2 text-base font-bold text-[#0B1220]">{item.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.summary}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 5. Direct Contact & Support CTA (Deep) */}
      <Section tone="deep" className="border-t border-slate-800/80">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium text-[#38BDF8]">Contact & Support</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Have a project or need support? Let’s talk.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            Send a message through our contact form—or reach us directly on WhatsApp or Instagram
            for a quick response within 1 business day.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button
              to="/contact"
              variant="primary"
              size="lg"
              onClick={() => trackEvent('cta_clicked', { location: 'home_final_cta' })}
            >
              Send a Message
            </Button>
            <Button
              href={siteConfig.contact.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="lg"
              onClick={() => trackEvent('whatsapp_clicked', { location: 'home_final_cta' })}
            >
              Message on WhatsApp
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
