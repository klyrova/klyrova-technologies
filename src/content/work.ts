export type WorkTrack =
  | 'Website Development'
  | 'Custom Software'
  | 'Business Automation';

export interface WorkProject {
  code: string;
  slug: string;
  folderName: string;
  title: string;
  label: WorkTrack;
  serviceCategory: string;
  industry: string;
  featured: boolean;
  image?: string;
  imageAlt: string;
  objective: string;
  ourRole: string;
  challenge: string;
  solution: string;
  keyModules: string[];
  technologies: string[];
  /** Optional live deployment URL (https://...). Add whenever a project goes live. */
  liveUrl?: string;
}

export function getSafeLiveUrl(rawUrl?: string): string | null {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export const WORK_TRACKS: {
  id: WorkTrack;
  number: string;
  title: string;
  description: string;
}[] = [
  {
    id: 'Website Development',
    number: '01',
    title: 'Website Development',
    description:
      'Fast, mobile-first business websites designed for local discovery, service clarity, and direct bookings.',
  },
  {
    id: 'Custom Software',
    number: '02',
    title: 'Custom Software',
    description:
      'Role-based management platforms, operational CRMs, and booking engines tailored to daily workflows.',
  },
  {
    id: 'Business Automation',
    number: '03',
    title: 'Business Automation',
    description:
      'Reliable background pipelines connecting WhatsApp, order sheets, invoices, and payment confirmations.',
  },
];

export const workProjects: WorkProject[] = [
  // 01-WEBSITE-DEVELOPMENT (01 - 08)
  {
    code: '01',
    slug: 'beauty-salon-website',
    folderName: '01-Beauty-Salon-Website',
    title: 'Beauty Salon Website',
    label: 'Website Development',
    serviceCategory: 'Website and Web Application Development',
    industry: 'Beauty & Hair Studio',
    featured: true,
    image: '/src/assets/images/work_beauty_salon_1795948528486.jpg',
    imageAlt:
      'Modern luxury beauty salon interior with arched illuminated mirrors, travertine counters, and cream styling chairs',
    objective:
      'Create an editorial salon website with clear treatment menus, transparent service pricing, and instant appointment enquiry routing.',
    ourRole: 'UI/UX Design, Responsive Frontend & Booking Enquiry Flow',
    challenge:
      'Walk-in and social media visitors often message repeatedly to ask about haircut pricing, stylist availability, and salon timings.',
    solution:
      'Structured a fast mobile-first catalogue organized by Hair, Skin, and Bridal treatments paired with a direct slot request form and WhatsApp handoff.',
    keyModules: [
      'Categorized service & pricing menu (Hair, Skin, Spa, Grooming)',
      'Stylist profile showcase & studio gallery',
      'Direct appointment request form with WhatsApp confirmation',
      'Local SEO metadata, Google Maps embed & opening hours',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'WhatsApp Link', 'SEO Schema'],
  },
  {
    code: '02',
    slug: 'beauty-parlour-website',
    folderName: '02-Beauty-Parlour-Website',
    title: 'Beauty Parlour Website',
    label: 'Website Development',
    serviceCategory: 'Website and Web Application Development',
    industry: 'Bridal & Personal Care',
    featured: false,
    imageAlt:
      'Beauty parlour digital lookbook and bridal package showcase layout preview',
    objective:
      'Present bridal makeup packages, seasonal skincare rituals, and home-visit beauty bookings in a clear, trustworthy storefront.',
    ourRole: 'Visual Direction, Package Architecture & Mobile Lead Capture',
    challenge:
      'Prospective bridal clients struggle to compare multi-day makeup packages and book trial sessions from cluttered social feeds.',
    solution:
      'Built a dedicated bridal & occasion lookbook with side-by-side package breakdowns, before/after portfolio frames, and instant consultation requests.',
    keyModules: [
      'Bridal, engagement & party makeup package comparisons',
      'Lookbook gallery with service tags & trial booking CTA',
      'Pre-bridal skincare checklist & FAQ guide',
      'One-tap WhatsApp enquiry with selected package pre-filled',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Responsive Grid', 'Form Validation'],
  },
  {
    code: '03',
    slug: 'wedding-event-website',
    folderName: '03-Wedding-Event-Website',
    title: 'Wedding & Event Website',
    label: 'Website Development',
    serviceCategory: 'Website and Web Application Development',
    industry: 'Weddings & Celebrations',
    featured: true,
    image: '/src/assets/images/work_wedding_events_1795948528911.jpg',
    imageAlt:
      'Outdoor wedding reception pavilion at twilight illuminated with warm string lights, floral centerpieces, and banquet tables',
    objective:
      'Showcase wedding planning services, venue decor portfolios, and bespoke event packages to turn enquiries into discovery calls.',
    ourRole: 'Editorial Web Design, Portfolio Curation & Enquiry Pipeline',
    challenge:
      'Event agencies lose high-value bookings when couples cannot quickly verify past decor scale, guest capacities, and planning scope.',
    solution:
      'Crafted a visual showcase structured by celebration type—destination weddings, sangeet stages, and corporate galas—backed by a structured date-availability form.',
    keyModules: [
      'Curated event portfolio filtered by ceremony & decor style',
      'Turnkey planning vs. decor-only service breakdown',
      'Event date, city & estimated guest-count enquiry capture',
      'Direct planner consultation & WhatsApp coordination',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Motion', 'Express API'],
  },
  {
    code: '04',
    slug: 'food-catering-website',
    folderName: '04-Food-Catering-Website',
    title: 'Food Catering Website',
    label: 'Website Development',
    serviceCategory: 'Website and Web Application Development',
    industry: 'Catering & Hospitality',
    featured: true,
    image: '/src/assets/images/work_food_catering_1795948529297.jpg',
    imageAlt:
      'Gourmet catering buffet table spread on dark slate and warm oak with brass chafing dishes and plated appetizers',
    objective:
      'Make bulk menu planning effortless for weddings, corporate lunches, and house parties with custom tasting and quote requests.',
    ourRole: 'Menu Architecture, Quote Request UI & Backend Routing',
    challenge:
      'Clients planning 50-to-1,000+ plate events get frustrated sending long WhatsApp texts without knowing available cuisines or serving formats.',
    solution:
      'Engineered an interactive menu explorer with Veg/Non-Veg/Jain filters, per-plate package tiers, and an instant event quote form.',
    keyModules: [
      'Interactive buffet & live-counter menu browser',
      'Event tier templates (Corporate Box, Family Gathering, Grand Buffet)',
      'Custom plate-count & dietary preference quote form',
      'Hygiene standards & kitchen preparation showcase',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Zod', 'Node.js'],
  },
  {
    code: '05',
    slug: 'travel-tourism-website',
    folderName: '05-Travel-Tourism-Website',
    title: 'Travel & Tourism Website',
    label: 'Website Development',
    serviceCategory: 'Website and Web Application Development',
    industry: 'Travel & Tour Agencies',
    featured: true,
    image: '/src/assets/images/work_travel_tourism_1795948529617.jpg',
    imageAlt:
      'Misty emerald coastal mountain ridges and serene bay under warm golden hour sunlight',
    objective:
      'Present domestic and international tour packages with day-by-day itineraries, clear inclusions, and quick custom trip requests.',
    ourRole: 'Destination Showcase UI, Itinerary Layout & Lead Capture',
    challenge:
      'Travel agencies often rely on static PDF brochures that are awkward to read on phones and hard to update when seasonal pricing changes.',
    solution:
      'Designed clean web itinerary pages featuring day-wise highlights, transparent inclusion/exclusion lists, and direct callback scheduling.',
    keyModules: [
      'Destination cards organized by Domestic, International & Weekend trips',
      'Expandable day-by-day itinerary & stay highlights',
      'Clear Inclusions vs. Exclusions breakdown',
      'Custom group / honeymoon trip enquiry form',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Dynamic Routing', 'SEO'],
  },
  {
    code: '06',
    slug: 'education-consultancy-website',
    folderName: '06-Education-Consultancy-Website',
    title: 'Education Consultancy Website',
    label: 'Website Development',
    serviceCategory: 'Website and Web Application Development',
    industry: 'Overseas Education & Admissions',
    featured: false,
    imageAlt:
      'Education consultancy portal blueprint showing country guides, university finder, and counselling workflow',
    objective:
      'Help students and parents explore study destinations, scholarship pathways, and test-prep support while booking verified counselling sessions.',
    ourRole: 'Information Architecture, Student Flow Design & Lead Routing',
    challenge:
      'Students feel overwhelmed by complex visa rules and country deadlines, causing hesitation before booking an initial counselling session.',
    solution:
      'Built country-by-country destination guides, intake timeline summaries, and an accessible profile-evaluation enquiry flow.',
    keyModules: [
      'Study destination guides (UK, USA, Canada, Europe, Australia)',
      'Admission, SOP/LOR & visa documentation roadmap',
      'Intake calendar & eligibility pre-assessment form',
      'Parent-friendly FAQ and direct counsellor WhatsApp connect',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Zod Validation', 'Express'],
  },
  {
    code: '07',
    slug: 'school-college-website',
    folderName: '07-School-College-Website',
    title: 'School & College Website',
    label: 'Website Development',
    serviceCategory: 'Website and Web Application Development',
    industry: 'Academic Institutions',
    featured: false,
    imageAlt:
      'School and college website layout blueprint with campus announcements, academic programs, and admissions portal',
    objective:
      'Deliver an accessible, organized institutional website for parents, prospective students, and alumni with live notices and admissions forms.',
    ourRole: 'Accessible UI Design, Institutional Sitemap & Admissions Flow',
    challenge:
      'Parents struggle to find term calendars, fee schedules, and campus contact lines on outdated, non-responsive school websites.',
    solution:
      'Structured a clear academic portal featuring department pages, downloadable circulars, campus facilities, and online admissions enquiries.',
    keyModules: [
      'Academic programs, curriculum & faculty directory',
      'Digital Notice Board & exam/holiday calendar section',
      'Campus safety, labs, library & transport showcase',
      'Online admissions enquiry & campus visit scheduler',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'WCAG AA Accessibility', 'Node.js'],
    liveUrl: 'https://svhs-website.vercel.app/',
  },
  {
    code: '08',
    slug: 'restaurant-food-truck-website',
    folderName: '08-Restaurant-Food-Truck-Website',
    title: 'Restaurant & Food Truck Website',
    label: 'Website Development',
    serviceCategory: 'Website and Web Application Development',
    industry: 'Dining & Street Food',
    featured: false,
    imageAlt:
      'Restaurant and food truck digital menu and live location schedule interface preview',
    objective:
      'Showcase signature dishes, live food-truck weekly stop schedules, table reservations, and direct WhatsApp takeaway ordering.',
    ourRole: 'Digital Menu UX, Location Schedule Layout & Quick Order Flow',
    challenge:
      'Food trucks and neighborhood kitchens lose repeat customers when daily locations, sold-out specials, and menus live only in expiring stories.',
    solution:
      'Built a crisp, QR-ready menu website paired with a weekly stop tracker and direct party-tray or takeaway order routing.',
    keyModules: [
      'Fast-loading QR digital menu with dietary tags & spice indicators',
      'Weekly food truck stop schedule & embedded directions',
      'Table booking & takeaway pickup enquiry form',
      'Private event food-truck hire request flow',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Mobile-First UI', 'WhatsApp API'],
  },

  // 02-CUSTOM-SOFTWARE (09 - 12)
  {
    code: '09',
    slug: 'salon-management-system',
    folderName: '09-Salon-Management-System',
    title: 'Salon Management System',
    label: 'Custom Software',
    serviceCategory: 'Custom Software Development',
    industry: 'Salon & Spa Operations',
    featured: true,
    image: '/src/assets/images/work_salon_software_1795948530943.jpg',
    imageAlt:
      'Desktop monitor and tablet displaying a dark-themed salon appointment calendar and operational analytics interface',
    objective:
      'Replace paper appointment registers with a unified system covering staff scheduling, client visit history, billing, and product stock.',
    ourRole: 'Full-Stack Architecture, Database Schema & Role-Based Dashboard',
    challenge:
      'Double-booked chairs, forgotten client formula notes, and untracked retail inventory quietly erode salon margins every week.',
    solution:
      'Designed a multi-stylist calendar, GST-ready POS billing screen, membership balance tracker, and automated appointment reminder workflow.',
    keyModules: [
      'Drag-and-drop stylist chair & time-slot calendar',
      'Client profile history, hair/skin notes & membership credits',
      'Quick invoice generation with service + retail product split',
      'Stylist commission summary & low-stock alerts',
    ],
    technologies: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Role-Based Access'],
  },
  {
    code: '10',
    slug: 'wedding-event-management',
    folderName: '10-Wedding-Event-Management',
    title: 'Wedding & Event Management',
    label: 'Custom Software',
    serviceCategory: 'Custom Software Development',
    industry: 'Event Operations',
    featured: false,
    imageAlt:
      'Wedding and event operations software preview showing ceremony timeline, vendor assignments, and budget tracker',
    objective:
      'Coordinate multi-day wedding schedules, vendor deliverables, guest RSVPs, and client budgets inside one shared operations workspace.',
    ourRole: 'Workflow Engineering, Vendor Ledger Design & Client Portal',
    challenge:
      'Managing 15+ vendors across Haldi, Sangeet, and Reception events through scattered chats leads to missed deliveries and budget overruns.',
    solution:
      'Built a centralized event workspace linking function timelines, vendor payment milestones, guest room allocations, and real-time checklist sign-offs.',
    keyModules: [
      'Multi-function run-of-show timeline & crew task assignments',
      'Vendor directory, contracts & milestone payment tracker',
      'Guest RSVP, airport pickup & hotel room allocation sheet',
      'Client approval view for decor & budget revisions',
    ],
    technologies: ['React', 'TypeScript', 'Express', 'PostgreSQL', 'PDF Export'],
  },
  {
    code: '11',
    slug: 'education-consultancy-crm',
    folderName: '11-Education-Consultancy-CRM',
    title: 'Education Consultancy CRM',
    label: 'Custom Software',
    serviceCategory: 'Custom Software Development',
    industry: 'Admissions & Counselling',
    featured: false,
    imageAlt:
      'Education consultancy CRM Kanban pipeline showing student enquiry, university shortlist, offer letter, and visa stages',
    objective:
      'Track every student from first walk-in enquiry through university shortlisting, offer letters, loan/SOP checks, and final visa approval.',
    ourRole: 'CRM Data Modelling, Pipeline UX & Document Checklist Engine',
    challenge:
      'Counsellors tracking hundreds of applicants across spreadsheets miss critical intake deadlines and lose visibility on pending student documents.',
    solution:
      'Engineered a stage-based student pipeline with counsellor task reminders, secure document verification checklists, and partner commission tracking.',
    keyModules: [
      'Visual student pipeline (Enquiry → Shortlist → Applied → Offer → Visa)',
      'Per-country document checklist with missing-file alerts',
      'Counsellor follow-up log & intake deadline reminders',
      'Branch-wise conversion & university intake reporting',
    ],
    technologies: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'RBAC'],
  },
  {
    code: '12',
    slug: 'travel-booking-system',
    folderName: '12-Travel-Booking-System',
    title: 'Travel Booking System',
    label: 'Custom Software',
    serviceCategory: 'Custom Software Development',
    industry: 'Tour Operators & DMCs',
    featured: false,
    imageAlt:
      'Travel booking system console preview showing itinerary builder, hotel inventory, and booking ledger',
    objective:
      'Streamline custom itinerary quoting, hotel and cab allocations, passenger manifests, and partial-payment tracking for travel teams.',
    ourRole: 'System Architecture, Itinerary Engine & Booking Ledger',
    challenge:
      'Manually recalculating hotel nights, transfer vehicles, and seasonal markups for every revised quote slows sales teams down by hours.',
    solution:
      'Built a modular itinerary builder that auto-calculates package totals, generates branded PDF proposals, and tracks supplier & guest payments.',
    keyModules: [
      'Reusable destination & hotel rate-card builder',
      'Instant itinerary proposal & voucher generation',
      'Driver/hotel confirmation status & passenger manifest',
      'Installment payment schedule & supplier payout ledger',
    ],
    technologies: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'REST APIs'],
  },

  // 03-BUSINESS-AUTOMATION (13 - 15)
  {
    code: '13',
    slug: 'whatsapp-business-automation',
    folderName: '13-WhatsApp-Business-Automation',
    title: 'WhatsApp Business Automation',
    label: 'Business Automation',
    serviceCategory: 'Business Process Automation',
    industry: 'Customer Messaging & Support',
    featured: true,
    image: '/src/assets/images/work_whatsapp_automation_1795948531161.jpg',
    imageAlt:
      'Isometric architectural rendering of glowing sky-blue and emerald messaging conduits connected around a smartphone hub',
    objective:
      'Automate instant lead replies, appointment reminders, catalogue sharing, and human agent escalation over WhatsApp Business.',
    ourRole: 'Webhook Engineering, Structured Flows & CRM Synchronization',
    challenge:
      'Growing service businesses miss warm enquiries after hours or spend staff time answering repetitive pricing and location questions manually.',
    solution:
      'Built deterministic WhatsApp Cloud API workflows that capture structured enquiry details, send instant confirmations, and hand off complex queries to staff.',
    keyModules: [
      'Instant welcome & interactive service-menu routing',
      'Automated booking confirmation & 24-hour reminder triggers',
      'Bidirectional sync to Google Sheets, CRM, or internal inbox',
      'Clean human-agent takeover without losing conversation context',
    ],
    technologies: ['WhatsApp Cloud API', 'Node.js', 'Webhooks', 'Zod', 'Express'],
  },
  {
    code: '14',
    slug: 'catering-order-automation',
    folderName: '14-Catering-Order-Automation',
    title: 'Catering Order Automation',
    label: 'Business Automation',
    serviceCategory: 'Business Process Automation',
    industry: 'Catering & Cloud Kitchens',
    featured: false,
    imageAlt:
      'Catering order automation workflow diagram linking event order intake, ingredient prep sheets, and dispatch alerts',
    objective:
      'Convert confirmed catering bookings automatically into ingredient prep sheets, kitchen schedules, and vendor purchase alerts.',
    ourRole: 'Order Pipeline Design, Recipe Scaling Logic & Notification Routing',
    challenge:
      'Manually translating confirmed event menus into raw-material quantities for 300+ guests risks under-ordering or costly last-minute runs.',
    solution:
      'Engineered an order automation pipeline that scales ingredient weights by guest count, notifies kitchen leads, and tracks dispatch readiness.',
    keyModules: [
      'Automated plate-count to ingredient quantity scaling',
      'Daily kitchen production & packing checklist generation',
      'Instant WhatsApp & email order confirmations for clients',
      'Post-event balance & container-return reminder triggers',
    ],
    technologies: ['Node.js', 'TypeScript', 'Webhooks', 'Scheduled Jobs', 'PDF Gen'],
  },
  {
    code: '15',
    slug: 'invoice-payment-automation',
    folderName: '15-Invoice-Payment-Automation',
    title: 'Invoice & Payment Automation',
    label: 'Business Automation',
    serviceCategory: 'Business Process Automation',
    industry: 'Finance & Billing Operations',
    featured: false,
    imageAlt:
      'Invoice and payment automation pipeline showing PDF billing, payment links, webhook verification, and ledger sync',
    objective:
      'Generate itemized GST/tax invoices automatically upon milestone approval, send payment links, and reconcile receipts without manual entry.',
    ourRole: 'Billing Pipeline Architecture, Payment Webhooks & Ledger Sync',
    challenge:
      'Preparing PDF invoices by hand, chasing overdue transfers, and matching bank references against client sheets wastes hours every week.',
    solution:
      'Created an automated billing workflow that issues clean PDF invoices, dispatches polite WhatsApp/email reminders, and logs verified payment statuses.',
    keyModules: [
      'Automated itemized tax-invoice PDF creation & numbering',
      'Payment-link dispatch via email and WhatsApp',
      'Webhook-verified payment status & receipt confirmation',
      'Scheduled overdue reminders & monthly CSV ledger export',
    ],
    technologies: ['Node.js', 'Payment Webhooks', 'Resend', 'PostgreSQL', 'Cron Jobs'],
  },
];
