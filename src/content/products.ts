export interface ProductConcept {
  id: string;
  name: string;
  status: 'Concept' | 'In development' | 'Beta' | 'Live';
  tagline: string;
  description: string;
  plannedFeatures: string[];
  useCases: string[];
}

export const productsData: ProductConcept[] = [
  {
    id: 'klyrova-opsflow',
    name: 'KLYROVA OpsFlow',
    status: 'In development',
    tagline: 'Lightweight enquiry, quote, and task tracking built for growing service teams.',
    description:
      'A focused operational workspace designed for small businesses that need something clearer than spreadsheets without the bloat of enterprise CRM software.',
    plannedFeatures: [
      'Unified enquiry inbox connected directly to website forms',
      'Structured quotation builder with scope and revision tracking',
      'Simple milestone checklist and client update log',
      'Automated follow-up reminders',
    ],
    useCases: [
      'Agencies, studios, and independent consultants managing active client briefs',
      'Local service businesses moving away from scattered chat and spreadsheet tracking',
    ],
  },
  {
    id: 'klyrova-edubridge',
    name: 'EduBridge Portal',
    status: 'Concept',
    tagline: 'Structured digital admissions and parent communication for schools and institutes.',
    description:
      'A modular institution platform aimed at simplifying student onboarding, notice distribution, and fee/document tracking for small-to-mid-sized schools.',
    plannedFeatures: [
      'Guided online admissions enquiry and document checklist',
      'Role-based views for administrators, teachers, and parents',
      'Structured attendance and circular announcements',
      'Exportable administrative reports',
    ],
    useCases: [
      'Independent schools, coaching centres, and training academies',
      'Institutions replacing manual paper admissions packets',
    ],
  },
  {
    id: 'klyrova-grounddesk',
    name: 'GroundDesk Assistant',
    status: 'Concept',
    tagline: 'Knowledge-grounded customer support widget with strict human handoff.',
    description:
      'An AI support assistant built strictly around verified company documentation—designed to answer routine questions accurately and route everything uncertain to a human.',
    plannedFeatures: [
      'Answers strictly from founder-approved FAQ and service documents',
      'Explicit "I don’t know" threshold with direct WhatsApp or email handoff',
      'Built-in rate limiting and prompt-abuse guardrails',
      'Transparent AI disclosure banner on every interaction',
    ],
    useCases: [
      'Businesses receiving repetitive pricing, timeline, and service questions',
      'Teams wanting Phase-2 intelligent support without risking fabricated promises',
    ],
  },
];
