import { useState } from 'react';
import { Check } from 'lucide-react';
import { productsData } from '../content/products';
import { WaitlistForm } from '../components/features/WaitlistForm';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { LayeredSvgBg } from '../components/ui/LayeredSvgBg';
import { Section } from '../components/ui/Section';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SeoHead } from '../components/ui/SeoHead';

export function ProductsPage() {
  const [selectedProduct, setSelectedProduct] = useState(productsData[0].name);

  function handleSelectForWaitlist(productName: string) {
    setSelectedProduct(productName);
    const el = document.getElementById('product-waitlist');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <>
      <SeoHead
        title="Our Products — Coming Soon"
        description="Explore upcoming software and SaaS platforms in development at KLYROVA Technologies and join our early-access waitlist."
        path="/products"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products' },
        ]}
      />

      <Section tone="deep" background={<LayeredSvgBg variant="products" />} className="py-16 md:py-24">
        <div className="hero-entrance max-w-3xl">
          <p className="text-sm font-medium text-[#38BDF8]">Our Products · Coming Soon</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Focused software products <span className="text-[#38BDF8]">in development</span>.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            Alongside custom engineering, KLYROVA is designing standalone software products to
            simplify everyday business operations. Explore upcoming releases below and join the
            early-access waitlist.
          </p>
        </div>
      </Section>

      <Section tone="light">
        <SectionHeader
          tone="light"
          kicker="Planned Platforms"
          title="Upcoming KLYROVA software."
          subtitle="All products below are currently in concept or active development. Join the waitlist to request a preview or share early feedback."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {productsData.map((product) => (
            <Card key={product.id} tone="light" className="flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#2563EB]">
                  Status: {product.status} <span aria-hidden="true">·</span> Early Access
                </p>
                <h2 className="mt-2 text-2xl font-bold text-[#0B1220]">{product.name}</h2>
                <p className="mt-2 text-sm font-medium text-slate-700">{product.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{product.description}</p>

                <div className="mt-5 border-t border-slate-200 pt-4">
                  <p className="text-xs font-semibold text-[#0B1220]">Planned Features</p>
                  <ul className="mt-2.5 space-y-2 text-sm text-slate-600">
                    {product.plannedFeatures.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-slate-200 pt-4">
                  <p className="text-xs font-semibold text-[#0B1220]">Intended Use Cases</p>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-600">
                    {product.useCases.map((uc) => (
                      <li key={uc}>· {uc}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-2">
                <Button
                  type="button"
                  variant="primary"
                  className="w-full"
                  onClick={() => handleSelectForWaitlist(product.name)}
                >
                  Request Early Access
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="product-waitlist" tone="dark">
        <div className="mx-auto max-w-4xl">
          <SectionHeader
            tone="dark"
            kicker="Early-Access Waitlist"
            title="Get notified when previews open."
            subtitle="Leave your email and let us know which KLYROVA product fits your workflow. We only write when an early-access build or demo is ready."
          />
          <div className="mt-8 rounded-xl border border-slate-800 bg-[#111B2E]/90 p-6 sm:p-8">
            <WaitlistForm selectedProduct={selectedProduct} />
          </div>
        </div>
      </Section>
    </>
  );
}
