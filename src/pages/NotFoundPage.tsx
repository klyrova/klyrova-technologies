import { Button } from '../components/ui/Button';
import { Section } from '../components/ui/Section';
import { SeoHead } from '../components/ui/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found (404)"
        description="The page you requested could not be found on KLYROVA Technologies."
        path="/404"
      />
      <Section tone="deep" className="py-24 md:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-sm font-semibold text-[#38BDF8] tabular-nums">404</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            This page could not be found.
          </h1>
          <p className="mt-4 text-base text-slate-300">
            The link may have moved or been mistyped. Return to the homepage or explore our core
            services below.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button to="/" variant="primary" size="lg">
              Return to Home
            </Button>
            <Button to="/services" variant="secondary" size="lg">
              Explore Services
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
