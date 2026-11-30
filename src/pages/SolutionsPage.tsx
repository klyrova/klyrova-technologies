import { ArrowRight, Check } from 'lucide-react';
import { solutionsData } from '../content/solutions';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Section } from '../components/ui/Section';
import { SeoHead } from '../components/ui/SeoHead';

export function SolutionsPage() {
  return (
    <>
      <SeoHead
        title="Solutions"
        description="See how KLYROVA Technologies solves specific digital challenges for schools, small businesses, startups, retail, and teams needing custom management systems."
        path="/solutions"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Solutions', path: '/solutions' },
        ]}
      />

      <Section tone="deep" className="py-16 md:py-24">
        <div className="hero-entrance max-w-3xl">
          <p className="text-sm font-medium text-[#38BDF8]">Who We Build For</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Tailored engineering by <span className="text-[#38BDF8]">organisation type</span>.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            Services describe what we build. Solutions explain how we solve the everyday friction
            faced by each type of organisation—with example deliverables framed as realistic
            possibilities, not exaggerated claims.
          </p>
        </div>
      </Section>

      {solutionsData.map((item, idx) => {
        const tone = idx % 2 === 0 ? 'light' : 'dark';
        const isDark = tone === 'dark';

        return (
          <Section key={item.id} id={item.id} tone={tone}>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p
                  className={`text-sm font-medium ${
                    isDark ? 'text-[#38BDF8]' : 'text-[#2563EB]'
                  }`}
                >
                  0{idx + 1}. {item.audience}
                </p>
                <h2
                  className={`mt-2 text-2xl font-bold tracking-tight sm:text-3xl ${
                    isDark ? 'text-white' : 'text-[#0B1220]'
                  }`}
                >
                  {item.headline}
                </h2>
                <p
                  className={`mt-4 text-base leading-relaxed ${
                    isDark ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {item.howKlyrovaHelps}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button
                    to={`/contact?tab=wizard&service=${encodeURIComponent(item.audience)}`}
                    variant="primary"
                  >
                    Discuss Your {item.audience.split('&')[0].trim()} Needs
                  </Button>
                  <Button
                    to={`/services/${item.recommendedServiceSlug}`}
                    variant="secondary"
                    surface={tone}
                  >
                    Related Service <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <Card tone={tone} interactive={false}>
                  <h3
                    className={`text-base font-bold ${
                      isDark ? 'text-white' : 'text-[#0B1220]'
                    }`}
                  >
                    Typical Challenges
                  </h3>
                  <ul
                    className={`mt-4 space-y-3 text-sm leading-relaxed ${
                      isDark ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {item.typicalProblems.map((prob) => (
                      <li key={prob}>· {prob}</li>
                    ))}
                  </ul>
                </Card>

                <Card tone={tone} interactive={false}>
                  <h3
                    className={`text-base font-bold ${
                      isDark ? 'text-white' : 'text-[#0B1220]'
                    }`}
                  >
                    Possible Deliverables
                  </h3>
                  <ul
                    className={`mt-4 space-y-3 text-sm leading-relaxed ${
                      isDark ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {item.exampleDeliverables.map((del) => (
                      <li key={del} className="flex items-start gap-2">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isDark ? 'text-[#38BDF8]' : 'text-[#2563EB]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            </div>
          </Section>
        );
      })}
    </>
  );
}
