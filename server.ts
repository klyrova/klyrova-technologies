import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type NextFunction, type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';
import { z } from 'zod';
import {
  consultationSchema,
  enquirySchema,
  estimatorLeadSchema,
  newsletterSchema,
  projectRequestSchema,
  waitlistSchema,
} from './src/shared/validation.ts';

const PORT = 3000;
const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_PATH = path.join(DATA_DIR, 'klyrova_store.json');

interface StoreData {
  enquiries: Array<Record<string, unknown>>;
  project_requests: Array<Record<string, unknown>>;
  consultations: Array<Record<string, unknown>>;
  waitlist: Array<Record<string, unknown>>;
  newsletter_subscribers: Array<Record<string, unknown>>;
  estimator_leads: Array<Record<string, unknown>>;
}

const DEFAULT_STORE: StoreData = {
  enquiries: [],
  project_requests: [],
  consultations: [],
  waitlist: [],
  newsletter_subscribers: [],
  estimator_leads: [],
};

function ensureStore(): StoreData {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(STORE_PATH)) {
    fs.writeFileSync(STORE_PATH, JSON.stringify(DEFAULT_STORE, null, 2), 'utf8');
    return structuredClone(DEFAULT_STORE);
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    return {
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
      project_requests: Array.isArray(parsed.project_requests) ? parsed.project_requests : [],
      consultations: Array.isArray(parsed.consultations) ? parsed.consultations : [],
      waitlist: Array.isArray(parsed.waitlist) ? parsed.waitlist : [],
      newsletter_subscribers: Array.isArray(parsed.newsletter_subscribers)
        ? parsed.newsletter_subscribers
        : [],
      estimator_leads: Array.isArray(parsed.estimator_leads) ? parsed.estimator_leads : [],
    };
  } catch {
    return structuredClone(DEFAULT_STORE);
  }
}

function appendToStore(table: keyof StoreData, record: Record<string, unknown>): void {
  const store = ensureStore();
  store[table].push(record);
  const tempPath = `${STORE_PATH}.${crypto.randomUUID()}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(store, null, 2), 'utf8');
  fs.renameSync(tempPath, STORE_PATH);
}

// Sliding-window in-memory rate limiter: max 5 requests per 10 minutes per IP (per v1.1 spec)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const ipHits = new Map<string, number[]>();

function rateLimitMiddleware(req: Request, res: Response, next: NextFunction): void {
  const forwarded = req.headers['x-forwarded-for'];
  const clientIp =
    (Array.isArray(forwarded) ? forwarded[0] : forwarded?.split(',')[0])?.trim() ||
    req.ip ||
    'unknown';

  const now = Date.now();
  const timestamps = (ipHits.get(clientIp) || []).filter((ts) => now - ts < RATE_WINDOW_MS);

  if (timestamps.length >= RATE_MAX_REQUESTS) {
    res.status(429).json({
      ok: false,
      error: 'Too many submissions in a short window. Please wait a few minutes and try again.',
    });
    return;
  }

  timestamps.push(now);
  ipHits.set(clientIp, timestamps);
  next();
}

async function sendOptionalEmailNotification(subject: string, summaryLines: string[]): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.NOTIFICATION_EMAIL;
  const fromEmail = process.env.FROM_EMAIL || 'KLYROVA Website <onboarding@resend.dev>';

  if (!apiKey || !toEmail) {
    return;
  }

  try {
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject,
        text: summaryLines.join('\n'),
      }),
    });
  } catch (err) {
    console.error('Notification dispatch failed:', err instanceof Error ? err.message : 'Unknown error');
  }
}

async function sendOptionalWhatsAppNotification(subject: string, summaryLines: string[]): Promise<void> {
  const token = process.env.WHATSAPP_CLOUD_API_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const recipientNumber = process.env.WHATSAPP_RECIPIENT_NUMBER || '919032926925';

  if (!token || !phoneNumberId || !/^[0-9]+$/.test(phoneNumberId) || !/^[0-9]+$/.test(recipientNumber)) {
    return;
  }

  try {
    await fetch(`https://graph.facebook.com/v21.0/${phoneNumberId}/messages`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: recipientNumber,
        type: 'text',
        text: {
          body: `${subject}\n${summaryLines.join('\n')}`.slice(0, 3800),
        },
      }),
    });
  } catch (err) {
    console.error('WhatsApp API dispatch failed:', err instanceof Error ? err.message : 'Unknown error');
  }
}

