import { useEffect } from 'react';
import { siteConfig } from '../../config/siteConfig';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  breadcrumbs?: BreadcrumbItem[];
  structuredData?: Record<string, unknown> | Array<Record<string, unknown>>;
}

function upsertMeta(selector: string, attrName: 'name' | 'property', attrVal: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrVal);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead({ title, description, path, breadcrumbs, structuredData }: SeoHeadProps) {
  useEffect(() => {
    const fullTitle = title.includes('KLYROVA') ? title : `${title} | ${siteConfig.name}`;
    document.title = fullTitle;

    const origin = window.location.origin;
    const canonicalUrl = `${origin}${path.startsWith('/') ? path : `/${path}`}`;

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    const baseGraph: Array<Record<string, unknown>> = [
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: siteConfig.name,
        url: origin,
        description: siteConfig.description,
        email: siteConfig.contact.email,
        contactPoint: siteConfig.contact.phones.map((p) => ({
          '@type': 'ContactPoint',
          telephone: p.display,
          contactType: 'customer support',
        })),
        sameAs: [siteConfig.contact.github, siteConfig.contact.instagram],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: siteConfig.name,
        url: origin,
      },
    ];

    if (breadcrumbs && breadcrumbs.length > 0) {
      baseGraph.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          item: `${origin}${item.path}`,
        })),
      });
    }

    if (structuredData) {
      if (Array.isArray(structuredData)) {
        baseGraph.push(...structuredData);
      } else {
        baseGraph.push(structuredData);
      }
    }

    let script = document.getElementById('klyrova-jsonld') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'klyrova-jsonld';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(baseGraph);
  }, [title, description, path, breadcrumbs, structuredData]);

  return null;
}
