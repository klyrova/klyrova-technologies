export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  expertise: string[];
  photoUrl?: string;
  linkedinUrl?: string;
  isPlaceholder: boolean;
}

export const teamMembers: TeamMember[] = [
  {
    id: 'founder-lead',
    name: 'Founder & Engineering Lead',
    role: 'Founder / Product & Systems Architecture',
    bio: 'Leads product direction, technical architecture, client discovery, and full-stack delivery at KLYROVA Technologies. Full founder profile and photograph will be published prior to public launch.',
    expertise: [
      'Digital Product Strategy',
      'Full-Stack Web Engineering',
      'Process Automation',
      'AI Workflow Integration',
    ],
    isPlaceholder: true,
  },
  {
    id: 'engineering-collaborators',
    name: 'Engineering & Design Collaborators',
    role: 'UI/UX Design · Frontend · Backend · QA',
    bio: 'Dedicated specialist collaborators brought onto projects based on scope requirements—ensuring lean execution without unnecessary agency overhead. Verified individual profiles will be added here as team members are confirmed for public listing.',
    expertise: [
      'Responsive UI/UX Systems',
      'TypeScript & React',
      'Database & API Security',
      'Accessibility & QA Testing',
    ],
    isPlaceholder: true,
  },
];

export interface TechStackGroup {
  category: string;
  tools: Array<{
    name: string;
    role: string;
  }>;
}

export const techStackGroups: TechStackGroup[] = [
  {
    category: 'Frontend',
    tools: [
      { name: 'React & Next.js', role: 'Component-driven interfaces & SSR/SEO routing' },
      { name: 'TypeScript', role: 'Strict type safety across UI and APIs' },
      { name: 'Tailwind CSS', role: 'Design tokens & mobile-first responsive styling' },
    ],
  },
  {
    category: 'Backend',
    tools: [
      { name: 'Node.js & Express', role: 'REST API routes, rate limiting & middleware' },
      { name: 'Zod', role: 'Shared client/server schema validation' },
      { name: 'Resend', role: 'Transactional email notifications & confirmations' },
    ],
  },
  {
    category: 'Database',
    tools: [
      { name: 'PostgreSQL / Supabase', role: 'Relational data storage with Row Level Security' },
    ],
  },
  {
    category: 'AI',
    tools: [
      { name: 'Gemini API (@google/genai)', role: 'Server-side document intelligence & grounded assistants' },
    ],
  },
  {
    category: 'Automation',
    tools: [
      { name: 'Webhooks & Scheduled Jobs', role: 'Automated lead routing, reporting & API sync' },
    ],
  },
  {
    category: 'Design',
    tools: [
      { name: 'Figma', role: 'Wireframes, component systems & layout prototyping' },
      { name: 'Lucide Icons', role: 'Consistent accessible vector iconography' },
    ],
  },
  {
    category: 'Hosting',
    tools: [
      { name: 'Vercel & Cloud Run', role: 'Automated previews, HTTPS & edge/server deployment' },
      { name: 'GitHub', role: 'Protected main branch, code reviews & CI checks' },
    ],
  },
];