function handleValidatedSubmission<T extends { website_honeypot?: string }>(
  schema: z.ZodType<T>,
  table: keyof StoreData,
  buildRecord: (data: T) => Record<string, unknown>,
  emailSubject: (data: T) => string,
  successMessage: string
) {
  return async (req: Request, res: Response): Promise<void> => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: parsed.error.issues[0]?.message || 'Please check the highlighted fields.',
        issues: parsed.error.issues.map((issue) => ({
          path: issue.path.join('.'),
          message: issue.message,
        })),
      });
      return;
    }

    const data = parsed.data;
    // Honeypot check: if filled by automated spam, return 200 silently without storing
    if (data.website_honeypot && data.website_honeypot.trim().length > 0) {
      res.status(200).json({ ok: true, message: successMessage });
      return;
    }

    const record = {
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
      ...buildRecord(data),
    };

    appendToStore(table, record);

    const subject = emailSubject(data);
    const summaryLines = Object.entries(record).map(([k, v]) => `${k}: ${JSON.stringify(v)}`);
    await Promise.all([
      sendOptionalEmailNotification(subject, summaryLines),
      sendOptionalWhatsAppNotification(subject, summaryLines),
    ]);

    res.status(201).json({
      ok: true,
      id: record.id,
      message: successMessage,
    });
  };
}

const SERVICE_SLUGS = [
  'website-web-app-development',
  'custom-software-development',
  'ai-powered-solutions',
  'business-process-automation',
  'ui-ux-design',
  'maintenance-technical-support',
];

const WORK_SLUGS = [
  'beauty-salon-website',
  'beauty-parlour-website',
  'wedding-event-website',
  'food-catering-website',
  'travel-tourism-website',
  'education-consultancy-website',
  'school-college-website',
  'restaurant-food-truck-website',
  'salon-management-system',
  'wedding-event-management',
  'education-consultancy-crm',
  'travel-booking-system',
  'whatsapp-business-automation',
  'catering-order-automation',
  'invoice-payment-automation',
];

