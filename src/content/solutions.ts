export interface SolutionAudience {
  id: string;
  audience: string;
  headline: string;
  typicalProblems: string[];
  howKlyrovaHelps: string;
  exampleDeliverables: string[];
  recommendedServiceSlug: string;
}

export const solutionsData: SolutionAudience[] = [
  {
    id: 'educational-institutions',
    audience: 'Schools & Educational Institutions',
    headline: 'Structured digital portals and clear communication for schools and institutes.',
    typicalProblems: [
      'Outdated websites that are difficult for parents and students to navigate on mobile',
      'Manual paper or spreadsheet tracking for admissions enquiries and fee notices',
      'Scattered announcements across chat groups with no central record',
    ],
    howKlyrovaHelps:
      'We build fast, accessible institution websites alongside clean internal portals that simplify enquiry collection, student communication, and administrative workflows.',
    exampleDeliverables: [
      'Mobile-first school website with structured admissions enquiry forms',
      'Role-based parent, teacher, and administrator noticeboard portal (possible scope)',
      'Automated enquiry acknowledgement and spreadsheet/database logging',
    ],
    recommendedServiceSlug: 'custom-software-development',
  },
  {
    id: 'small-medium-businesses',
    audience: 'Small & Medium Businesses',
    headline: 'Dependable software and automation that remove daily operational friction.',
    typicalProblems: [
      'Qualified leads getting lost across missed emails, calls, and disconnected sheets',
      'Hours spent every week compiling repetitive status updates or client quotes',
      'Websites that look generic and fail to explain what the business actually delivers',
    ],
    howKlyrovaHelps:
      'We clarify your digital presence and connect your lead capture, internal tracking, and customer communication into one reliable flow.',
    exampleDeliverables: [
      'Credibility-focused company website with guided project or service enquiry forms',
      'Automated lead routing to email, WhatsApp notifications, and a shared tracker',
      'Custom internal quotation or client-onboarding workflow (possible scope)',
    ],
    recommendedServiceSlug: 'business-process-automation',
  },
  {
    id: 'startups-entrepreneurs',
    audience: 'Startups & Entrepreneurs',
    headline: 'Lean, production-minded engineering from initial concept to launch.',
    typicalProblems: [
      'Over-engineered prototypes that take months to build before reaching real users',
      'Unclear technical scope and unpredictable agency estimates',
      'Need for clean, maintainable code that a future internal team can inherit smoothly',
    ],
    howKlyrovaHelps:
      'We focus on the essential first release—scoping cleanly, shipping typed code with clear documentation, and avoiding features that do not serve early users.',
    exampleDeliverables: [
      'Launch-ready MVP web application with user authentication and core data workflows',
      'Product landing page with early-access waitlist and analytics tracking',
      'Grounded AI workflow prototype for specific user tasks (possible scope)',
    ],
    recommendedServiceSlug: 'website-web-app-development',
  },
  {
    id: 'retail-restaurants-service',
    audience: 'Retail, Restaurants & Service Providers',
    headline: 'Practical digital storefronts, booking flows, and local customer convenience.',
    typicalProblems: [
      'High commission fees on third-party platforms with zero direct customer ownership',
      'Confusing menu, catalogue, or appointment booking experiences on mobile phones',
      'Manual booking confirmations leading to scheduling mistakes',
    ],
    howKlyrovaHelps:
      'We create straightforward mobile experiences for browsing menus or services, requesting bookings, and connecting customers directly via WhatsApp or email.',
    exampleDeliverables: [
      'Fast mobile catalogue or digital menu designed for instant scanning',
      'Direct table, appointment, or service booking request system',
      'Automated confirmation and reminder messages (possible scope)',
    ],
    recommendedServiceSlug: 'ui-ux-design',
  },
  {
    id: 'custom-management-systems',
    audience: 'Organisations Needing Custom Management Systems',
    headline: 'Software tailored around your exact rules when generic tools fall short.',
    typicalProblems: [
      'Paying for bloated SaaS tools where 80% of features go unused',
      'Fragile multi-tab spreadsheets breaking when multiple staff edit at once',
      'No single dashboard showing accurate daily operations and pending tasks',
    ],
    howKlyrovaHelps:
      'We design custom relational databases and role-specific interfaces built strictly around your workflow—nothing extra to slow your team down.',
    exampleDeliverables: [
      'Multi-role operations dashboard with audit logs and permission controls',
      'Inventory, order, or service-ticket lifecycle management system (possible scope)',
      'Automated PDF/CSV summary exports and scheduled management reports',
    ],
    recommendedServiceSlug: 'custom-software-development',
  },
];
