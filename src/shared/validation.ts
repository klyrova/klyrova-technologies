import { z } from 'zod';

const safePhoneRegex = /^[+()0-9\s-]{6,24}$/;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name (at least 2 characters).').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(180),
  phone: z
    .string()
    .trim()
    .optional()
    .refine((val) => !val || safePhoneRegex.test(val), {
      message: 'Please enter a valid phone number.',
    }),
  company: z.string().trim().max(120).optional(),
  service_interest: z.string().trim().min(2, 'Please select a service area.').max(120),
  message: z
    .string()
    .trim()
    .min(10, 'Please share a brief overview of at least 10 characters.')
    .max(2500),
  source_page: z.string().trim().max(120).default('/contact'),
  website_honeypot: z.string().max(100).optional(),
});

export const projectRequestSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(180),
  phone: z
    .string()
    .trim()
    .optional()
    .refine((val) => !val || safePhoneRegex.test(val), {
      message: 'Please enter a valid phone number.',
    }),
  company: z.string().trim().max(120).optional(),
  project_type: z.string().trim().min(2, 'Please choose a project type.').max(120),
  goals: z.string().trim().min(10, 'Please describe your primary goals.').max(2500),
  features: z.array(z.string().trim().max(80)).max(20).default([]),
  budget_range: z.string().trim().min(2, 'Please select a budget range.').max(80),
  timeline: z.string().trim().min(2, 'Please select an expected timeline.').max(80),
  notes: z.string().trim().max(2000).optional(),
  website_honeypot: z.string().max(100).optional(),
});

export const consultationSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(180),
  phone: z
    .string()
    .trim()
    .optional()
    .refine((val) => !val || safePhoneRegex.test(val), {
      message: 'Please enter a valid phone number.',
    }),
  preferred_date: z.string().trim().min(4, 'Please pick a preferred date.').max(40),
  preferred_time: z.string().trim().min(2, 'Please select a preferred time slot.').max(40),
  time_zone: z.string().trim().min(2, 'Please specify your time zone.').max(80),
  topic: z.string().trim().min(3, 'Please describe the topic you want to discuss.').max(500),
  website_honeypot: z.string().max(100).optional(),
});

export const waitlistSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(120).optional(),
  email: z.string().trim().email('Please enter a valid email address.').max(180),
  product_interest: z.string().trim().min(2, 'Please select a product.').max(120),
  website_honeypot: z.string().max(100).optional(),
});

export const newsletterSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.').max(180),
  consent: z.literal(true, {
    message: 'Please confirm consent to receive updates.',
  }),
  website_honeypot: z.string().max(100).optional(),
});

export const estimatorLeadSchema = z.object({
  name: z.string().trim().max(120).optional(),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(180)
    .optional()
    .or(z.literal('')),
  inputs: z.object({
    projectType: z.string().trim().min(1).max(80),
    moduleScale: z.string().trim().min(1).max(80),
    features: z.array(z.string().trim().max(80)).max(20),
    designLevel: z.string().trim().min(1).max(80),
    urgency: z.string().trim().min(1).max(80),
  }),
  estimated_range: z.string().trim().min(2).max(160),
  website_honeypot: z.string().max(100).optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
export type ProjectRequestInput = z.infer<typeof projectRequestSchema>;
export type ConsultationInput = z.infer<typeof consultationSchema>;
export type WaitlistInput = z.infer<typeof waitlistSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
export type EstimatorLeadInput = z.infer<typeof estimatorLeadSchema>;
