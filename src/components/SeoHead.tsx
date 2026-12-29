import { useEffect } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';
import type { FaqItem } from '../data/catalog';

interface SeoProps {
  title: string;
  description: string;
  path: string;
  faqs?: FaqItem[];
  breadcrumbs?: { name: string; path: string }[];
  softwareSchema?: {
    name: string;
    description: string;
    applicationCategory: string;
    url?: string;
  };
  serviceSchema?: {
    name: string;
    description: string;
  };
}

function setMetaTag(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.content = content;
}

export function SeoHead({
  title,
  description,
  path,
  faqs,
  breadcrumbs,
  softwareSchema,
  serviceSchema,
}: SeoProps) {
  useEffect(() => {
    const fullTitle = title.includes('Beaver') ? title : `${title} | Beaver Soluções em Tecnologia`;
    document.title = fullTitle;

    const origin =
      typeof window !== 'undefined' && window.location.origin
        ? window.location.origin
        : SITE_CONFIG.domain;
    const canonicalUrl = `${origin}${path === '/' ? '' : path}`;

    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    const graph: Record<string, unknown>[] = [];

    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          item: `${origin}${item.path === '/' ? '' : item.path}`,
        })),
      });
    }

    if (softwareSchema) {
      graph.push({
        '@type': 'SoftwareApplication',
        name: softwareSchema.name,
        description: softwareSchema.description,
        applicationCategory: softwareSchema.applicationCategory,
        operatingSystem: 'Web, Cloud',
        url: softwareSchema.url || canonicalUrl,
        provider: {
          '@type': 'Organization',
          name: SITE_CONFIG.brandName,
          url: SITE_CONFIG.domain,
        },
      });
    }

    if (serviceSchema) {
      graph.push({
        '@type': 'Service',
        name: serviceSchema.name,
        description: serviceSchema.description,
        provider: {
          '@type': 'Organization',
          name: SITE_CONFIG.brandName,
          url: SITE_CONFIG.domain,
        },
        areaServed: {
          '@type': 'Country',
          name: 'Brasil',
        },
      });
    }

    if (faqs && faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    const scriptId = 'beaver-route-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    if (graph.length > 0) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': graph,
      });
      document.head.appendChild(script);
    }
  }, [title, description, path, faqs, breadcrumbs, softwareSchema, serviceSchema]);

  return null;
}
