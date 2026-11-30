import { ArrowLeft, Check } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { servicesData } from '../content/services';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Section } from '../components/ui/Section';
import { SeoHead } from '../components/ui/SeoHead';
import { NotFoundPage } from './NotFoundPage';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    return <NotFoundPage />;
  }

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.summary,
    provider: {
      '@type': 'Organization',
      name: 'KLYROVA Technologies',
    },
  };

  return (
    <>
      <SeoHead
        title={service.title}
        description={service.summary}
        path={`/services/${service.slug}`}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: service.shortTitle, path: `/services/${service.slug}` },
        ]}
        structuredData={serviceJsonLd}
      />

      <Section tone="deep" className="py-16 md:py-24">
        <div className="hero-entrance max-w-3xl">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-[#38BDF8] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Services</span>
          </Link>
          <p className="mt-6 font-mono text-xs font-medium text-[#38BDF8]">
            Service {service.number}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            {service.whatItIs}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              to={`/contact?tab=wizard&service=${encodeURIComponent(service.title)}`}
              variant="primary"
              size="lg"
            >
              Request a Proposal
            </Button>
            <Button to="/work" variant="secondary" size="lg">
              View Our Work
            </Button>
          </div>
        </div>
      </Section>

      <Section tone="light">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-6">
            <Card tone="light" interactive={false}>
              <h2 className="text-xl font-bold text-[#0B1220]">Who it is for</h2>
              <ul className="mt-4 space-y-3">
                {service.whoItIsFor.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card tone="light" interactive={false}>
              <h2 className="text-xl font-bold text-[#0B1220]">How we work</h2>
              <ol className="mt-4 space-y-3">
                {service.howWeWork.map((step, idx) => (
                  <li key={step} className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums mt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </Card>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <Card tone="light" interactive={false}>
              <h2 className="text-xl font-bold text-[#0B1220]">What is delivered</h2>
              <ul className="mt-4 space-y-3">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card tone="light" interactive={false}>
              <h2 className="text-xl font-bold text-[#0B1220]">Technologies typically used</h2>
              <p className="mt-3 text-sm text-slate-600">
                {service.technologies.join(' · ')}
              </p>
              <div className="mt-6 border-t border-slate-200 pt-4">
                <h3 className="text-sm font-semibold text-[#0B1220]">Indicative timeline</h3>
                <p className="mt-1 text-sm text-slate-600">{service.indicativeTimeline}</p>
              </div>
            </Card>
          </div>
        </div>
      </Section>

      <Section tone="dark">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Ready to scope your {service.shortTitle.toLowerCase()} project?
            </h2>
            <p className="mt-2 text-base text-slate-300">
              Book a free consultation or send a structured brief in minutes.
            </p>
          </div>
          <Button to="/contact?tab=consultation" variant="primary" size="lg">
            Book a Free Consultation
          </Button>
        </div>
      </Section>
    </>
  );
}