const STATIC_ROUTES = [
  '/',
  '/services',
  '/work',
  '/about',
  '/contact',
  '/security',
  '/privacy',
  '/terms',
];

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  // Security headers per KLYROVA spec v1.1 (no X-Frame-Options: DENY so AI Studio preview iframe works)
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    next();
  });

  app.use(express.json({ limit: '100kb' }));

  // SEO endpoints: robots.txt, sitemap.xml, manifest.webmanifest
  app.get('/robots.txt', (req, res) => {
    const allowIndexing = process.env.ALLOW_INDEXING === 'true';
    const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
    res.type('text/plain');
    if (allowIndexing) {
      res.send(`User-agent: *\nAllow: /\nSitemap: ${baseUrl.replace(/\/$/, '')}/sitemap.xml\n`);
    } else {
      res.send('User-agent: *\nDisallow: /\n');
    }
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
    const allPaths = [
      ...STATIC_ROUTES,
      ...SERVICE_SLUGS.map((s) => `/services/${s}`),
      ...WORK_SLUGS.map((s) => `/work/${s}`),
    ];
    const now = new Date().toISOString().split('T')[0];

    const urls = allPaths
      .map(
        (route) =>
          `  <url>\n    <loc>${baseUrl}${route}</loc>\n    <lastmod>${now}</lastmod>\n    <changefreq>${route === '/' ? 'weekly' : 'monthly'}</changefreq>\n    <priority>${route === '/' ? '1.0' : '0.8'}</priority>\n  </url>`
      )
      .join('\n');

    res.type('application/xml');
    res.send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`
    );
  });

  app.get('/manifest.webmanifest', (_req, res) => {
    res.type('application/manifest+json');
    res.json({
      name: 'KLYROVA Technologies',
      short_name: 'KLYROVA',
      description: 'A Digital Engineering & Intelligent Solutions Company.',
      start_url: '/',
      display: 'standalone',
      background_color: '#050811',
      theme_color: '#0057FF',
      icons: [
        {
          src: '/favicon.svg',
          sizes: 'any',
          type: 'image/svg+xml',
        },
      ],
    });
  });

  // Health endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'klyrova-web' });
  });

  // Lead & Form API routes (public insert-only, rate-limited, Zod-validated)
  app.post(
    '/api/enquiry',
    rateLimitMiddleware,
    handleValidatedSubmission(
      enquirySchema,
      'enquiries',
      (d) => ({
        name: d.name,
        email: d.email,
        phone: d.phone || null,
        company: d.company || null,
        service_interest: d.service_interest,
        message: d.message,
        source_page: d.source_page,
        status: 'new',
      }),
      (d) => `[KLYROVA Enquiry] ${d.service_interest} — ${d.name}`,
      'Thank you. Your enquiry has been received and our team will respond within 1 business day.'
    )
  );

  app.post(
    '/api/project-request',
    rateLimitMiddleware,
    handleValidatedSubmission(
      projectRequestSchema,
      'project_requests',
      (d) => ({
        name: d.name,
        email: d.email,
        phone: d.phone || null,
        company: d.company || null,
        project_type: d.project_type,
        goals: d.goals,
        features: d.features,
        budget_range: d.budget_range,
        timeline: d.timeline,
        notes: d.notes || null,
        status: 'new',
      }),
      (d) => `[KLYROVA Project Brief] ${d.project_type} — ${d.name}`,
      'Your project brief has been received. We will review your scope and follow up within 1 business day.'
    )
  );

  app.post(
    '/api/consultation',
    rateLimitMiddleware,
    handleValidatedSubmission(
      consultationSchema,
      'consultations',
      (d) => ({
        name: d.name,
        email: d.email,
        phone: d.phone || null,
        preferred_date: d.preferred_date,
        preferred_time: d.preferred_time,
        time_zone: d.time_zone,
        topic: d.topic,
        status: 'requested',
      }),
      (d) => `[KLYROVA Consultation] ${d.preferred_date} (${d.preferred_time}) — ${d.name}`,
      'Consultation request received. We will send a calendar confirmation to your email shortly.'
    )
  );

  app.post(
    '/api/waitlist',
    rateLimitMiddleware,
    handleValidatedSubmission(
      waitlistSchema,
      'waitlist',
      (d) => ({
        name: d.name || null,
        email: d.email,
        product_interest: d.product_interest,
      }),
      (d) => `[KLYROVA Waitlist] ${d.product_interest} — ${d.email}`,
      'You are on the early-access waitlist. We will notify you as soon as this product opens for preview.'
    )
  );

  app.post(
    '/api/newsletter',
    rateLimitMiddleware,
    handleValidatedSubmission(
      newsletterSchema,
      'newsletter_subscribers',
      (d) => ({
        email: d.email,
        consent: true,
        consent_given_at: new Date().toISOString(),
        unsubscribed_at: null,
      }),
      (d) => `[KLYROVA Newsletter] New subscriber: ${d.email}`,
      'Subscribed. Thank you for joining KLYROVA updates.'
    )
  );

  app.post(
    '/api/estimator',
    rateLimitMiddleware,
    handleValidatedSubmission(
      estimatorLeadSchema,
      'estimator_leads',
      (d) => ({
        name: d.name || null,
        email: d.email || null,
        inputs: d.inputs,
        estimated_range: d.estimated_range,
      }),
      (d) => `[KLYROVA Estimator] ${d.estimated_range}${d.email ? ` — ${d.email}` : ''}`,
      'Your indicative estimate summary has been saved.'
    )
  );

  // Unknown /api/* handler
  app.use('/api', (_req, res) => {
    res.status(404).json({ ok: false, error: 'Endpoint not found.' });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const serverDir = path.dirname(fileURLToPath(import.meta.url));
    const distDir = path.resolve(serverDir, 'dist');
    const indexHtmlPath = path.join(distDir, 'index.html');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(indexHtmlPath);
    });
  }

  // Safe error-handling middleware (prevents stack trace leaks on malformed JSON or runtime errors)
  app.use((err: unknown, req: Request, res: Response, _next: NextFunction) => {
    const isJsonSyntaxError =
      err instanceof SyntaxError && 'status' in err && (err as { status?: number }).status === 400;
    if (req.path.startsWith('/api')) {
      res.status(isJsonSyntaxError ? 400 : 500).json({
        ok: false,
        error: isJsonSyntaxError
          ? 'Invalid JSON request payload.'
          : 'An unexpected server error occurred. Please try again.',
      });
      return;
    }
    res.status(500).type('text/plain').send('An unexpected error occurred.');
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`KLYROVA server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
