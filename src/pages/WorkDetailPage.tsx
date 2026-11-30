import { ArrowLeft, Check, ExternalLink } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { getSafeLiveUrl, workProjects } from '../content/work';
import { trackEvent } from '../lib/analytics';
import { ProjectVisual } from '../components/features/ProjectVisual';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Section } from '../components/ui/Section';
import { SeoHead } from '../components/ui/SeoHead';
import { NotFoundPage } from './NotFoundPage';

export function WorkDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = workProjects.find((p) => p.slug === slug);

  if (!project) {
    return <NotFoundPage />;
  }

  const safeLiveUrl = getSafeLiveUrl(project.liveUrl);

  return (
    <>
      <SeoHead
        title={project.title}
        description={project.objective}
        path={`/work/${project.slug}`}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Work', path: '/work' },
          { name: project.title, path: `/work/${project.slug}` },
        ]}
      />

      <Section tone="deep" className="py-16 md:py-24">
        <div className="hero-entrance grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <Link
              to="/work"
              className="inline-flex w-fit items-center gap-2 text-sm font-medium text-slate-300 hover:text-[#38BDF8]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Work</span>
            </Link>

            <p className="mt-6 text-sm font-medium text-[#38BDF8]">
              <span className="font-mono tabular-nums">{project.code}</span>{' '}
              <span aria-hidden="true">·</span> {project.label}{' '}
              <span aria-hidden="true">·</span> {project.industry}
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
              {project.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {project.objective}
            </p>

            {safeLiveUrl && (
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Button
                  href={safeLiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  onClick={() =>
                    trackEvent('live_project_clicked', {
                      slug: project.slug,
                      location: 'work_detail_hero',
                    })
                  }
                >
                  <span>Visit Live Website</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            )}
          </div>

          <div className="lg:col-span-6">
            <ProjectVisual
              project={project}
              interactiveHover={false}
              className="lg:h-full"
            />
          </div>
        </div>
      </Section>

      <Section tone="light">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card tone="light" interactive={false}>
            <h2 className="text-lg font-bold text-[#0B1220]">Key Modules & Deliverables</h2>
            <ul className="mt-3 space-y-2.5">
              {project.keyModules.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card tone="light" interactive={false} className="flex flex-col justify-between gap-5">
            <div>
              <h2 className="text-lg font-bold text-[#0B1220]">Our Role</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{project.ourRole}</p>
            </div>
            <div className="border-t border-slate-200 pt-4">
              <h3 className="text-sm font-bold text-[#0B1220]">Technologies Used</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {project.technologies.join(' · ')}
              </p>
            </div>
            <div className="border-t border-slate-200 pt-4">
              <h3 className="text-sm font-bold text-[#0B1220]">Live Website</h3>
              {safeLiveUrl ? (
                <a
                  href={safeLiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('live_project_clicked', {
                      slug: project.slug,
                      location: 'work_detail_card',
                    })
                  }
                  className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#0057FF]"
                >
                  <span>Open Live Preview</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <p className="mt-1.5 text-sm text-slate-500">
                  Live website link will appear here once deployed.
                </p>
              )}
            </div>
          </Card>

          <Card tone="light" interactive={false}>
            <h2 className="text-lg font-bold text-[#0B1220]">The Challenge</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{project.challenge}</p>
          </Card>

          <Card tone="light" interactive={false}>
            <h2 className="text-lg font-bold text-[#0B1220]">Architectural Solution</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{project.solution}</p>
          </Card>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          {safeLiveUrl && (
            <Button
              href={safeLiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              onClick={() =>
                trackEvent('live_project_clicked', {
                  slug: project.slug,
                  location: 'work_detail_footer',
                })
              }
            >
              <span>Visit Live Website</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </Button>
          )}
          <Button to="/contact" variant={safeLiveUrl ? 'secondary' : 'primary'} surface="light">
            Request This Build
          </Button>
          <Button to="/work" variant="secondary" surface="light">
            Browse All {workProjects.length} Projects
          </Button>
        </div>
      </Section>
    </>
  );
}
