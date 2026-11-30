export interface ProcessStep {
  stepNumber: string;
  title: string;
  summary: string;
  whatClientDoes: string;
  whatWeDo: string;
  whatClientReceives: string;
  estimatedDuration: string;
}

export const processSteps: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Discovery',
    summary: 'Understand the real problem, audience, and business goals before proposing technology.',
    whatClientDoes: 'Share your goals, existing workflows, constraints, and examples in a 30-minute call or brief.',
    whatWeDo: 'Ask clarifying questions, identify bottlenecks, and confirm what actually needs to be built.',
    whatClientReceives: 'A clear problem summary and recommended approach.',
    estimatedDuration: '2–4 business days (estimate)',
  },
  {
    stepNumber: '02',
    title: 'Proposal & Scope',
    summary: 'Turn shared goals into a transparent written plan with zero ambiguity.',
    whatClientDoes: 'Review the scope, ask questions, and approve deliverables, timeline, and quotation.',
    whatWeDo: 'Define exact features, exclusions, milestone schedule, revision rounds, and pricing.',
    whatClientReceives: 'Written scope document, milestone plan, and formal quotation.',
    estimatedDuration: '2–5 business days (estimate)',
  },
  {
    stepNumber: '03',
    title: 'Design',
    summary: 'Map page structure, user flows, and visual hierarchy before full engineering.',
    whatClientDoes: 'Provide brand assets/copy inputs and review wireframes or interactive layouts.',
    whatWeDo: 'Create responsive layouts, UI components, and accessible states aligned with your brand.',
    whatClientReceives: 'Clickable layouts or visual mockups for sign-off before development.',
    estimatedDuration: '1–2 weeks (estimate, depends on scope)',
  },
  {
    stepNumber: '04',
    title: 'Development',
    summary: 'Engineer clean, typed frontend, backend, database, and automation components.',
    whatClientDoes: 'Review milestone previews at scheduled checkpoints and share timely feedback.',
    whatWeDo: 'Build modular code, configure databases/APIs, and verify server-side validation.',
    whatClientReceives: 'Live staging preview URLs after key engineering milestones.',
    estimatedDuration: '2–6 weeks (estimate, depends on scope)',
  },
  {
    stepNumber: '05',
    title: 'Testing',
    summary: 'Verify real devices, edge cases, form validation, security headers, and speed.',
    whatClientDoes: 'Complete user acceptance testing on staging and confirm content accuracy.',
    whatWeDo: 'Test across mobile and desktop widths, keyboard navigation, error states, and SEO tags.',
    whatClientReceives: 'QA sign-off checklist and resolved issue log.',
    estimatedDuration: '3–7 business days (estimate)',
  },
  {
    stepNumber: '06',
    title: 'Delivery',
    summary: 'Launch smoothly onto production infrastructure with full handover.',
    whatClientDoes: 'Approve final go-live and domain connection.',
    whatWeDo: 'Configure production domain, SSL, backups, analytics, and deliver source access/docs.',
    whatClientReceives: 'Live production application, documentation, and handover walkthrough.',
    estimatedDuration: '2–3 business days (estimate)',
  },
  {
    stepNumber: '07',
    title: 'Support',
    summary: 'Keep your software reliable, patched, and ready to grow.',
    whatClientDoes: 'Flag new requirements or support requests via our shared channel.',
    whatWeDo: 'Monitor health, apply security updates, and ship agreed incremental improvements.',
    whatClientReceives: 'Ongoing peace of mind and documented maintenance updates.',
    estimatedDuration: 'Ongoing (optional post-launch plan)',
  },
];

export const communicationPlan = {
  pointOfContact: 'Dedicated Project Lead (direct contact from Discovery through Delivery)',
  updateCadence: 'Weekly structured progress summaries plus milestone preview links',
  tools: [
    {
      name: 'Email',
      purpose: 'Formal proposals, scope approvals, milestone summaries, and written documentation',
    },
    {
      name: 'WhatsApp',
      purpose: 'Quick clarifications, scheduling check-ins, and responsive day-to-day coordination',
    },
    {
      name: 'Shared Project Board',
      purpose: 'Transparent view of tasks in progress, items awaiting feedback, and completed milestones',
    },
  ],
};
