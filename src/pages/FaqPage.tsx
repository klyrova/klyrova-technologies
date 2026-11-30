import { faqCategories } from '../content/faq';
import { Accordion } from '../components/ui/Accordion';
import { Button } from '../components/ui/Button';
import { Section } from '../components/ui/Section';
import { SeoHead } from '../components/ui/SeoHead';

export function FaqPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqCategories.flatMap((cat) =>
      cat.items.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      }))
    ),
  };

  return (
    <>
      <SeoHead
        title="Frequently Asked Questions"
        description="Answers on pricing, timelines, revisions, ongoing maintenance, code ownership, and getting started with KLYROVA Technologies."
        path="/faq"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'FAQs', path: '/faq' },
        ]}
        structuredData={faqJsonLd}
      />

      <Section tone="deep" className="py-16 md:py-24">
        <div className="hero-entrance max-w-3xl">
          <p className="text-sm font-medium text-[#38BDF8]">Frequently Asked Questions</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Clear answers before <span className="text-[#38BDF8]">we start</span>.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            Everything you need to know about how KLYROVA handles quotations, timelines, revisions,
            maintenance, and intellectual property ownership.
          </p>
        </div>
      </Section>

      <Section tone="light">
        <div className="mx-auto max-w-4xl space-y-10">
          {faqCategories.map((group) => (
            <div key={group.category}>
              <h2 className="mb-4 text-xl font-bold text-[#0B1220] sm:text-2xl">
                {group.category}
              </h2>
              <Accordion
                tone="light"
                items={group.items.map((item, idx) => ({
                  id: `${group.category.toLowerCase().replace(/\s+/g, '-')}-${idx}`,
                  question: item.question,
                  answer: item.answer,
                }))}
              />
            </div>
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-4xl rounded-xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold text-[#0B1220]">Still have a specific question?</h3>
            <p className="mt-1 text-sm text-slate-600">
              Send us a quick message and we will respond within 1 business day.
            </p>
          </div>
          <Button to="/contact" variant="primary">
            Ask a Question
          </Button>
        </div>
      </Section>
    </>
  );
}
