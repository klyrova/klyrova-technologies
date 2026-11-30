export interface FaqCategory {
  category: string;
  items: Array<{
    question: string;
    answer: string;
  }>;
}

export const faqCategories: FaqCategory[] = [
  {
    category: 'Pricing',
    items: [
      {
        question: 'Why does KLYROVA use quotation-based pricing instead of fixed packages?',
        answer:
          'Every business has different workflows, integrations, and content readiness. Quotation-based pricing ensures you only pay for the features and engineering scope your project genuinely needs, with every deliverable listed in writing.',
      },
      {
        question: 'Are the numbers in the Project Cost Estimator a final price?',
        answer:
          'No. The estimator provides an indicative planning range based on baseline effort multipliers. A formal, binding quotation is issued only after a Discovery conversation confirms your exact scope.',
      },
      {
        question: 'What is included in a typical quotation?',
        answer:
          'Every written quote specifies the included pages or modules, core features, design scope, estimated timeline, included revision rounds, and post-launch handover or support terms—plus a clear list of any third-party costs (such as domain, hosting, or paid APIs).',
      },
    ],
  },
  {
    category: 'Timelines',
    items: [
      {
        question: 'How long does a typical website or custom software project take?',
        answer:
          'Focused business websites typically take 2–4 weeks, while custom web applications, management systems, or AI/automation pipelines generally range from 4–12 weeks depending on scope and how quickly content and feedback are provided.',
      },
      {
        question: 'What most commonly delays a project timeline?',
        answer:
          'Delayed text content, branding assets, or third-party account credentials. To prevent delays, we confirm a clear Content Checklist with you during Discovery before development starts.',
      },
    ],
  },
  {
    category: 'Revisions',
    items: [
      {
        question: 'How do design and feature revisions work?',
        answer:
          'Each milestone (wireframes/design and staging build) includes structured feedback rounds defined in your proposal. Reviewing changes in consolidated rounds keeps timelines predictable and avoids mid-build rework.',
      },
      {
        question: 'What happens if we need new features after the scope is approved?',
        answer:
          'New features outside the initial written scope can be added at any point as a separate, clearly priced change request or scheduled for a Phase 2 release so your initial launch stays on track.',
      },
    ],
  },
  {
    category: 'Maintenance and Support',
    items: [
      {
        question: 'Do you provide support after the website or software launches?',
        answer:
          'Yes. Every launch includes an initial handover window to verify stability in production. Beyond launch, we offer optional maintenance plans covering security updates, backup checks, and ongoing enhancements.',
      },
      {
        question: 'Who pays for hosting, domains, and third-party APIs?',
        answer:
          'Infrastructure accounts (domain registrar, cloud hosting, database, or AI API keys) are registered under your organisation’s ownership so you maintain full control and direct billing visibility.',
      },
    ],
  },
  {
    category: 'Ownership of Code and Content',
    items: [
      {
        question: 'Will we own the website code, content, and domain once the project is complete?',
        answer:
          'Yes. Upon final payment under the agreed project terms, you own your custom project codebase, content, and domain assets—never locked into a proprietary agency platform (excluding any clearly identified open-source libraries or KLYROVA internal SaaS products licensed separately).',
      },
      {
        question: 'Can you sign a Non-Disclosure Agreement (NDA)?',
        answer:
          'Yes. We treat all client briefs as confidential by default and are happy to sign a mutual NDA prior to discussing sensitive business workflows or product ideas.',
      },
    ],
  },
  {
    category: 'Getting Started',
    items: [
      {
        question: 'What do I need to prepare before booking a free consultation?',
        answer:
          'You do not need a technical specification. Just bring a plain description of the problem you want to solve, who will use the solution, and your rough target timeline.',
      },
      {
        question: 'How quickly will KLYROVA respond after I submit an enquiry?',
        answer:
          'We review all incoming enquiries and consultation requests and respond within 1 business day.',
      },
    ],
  },
];
