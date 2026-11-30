import { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { WORK_TRACKS, getSafeLiveUrl, workProjects, type WorkTrack } from '../content/work';
import { trackEvent } from '../lib/analytics';
import { ProjectVisual } from '../components/features/ProjectVisual';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import GridMotion, { type GridMotionItem } from '../components/ui/GridMotion';
import { Section } from '../components/ui/Section';
import { SeoHead } from '../components/ui/SeoHead';

type FilterValue = 'All' | WorkTrack;

const WORK_BANNER_ITEMS: GridMotionItem[] = workProjects.map((project) =>
  project.image ? (
    { src: project.image, alt: project.imageAlt }
  ) : (
    <div
      key={project.slug}
      className="flex h-full w-full flex-col justify-between p-3 text-left"
    >
      <span className="font-mono text-[10px] font-medium text-[#38BDF8]/80 tabular-nums">
        {project.code} · {project.label}
      </span>
      <span className="text-xs font-semibold leading-snug text-slate-200/90">
        {project.title}
      </span>
    </div>
  )
);

function WorkHeroGridBg() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <div className="h-full w-full opacity-55 md:opacity-70">
        <GridMotion
          items={WORK_BANNER_ITEMS}
          rows={4}
          aspectRatio={1.35}
          gap={14}
          radius={12}
          angle={-12}
          tilt={0}
          speed={18}
          direction="alternate"
          parallax={0.45}
          spotlight={0.65}
          dim={0.55}
          fade={0.65}
          theme="dark"
          tileColor="#0B1220"
        />
      </div>
      {/* Measured contrast scrim so left-side hero typography stays crisp */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#050811] via-[#050811]/85 to-[#050811]/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050811]/90 via-transparent to-[#050811]/60" />
    </div>
  );
}

export function WorkPage() {
  const [trackFilter, setTrackFilter] = useState<FilterValue>('All');

  const trackCounts = useMemo(() => {
    const counts: Record<WorkTrack, number> = {
      'Website Development': 0,
      'Custom Software': 0,
      'Business Automation': 0,
    };
    for (const p of workProjects) {
      counts[p.label] += 1;
    }
    return counts;
  }, []);

  const visibleTracks = useMemo(
    () =>
      WORK_TRACKS.filter((track) => trackFilter === 'All' || track.id === trackFilter),
    [trackFilter]
  );

  return (
    <>
      <SeoHead
        title="Our Work"
        description="Explore 15 KLYROVA Technologies projects across Website Development, Custom Software, and Business Automation."
        path="/work"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Work', path: '/work' },
        ]}
      />

      <Section tone="deep" background={<WorkHeroGridBg />} className="py-16 md:py-24">
        <div className="hero-entrance max-w-3xl">
          <p className="text-sm font-medium text-[#38BDF8]">Our Work</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-5xl">
            15 focused <span className="text-[#38BDF8]">industry builds</span> across web, software,
            and automation.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            Browse every project we design and engineer—organized clearly across Website
            Development, Custom Software, and Business Automation.
          </p>
        </div>
      </Section>

      <Section tone="light">
        <div className="border-b border-slate-200 pb-6">
          <p className="text-xs font-semibold text-slate-500">Filter by Category</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTrackFilter('All')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer sm:text-sm ${
                trackFilter === 'All'
                  ? 'bg-[#0B1220] text-white'
                  : 'bg-slate-200/70 text-slate-700 hover:bg-slate-200 hover:text-[#0B1220]'
              }`}
            >
              <span>All Projects</span>
              <span className="font-mono text-xs opacity-75 tabular-nums">
                {workProjects.length}
              </span>
            </button>

            {WORK_TRACKS.map((track) => {
              const active = trackFilter === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setTrackFilter(track.id)}
                  className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer sm:text-sm ${
                    active
                      ? 'bg-[#0B1220] text-white'
                      : 'bg-slate-200/70 text-slate-700 hover:bg-slate-200 hover:text-[#0B1220]'
                  }`}
                >
                  <span>{track.title}</span>
                  <span className="font-mono text-xs opacity-75 tabular-nums">
                    {trackCounts[track.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 space-y-14">
          {visibleTracks.map((track) => {
            const projectsInTrack = workProjects.filter((p) => p.label === track.id);
            return (
              <div key={track.id}>
                <div className="flex flex-col justify-between gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-end">
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight text-[#0B1220]">
                      <span className="font-mono text-lg text-[#2563EB] tabular-nums">
                        {track.number}.
                      </span>{' '}
                      {track.title}
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">{track.description}</p>
                  </div>
                  <p className="font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap shrink-0">
                    {projectsInTrack.length} projects
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {projectsInTrack.map((project) => {
                    const safeLiveUrl = getSafeLiveUrl(project.liveUrl);
                    return (
                      <Card
                        key={project.slug}
                        tone="light"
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

                          <p className="mt-4 text-xs font-medium text-[#2563EB]">
                            <span className="font-mono tabular-nums">{project.code}</span>{' '}
                            <span aria-hidden="true">·</span> {project.industry}
                          </p>

                          <h3 className="mt-1.5 text-lg font-bold text-[#0B1220]">
                            <Link
                              to={`/work/${project.slug}`}
                              className="hover:text-[#0057FF] transition-colors"
                            >
                              {project.title}
                            </Link>
                          </h3>

                          <p className="mt-2 text-sm leading-relaxed text-slate-600">
                            {project.objective}
                          </p>
                        </div>

                        <div className="mt-5 border-t border-slate-200 pt-4">
                          <p className="text-xs text-slate-500 truncate">
                            {project.technologies.slice(0, 3).join(' · ')}
                          </p>
                          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                            <Link
                              to={`/work/${project.slug}`}
                              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#0057FF] whitespace-nowrap shrink-0"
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
                                    location: 'work_grid',
                                  })
                                }
                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1220] hover:text-[#0057FF] whitespace-nowrap shrink-0"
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
              </div>
            );
          })}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6">
          <div>
            <h3 className="text-lg font-bold text-[#0B1220]">
              Want one of these built for your business?
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Share which system you need and we will send a clear scope and timeline.
            </p>
          </div>
          <Button to="/contact" variant="primary">
            Start a Conversation
          </Button>
        </div>
      </Section>
    </>
  );
}
