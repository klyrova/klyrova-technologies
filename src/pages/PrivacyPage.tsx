import { Section } from '../components/ui/Section';
import { SeoHead } from '../components/ui/SeoHead';

export function PrivacyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy"
        description="Privacy Policy for KLYROVA Technologies covering data collection, usage, retention, and user rights."
        path="/privacy"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy' },
        ]}
      />

      <Section tone="deep" className="py-14 md:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#38BDF8]">
            Legal Document · Draft Pending Qualified Legal Review
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-slate-400">
            Status: Launch draft prepared for review before public commercial rollout.
          </p>
        </div>
      </Section>

      <Section tone="light">
        <div className="mx-auto max-w-3xl space-y-8 text-sm leading-relaxed text-slate-700 sm:text-base">
          <div>
            <h2 className="text-xl font-bold text-[#0B1220]">1. Who We Are</h2>
            <p className="mt-2">
              KLYROVA Technologies (“KLYROVA”, “we”, “us”) is a digital engineering and software
              solutions company. For privacy enquiries or deletion requests, contact us at{' '}
              <a href="mailto:contact@klyrovatech.com" className="text-[#2563EB] underline">
                contact@klyrovatech.com
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B1220]">2. Information We Collect</h2>
            <p className="mt-2">
              We collect only information you voluntarily submit through our website forms:
              contact details (name, email address, phone/WhatsApp number, organisation name),
              project requirements submitted in our enquiry wizard or cost estimator, consultation
              booking preferences, product waitlist registrations, and newsletter subscriptions (with
              recorded consent timestamp).
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B1220]">3. How We Use Information</h2>
            <p className="mt-2">
              Submitted information is used strictly to respond to your enquiries, prepare project
              proposals, schedule consultations, send product early-access notices, or deliver
              updates you explicitly opted into. We never sell or rent your personal information to
              third parties.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B1220]">4. Storage, Retention & Security</h2>
            <p className="mt-2">
              Submissions are validated server-side and stored in access-controlled records. We
              retain enquiry records only for as long as necessary to communicate with you,
              deliver agreed services, or comply with applicable legal obligations.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0B1220]">5. Your Rights</h2>
            <p className="mt-2">
              You may request access to, correction of, or deletion of your personal data at any
              time, or unsubscribe from updates immediately by contacting{' '}
              <a href="mailto:contact@klyrovatech.com" className="text-[#2563EB] underline">
                contact@klyrovatech.com
              </a>
              .
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
