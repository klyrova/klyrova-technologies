import { ShieldCheck } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Section } from '../components/ui/Section';
import { SeoHead } from '../components/ui/SeoHead';

const SECURITY_PILLARS = [
  {
    title: 'What information we collect and why',
    body: 'We collect only the contact details and project specifications you deliberately submit through our enquiry, consultation, estimator, waitlist, or newsletter forms. We use this solely to evaluate your request, prepare proposals, or send updates you opted into.',
  },
  {
    title: 'Where data is stored and who can access it',
    body: 'Submissions are validated on the server and stored in access-controlled backend records with strict least-privilege rules. Public visitors can only submit forms—never read other people’s enquiries. Access is restricted strictly to authorised KLYROVA personnel.',
  },
  {
    title: 'How long data is kept and how to delete it',
    body: 'We retain enquiry records only as long as needed for active communication, project delivery, or legal recordkeeping. You may request export or permanent deletion of your personal contact data at any time by emailing contact@klyrovatech.com.',
  },
  {
    title: 'Confidentiality and NDA on request',
    body: 'All business ideas, workflow notes, and attachments shared with KLYROVA are treated as strictly confidential. If your organisation requires a formal Non-Disclosure Agreement (NDA) before sharing proprietary details, we will sign one prior to Discovery.',
  },
  {
    title: 'Engineering hygiene across client builds',
    body: 'Every project we build enforces HTTPS transport, server-side input validation, rate limiting on public forms, environment-isolated secret keys (never exposed in client bundles), and regular dependency patching.',
  },
  {
    title: 'Honesty on certifications',
    body: 'We do not claim ISO, SOC 2, or third-party compliance certifications that KLYROVA does not currently hold. Where a client requires specific regulatory controls, we engineer to those requirements transparently and document every safeguard.',
  },
];

export function SecurityPage() {
  return (
    <>
      <SeoHead
        title="Security & Privacy Approach"
        description="Plain-language explanation of how KLYROVA Technologies handles client data, confidentiality, NDAs, retention, and application security."
        path="/security"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Security & Privacy', path: '/security' },
        ]}
      />

      <Section tone="deep" className="py-16 md:py-24">
        <div className="hero-entrance max-w-3xl">
          <div className="inline-flex items-center gap-2 text-sm font-medium text-[#38BDF8]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Trust & Confidentiality</span>
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            How we protect your <span className="text-[#38BDF8]">information and ideas</span>.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            A plain-language overview of what data we collect, where it lives, who can access it,
            and how we safeguard client confidentiality.
          </p>
        </div>
      </Section>

      <Section tone="light">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SECURITY_PILLARS.map((item) => (
            <Card key={item.title} tone="light" interactive={false}>
              <h2 className="text-lg font-bold text-[#0B1220]">{item.title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.body}</p>
            </Card>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Button to="/privacy" variant="secondary" surface="light">
            Read Full Privacy Policy
          </Button>
          <Button to="/contact" variant="primary">
            Request NDA Before Discovery
          </Button>
        </div>
      </Section>
    </>
  );
}
