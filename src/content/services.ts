export interface ServiceItem {
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  whatItIs: string;
  whoItIsFor: string[];
  deliverables: string[];
  howWeWork: string[];
  technologies: string[];
  indicativeTimeline: string;
  explorerGoal: string;
  explorerNextStep: string;
}

export const servicesData: ServiceItem[] = [
  {
    number: '01',
    slug: 'website-web-app-development',
    title: 'Website and Web Application Development',
    shortTitle: 'Websites & Web Apps',
    tagline: 'Fast, responsive websites and interactive web platforms engineered for conversion.',
    summary:
      'Business websites, multi-page web applications, customer portals, and e-commerce storefronts built with clean architecture and mobile-first speed.',
    whatItIs:
      'We engineer modern websites and full-stack web applications from scratch—structured for clarity, fast mobile performance, search visibility, and reliable lead capture.',
    whoItIsFor: [
      'Small and medium businesses establishing a credible digital presence',
      'Startups launching an initial web product or customer portal',
      'Schools, clinics, and service providers needing online booking or catalogues',
      'Retail brands moving into structured online ordering',
    ],
    deliverables: [
      'Responsive UI built across mobile, tablet, and desktop breakpoints',
      'Structured SEO metadata, sitemaps, and semantic HTML accessibility',
      'Validated enquiry, booking, or onboarding forms with spam protection',
      'Clean deployment pipeline with SSL, security headers, and analytics hooks',
    ],
    howWeWork: [
      'Map out your target audience, core pages, and conversion goals before writing code.',
      'Design clear page hierarchies and test mobile responsiveness early.',
      'Build with typed components and server-validated form handlers.',
      'Run accessibility, speed, and cross-browser checks prior to launch.',
    ],
    technologies: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    indicativeTimeline: 'Indicative timeline: 2–6 weeks depending on page count and interactive features.',
    explorerGoal: 'Launch a modern website or web application',
    explorerNextStep: 'Request a website scope or explore our cost estimator for an indicative range.',
  },
  {
    number: '02',
    slug: 'custom-software-development',
    title: 'Custom Software Development',
    shortTitle: 'Custom Software',
    tagline: 'Tailored internal tools, dashboards, and management systems built around your workflow.',
    summary:
      'Management systems, operational dashboards, role-based portals, and internal software designed specifically for how your team actually operates.',
    whatItIs:
      'Off-the-shelf tools often force teams into rigid spreadsheets or disconnected apps. We build custom software that fits your exact operational rules, permissions, and reporting needs.',
    whoItIsFor: [
      'Growing teams outgrowing spreadsheets and manual record-keeping',
      'Educational institutions managing admissions, attendance, or portals',
      'Operations managers needing unified inventory, billing, or job tracking',
      'Founders building proprietary SaaS platforms or client portals',
    ],
    deliverables: [
      'Role-based access control for admins, staff, and external users',
      'Structured relational database schema with audit-ready records',
      'Operational dashboards with filtering, search, and export capabilities',
      'Documentation and handover training for your internal team',
    ],
    howWeWork: [
      'Shadow or map your current manual workflow to remove unnecessary steps.',
      'Define data models, user roles, and edge cases in plain language.',
      'Deliver working milestones iteratively so your team can test real screens early.',
      'Verify data integrity, permissions, and backup routines before rollout.',
    ],
    technologies: ['TypeScript', 'React', 'Node.js', 'Express', 'PostgreSQL', 'REST APIs'],
    indicativeTimeline: 'Indicative timeline: 5–12 weeks depending on module count and integrations.',
    explorerGoal: 'Build a custom management system or portal',
    explorerNextStep: 'Outline your required modules using our 4-step Project Enquiry Wizard.',
  },
  {
    number: '03',
    slug: 'ai-powered-solutions',
    title: 'AI-Powered Solutions',
    shortTitle: 'AI Solutions',
    tagline: 'Practical AI applications grounded in your real business data and clear guardrails.',
    summary:
      'Custom AI assistants, document processing, intelligent search, and API integrations designed for accuracy, human handoff, and cost control.',
    whatItIs:
      'We build focused AI features that solve concrete operational bottlenecks—such as summarizing documents, routing support questions from approved knowledge bases, or extracting structured records.',
    whoItIsFor: [
      'Teams spending hours manually sorting documents, emails, or enquiries',
      'Businesses wanting an assistant grounded strictly in approved company docs',
      'Product teams adding intelligent classification or drafting into existing software',
    ],
    deliverables: [
      'Server-side AI integration with strict API key protection and rate limits',
      'Grounded retrieval workflows with explicit fallback to human support',
      'Prompt-injection safeguards, input validation, and usage logging',
      'Clear UI indicators distinguishing AI-assisted output from verified records',
    ],
    howWeWork: [
      'Audit whether an AI model is genuinely the right tool or if deterministic logic is better.',
      'Design strict boundaries so the system never invents prices, policies, or commitments.',
      'Test edge cases, latency, and fallback paths with real sample inputs.',
      'Monitor usage and refine prompts or retrieval quality after rollout.',
    ],
    technologies: ['Gemini API', 'TypeScript', 'Node.js', 'Vector Retrieval', 'JSON Schema Validation'],
    indicativeTimeline: 'Indicative timeline: 3–8 weeks depending on data sources and validation rules.',
    explorerGoal: 'Integrate practical AI into our product or workflow',
    explorerNextStep: 'Book a free consultation to evaluate feasibility and data readiness.',
  },
  {
    number: '04',
    slug: 'business-process-automation',
    title: 'Business Process Automation',
    shortTitle: 'Process Automation',
    tagline: 'Eliminate repetitive manual data entry, reporting, and handoffs across your tools.',
    summary:
      'Automated lead routing, scheduled reporting, invoice/document pipelines, and cross-platform API sync that free up team hours.',
    whatItIs:
      'We connect the tools you already rely on—forms, spreadsheets, email, WhatsApp notifications, databases, and accounting—so routine updates happen reliably in the background.',
    whoItIsFor: [
      'Small teams copying data manually between forms, sheets, and email',
      'Service businesses wanting instant enquiry routing and confirmation messages',
      'Managers needing weekly summaries compiled automatically without manual formatting',
    ],
    deliverables: [
      'Reliable webhook and API bridges with retry handling and failure alerts',
      'Automated notification flows (email, WhatsApp triggers, or shared boards)',
      'Scheduled data syncs and clean summary exports',
      'Clear runbook explaining how each automation behaves and how to pause it',
    ],
    howWeWork: [
      'Document every repetitive manual task and measure where errors or delays happen.',
      'Design idempotent workflows that handle missing fields or network timeouts safely.',
      'Test end-to-end with sandbox records before connecting live customer channels.',
      'Provide monitoring alerts so silent failures never go unnoticed.',
    ],
    technologies: ['Node.js', 'Webhooks', 'REST APIs', 'Scheduled Jobs', 'Resend', 'PostgreSQL'],
    indicativeTimeline: 'Indicative timeline: 2–5 weeks depending on the number of connected tools.',
    explorerGoal: 'Automate repetitive manual tasks and reporting',
    explorerNextStep: 'Share the tools you currently use and what tasks take up your team’s time.',
  },
  {
    number: '05',
    slug: 'ui-ux-design',
    title: 'UI/UX Design and Digital Experiences',
    shortTitle: 'UI/UX Design',
    tagline: 'Clear, accessible interfaces designed so users never have to guess what to do next.',
    summary:
      'User flows, wireframes, design systems, and accessible responsive interfaces crafted for readability, trust, and smooth interaction.',
    whatItIs:
      'Good software feels effortless because every screen has a clear purpose. We design structured layouts, component libraries, and user journeys before engineering begins.',
    whoItIsFor: [
      'Founders turning an early idea into clickable screens for validation',
      'Businesses whose current website or software feels cluttered or dated',
      'Engineering teams needing a consistent component system and brand language',
    ],
    deliverables: [
      'User journey maps and low-friction navigation architecture',
      'Responsive component design covering mobile, tablet, and desktop',
      'WCAG AA colour contrast verification and accessible form states',
      'Developer-ready design tokens for typography, spacing, and surface hierarchy',
    ],
    howWeWork: [
      'Clarify what the user is trying to accomplish on each screen in under 10 seconds.',
      'Structure wireframes to test hierarchy before adding visual polish.',
      'Apply disciplined colour, typography, and spacing rules without clutter.',
      'Validate interactive states—loading, empty, validation error, and success.',
    ],
    technologies: ['Figma', 'Tailwind Design Tokens', 'Accessible HTML/ARIA', 'Motion Systems'],
    indicativeTimeline: 'Indicative timeline: 2–5 weeks depending on number of unique flows.',
    explorerGoal: 'Design a clean, intuitive interface or product prototype',
    explorerNextStep: 'Talk with us about your product concept or existing interface friction.',
  },
  {
    number: '06',
    slug: 'maintenance-technical-support',
    title: 'Maintenance and Technical Support',
    shortTitle: 'Maintenance & Support',
    tagline: 'Dependable ongoing updates, security patching, backups, and technical stewardship.',
    summary:
      'Post-launch monitoring, dependency updates, bug fixes, backup verification, and incremental feature improvements to keep systems healthy.',
    whatItIs:
      'Software is not a one-day event. We provide structured ongoing maintenance so your website, custom software, or automations stay secure, fast, and aligned as your business evolves.',
    whoItIsFor: [
      'Businesses without an in-house engineering team after project launch',
      'Organisations needing regular dependency updates, uptime checks, and backups',
      'Teams planning steady incremental improvements after an initial release',
    ],
    deliverables: [
      'Scheduled security and dependency updates',
      'Database backup verification and restore readiness checks',
      'Performance and Core Web Vitals monitoring',
      'Agreed monthly support hours for small adjustments and technical troubleshooting',
    ],
    howWeWork: [
      'Establish clear response expectations and a shared channel for support requests.',
      'Test updates in a staging environment before deploying to production.',
      'Track recurring issues so root causes are fixed permanently.',
      'Review performance and upcoming needs on a regular cadence.',
    ],
    technologies: ['Vercel', 'GitHub CI', 'PostgreSQL Backups', 'Lighthouse Monitoring'],
    indicativeTimeline: 'Ongoing monthly retainer or scoped support blocks agreed in advance.',
    explorerGoal: 'Maintain, secure, or improve an existing site or system',
    explorerNextStep: 'Tell us about your current stack and support needs via our contact page.',
  },
];
