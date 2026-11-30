/**
 * KLYROVA Project Cost & Timeline Estimator Configuration
 *
 * Founder-editable configuration file.
 * Update rates, multipliers, or currency formatting here without changing UI code.
 * Note: Per launch guidelines, all calculated outputs remain indicative planning ranges,
 * never binding quotations.
 */

export interface EstimatorOption {
  id: string;
  label: string;
  description: string;
  minCost: number;
  maxCost: number;
  minWeeks: number;
  maxWeeks: number;
}

export interface EstimatorFeatureOption {
  id: string;
  label: string;
  minCost: number;
  maxCost: number;
  extraWeeks: number;
}

export const estimatorConfig = {
  currencySymbol: '$',
  currencyCode: 'USD',
  ratesConfirmed: false, // Set to true once founder finalizes regional rate cards
  disclaimer:
    'Indicative planning range only — not a binding quote. Final pricing and timeline are confirmed in a written proposal after a Discovery call.',
  projectTypes: [
    {
      id: 'website',
      label: 'Business Website or Web Presence',
      description: 'Responsive company website, landing pages, SEO structure, and lead capture.',
      minCost: 1200,
      maxCost: 2800,
      minWeeks: 2,
      maxWeeks: 4,
    },
    {
      id: 'web-app',
      label: 'Web Application or Customer Portal',
      description: 'Interactive web platform with user accounts, workflows, and database storage.',
      minCost: 3000,
      maxCost: 7500,
      minWeeks: 4,
      maxWeeks: 9,
    },
    {
      id: 'custom-software',
      label: 'Custom Internal Software / Management System',
      description: 'Tailored CRM, school/operations portal, inventory, or reporting dashboards.',
      minCost: 4200,
      maxCost: 11000,
      minWeeks: 6,
      maxWeeks: 12,
    },
    {
      id: 'ai-solution',
      label: 'AI-Powered Application or Assistant',
      description: 'Document intelligence, grounded support assistant, or custom AI workflow.',
      minCost: 3500,
      maxCost: 9000,
      minWeeks: 4,
      maxWeeks: 10,
    },
    {
      id: 'automation',
      label: 'Business Process Automation',
      description: 'Automated data pipelines, scheduled reports, and cross-tool integrations.',
      minCost: 1500,
      maxCost: 4500,
      minWeeks: 2,
      maxWeeks: 6,
    },
  ] satisfies EstimatorOption[],

  moduleScales: [
    {
      id: 'starter',
      label: 'Focused (1–5 pages or core modules)',
      multiplier: 1.0,
      extraWeeks: 0,
    },
    {
      id: 'standard',
      label: 'Standard (6–12 pages or modules)',
      multiplier: 1.35,
      extraWeeks: 2,
    },
    {
      id: 'comprehensive',
      label: 'Comprehensive (13+ modules / multi-role system)',
      multiplier: 1.75,
      extraWeeks: 4,
    },
  ],

  features: [
    { id: 'auth', label: 'User login & role permissions', minCost: 500, maxCost: 1200, extraWeeks: 1 },
    { id: 'payments', label: 'Online payments / invoicing', minCost: 600, maxCost: 1400, extraWeeks: 1 },
    { id: 'ai', label: 'AI workflow or document intelligence', minCost: 900, maxCost: 2200, extraWeeks: 2 },
    { id: 'integrations', label: 'Third-party API / CRM / WhatsApp sync', minCost: 500, maxCost: 1500, extraWeeks: 1 },
    { id: 'admin', label: 'Custom admin & analytics dashboard', minCost: 800, maxCost: 1800, extraWeeks: 2 },
  ] satisfies EstimatorFeatureOption[],

  designLevels: [
    {
      id: 'clean-system',
      label: 'Clean & Functional',
      description: 'Structured component system tailored to your brand colours and typography.',
      multiplier: 1.0,
    },
    {
      id: 'custom-brand',
      label: 'Bespoke Brand Experience',
      description: 'Custom UI/UX architecture, interactive components, and tailored visual assets.',
      multiplier: 1.25,
    },
  ],

  urgencyLevels: [
    {
      id: 'standard',
      label: 'Standard Pace',
      description: 'Balanced schedule with full QA and milestone reviews.',
      multiplier: 1.0,
      weekFactor: 1.0,
    },
    {
      id: 'priority',
      label: 'Priority Delivery',
      description: 'Dedicated parallel sprints to hit an earlier launch window.',
      multiplier: 1.2,
      weekFactor: 0.75,
    },
  ],
};

export interface EstimateCalculation {
  minCost: number;
  maxCost: number;
  minWeeks: number;
  maxWeeks: number;
  tierLabel: string;
  formattedCostRange: string;
  formattedTimeline: string;
}

export function calculateEstimate(params: {
  projectTypeId: string;
  moduleScaleId: string;
  featureIds: string[];
  designLevelId: string;
  urgencyId: string;
}): EstimateCalculation {
  const project =
    estimatorConfig.projectTypes.find((p) => p.id === params.projectTypeId) ??
    estimatorConfig.projectTypes[0];
  const scale =
    estimatorConfig.moduleScales.find((m) => m.id === params.moduleScaleId) ??
    estimatorConfig.moduleScales[0];
  const design =
    estimatorConfig.designLevels.find((d) => d.id === params.designLevelId) ??
    estimatorConfig.designLevels[0];
  const urgency =
    estimatorConfig.urgencyLevels.find((u) => u.id === params.urgencyId) ??
    estimatorConfig.urgencyLevels[0];

  const selectedFeatures = estimatorConfig.features.filter((f) =>
    params.featureIds.includes(f.id)
  );

  const featureMin = selectedFeatures.reduce((sum, f) => sum + f.minCost, 0);
  const featureMax = selectedFeatures.reduce((sum, f) => sum + f.maxCost, 0);
  const featureWeeks = selectedFeatures.reduce((sum, f) => sum + f.extraWeeks, 0);

  const rawMin = (project.minCost * scale.multiplier + featureMin) * design.multiplier * urgency.multiplier;
  const rawMax = (project.maxCost * scale.multiplier + featureMax) * design.multiplier * urgency.multiplier;

  const minCost = Math.round(rawMin / 100) * 100;
  const maxCost = Math.round(rawMax / 100) * 100;

  const minWeeks = Math.max(
    2,
    Math.round((project.minWeeks + scale.extraWeeks + Math.floor(featureWeeks * 0.6)) * urgency.weekFactor)
  );
  const maxWeeks = Math.max(
    minWeeks + 1,
    Math.round((project.maxWeeks + scale.extraWeeks + featureWeeks) * urgency.weekFactor)
  );

  const tierLabel =
    maxCost < 3500
      ? 'Essential Scope'
      : maxCost < 8500
        ? 'Growth System'
        : 'Comprehensive Engineering';

  const fmt = (n: number) => `${estimatorConfig.currencySymbol}${n.toLocaleString('en-US')}`;

  return {
    minCost,
    maxCost,
    minWeeks,
    maxWeeks,
    tierLabel,
    formattedCostRange: `${fmt(minCost)} – ${fmt(maxCost)} ${estimatorConfig.currencyCode}`,
    formattedTimeline: `${minWeeks}–${maxWeeks} weeks (estimate)`,
  };
}
