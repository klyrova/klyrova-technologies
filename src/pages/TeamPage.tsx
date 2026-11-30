import { User } from 'lucide-react';
import { teamMembers, techStackGroups } from '../content/team';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Section } from '../components/ui/Section';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SeoHead } from '../components/ui/SeoHead';

export function TeamPage() {
  return (
    <>
      <SeoHead
        title="Meet the Team"
        description="Learn about the leadership and engineering stack behind KLYROVA Technologies."
        path="/team"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Team', path: '/team' },
        ]}
      />

      <Section tone="deep" className="py-16 md:py-24">
        <div className="hero-entrance max-w-3xl">
          <p className="text-sm font-medium text-[#38BDF8]">Meet the Team</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Real people building <span className="text-[#38BDF8]">dependable software</span>.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            KLYROVA never publishes stock portraits or invented biographies. Verified individual
            names, portraits, and LinkedIn profiles are added here only as confirmed for public
            release.
          </p>
        </div>
      </Section>

      <Section tone="light">
        <SectionHeader
          tone="light"
          kicker="Leadership & Collaboration"
          title="Who you work with."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {teamMembers.map((member) => (
            <Card key={member.id} tone="light" interactive={false}>
              <div className="flex items-start gap-4">
                <div
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-slate-400"
                  aria-label="Placeholder avatar"
                >
                  <User className="h-7 w-7" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    {member.isPlaceholder ? 'Photo coming soon' : 'Verified Team Member'}
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-[#0B1220]">{member.name}</h2>
                  <p className="text-sm font-medium text-[#2563EB]">{member.role}</p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600">{member.bio}</p>

              <div className="mt-5 border-t border-slate-200 pt-4">
                <p className="text-xs font-semibold text-[#0B1220]">Areas of Expertise</p>
                <p className="mt-1.5 text-sm text-slate-600">{member.expertise.join(' · ')}</p>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="dark">
        <SectionHeader
          tone="dark"
          kicker="Core Stack"
          title="Our production technology stack."
        />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {techStackGroups.map((group) => (
            <Card key={group.category} tone="dark" interactive={false}>
              <h3 className="text-sm font-semibold text-[#38BDF8]">{group.category}</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
                {group.tools.map((t) => (
                  <li key={t.name}>
                    <span className="font-medium text-white">{t.name}</span> — {t.role}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        <div className="mt-10">
          <Button to="/contact?tab=consultation" variant="primary">
            Talk Directly With Our Lead
          </Button>
        </div>
      </Section>
    </>
  );
}
