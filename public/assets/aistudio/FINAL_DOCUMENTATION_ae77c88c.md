# KLYROVA Technologies: Final Website Documentation (v1.1)

Tagline: **Technology that moves ideas forward.** | Closing: *Where Innovation Meets Intelligence.*

## 1. What changed from v1.0
| Area | v1.0 | v1.1 (this build) |
|---|---|---|
| Visuals | No imagery specified for pages | Layered SVG backgrounds on Home hero, Home services band, Services hero, About, Contact, Products |
| Colours | Two documents with a mismatch (Electric Blue `#2563EB` vs logo blue `#0057FF`) | Merged: `#0057FF` brand signature, `#2563EB` buttons/links, `#38BDF8` accents, `#050811` / `#0B1220` / `#111B2E` dark surfaces |
| Deployment | Generic steps | Vercel-ready: `vercel.json`, env template, preview-safe robots |
| SEO | Checklist only | Implemented: metadata, canonical, OG/Twitter, JSON-LD, sitemap, robots, manifest |
| robots.txt | Not specified | Blocked by default (private launch), opens with one env switch |
| Contact details | Placeholder | Real phone numbers, email, GitHub, Instagram wired in |
| Estimator | Needs founder rates | Config file, no invented prices |

## 2. Scope delivered
Must-have routes from the spec: `/`, `/about`, `/services`, `/services/[slug]` (6), `/solutions`, `/work`, `/products`, `/process`, `/pricing`, `/team`, `/faq`, `/security`, `/contact`, `/privacy`, `/terms`, 404, error. `/insights`, the AI assistant, progress demo and client dashboard stay in Phase 2/3 as planned.

## 3. Brand and design system
- Colours: see `tailwind.config.ts` and `app/globals.css` (tokens from the Colour System document).
- Type: Space Grotesk (headings), Inter (body) via `next/font`, system fallback.
- Alternating dark and light sections; cards with subtle border and hover glow; one restrained glow per hero.
- Accessibility: skip link, visible focus, labelled forms, `aria-live` results, reduced-motion respected.
- Motion: a single CSS entrance on page heroes; no auto-playing media.

## 4. SEO and indexing
- Unique title/description and canonical on every page; one H1 per page.
- Structured data: Organization and WebSite (all pages), Service and BreadcrumbList (service pages), FAQPage (FAQ).
- `/sitemap.xml` lists all pages and service pages. `/robots.txt` is generated from environment.
- Launch switch: `NEXT_PUBLIC_ALLOW_INDEXING=true` (Production only).

## 5. Data and security
Tables: enquiries, project_requests, consultations, waitlist, newsletter_subscribers, estimator_leads. RLS on all. Server validates every submission, honeypot field, in-memory rate limit (5 per 10 minutes per IP), email notification plus visitor confirmation, newsletter consent timestamp. Headers: HSTS, nosniff, frame deny, referrer policy, permissions policy.

## 6. Honesty rules kept
No fake testimonials, logos, statistics, team members or results. Work, Team, legal pages and origin story are clearly labelled placeholders.

## 7. Launch checklist
1. Founder content supplied (origin story, team, FAQ approval, policies, rates).
2. Legal pages reviewed by a qualified person.
3. Supabase and Resend configured; submit each form end to end.
4. Domain connected; `NEXT_PUBLIC_SITE_URL` set.
5. Lighthouse run on mobile (targets: 90+ all categories; LCP < 2.5 s).
6. Set `NEXT_PUBLIC_ALLOW_INDEXING=true`; verify Search Console; submit sitemap.
7. Founder sign-off.

## 8. Open questions for the founder
Domain name, regions served, currency/pricing model, booking tool, real projects or products at launch, public or private launch date, WhatsApp number confirmation (currently +91 90329 26925).
