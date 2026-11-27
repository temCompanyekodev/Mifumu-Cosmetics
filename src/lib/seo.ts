// src/lib/seo.ts
// Funciones puras de SEO: Metadata + objetos JSON-LD.
// El componente <JsonLd /> vive en src/components/JsonLd.tsx

import type { Metadata } from 'next';
import { config } from './site-config';
import type { Locale } from './i18n';
import seoData from '../../content/seo.json';

type SeoPage = keyof typeof seoData.pages;

export function buildMetadata(page: SeoPage, locale: Locale): Metadata {
  const data = seoData.pages[page]?.[locale] ?? seoData.default[locale];

  return {
    title: data.title,
    description: data.description,
    metadataBase: new URL(config.brand.domain),
    alternates: {
      canonical: `/${locale}`,
      languages: { es: '/es', fr: '/fr', 'x-default': '/es' },
    },
    openGraph: {
      title: data.title,
      description: data.description,
      url: `/${locale}`,
      siteName: config.brand.name,
      locale: locale === 'fr' ? 'fr_FR' : 'es_ES',
      alternateLocale: locale === 'fr' ? 'es_ES' : 'fr_FR',
      type: 'website',
      images: [`${config.brand.domain}${config.brand.logo}`],
    },
    twitter: {
      card: 'summary_large_image',
      title: data.title,
      description: data.description,
    },
    robots: { index: true, follow: true },
  };
}

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${config.brand.domain}/#organization`,
    name: config.brand.name,
    url: config.brand.domain,
    logo: `${config.brand.domain}${config.brand.logo}`,
    slogan: config.brand.slogan,
    sameAs: [config.contact.instagram],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: `+${config.contact.whatsapp}`,
      contactType: 'customer service',
      availableLanguage: config.locale.available,
    },
  };
}

export function buildWebsiteJsonLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${config.brand.domain}/#website`,
    url: config.brand.domain,
    name: config.brand.name,
    publisher: { '@id': `${config.brand.domain}/#organization` },
    inLanguage: locale === 'fr' ? 'fr-FR' : 'es-ES',
  };
}

export function buildProductJsonLd(
  product: {
    id: number;
    name_es: string;
    name_fr?: string;
    desc_es?: string;
    desc_fr?: string;
    img?: string;
    price_fcfa: number;
  },
  locale: Locale,
  url: string
) {
  const name = locale === 'fr' ? (product.name_fr || product.name_es) : product.name_es;
  const description = locale === 'fr'
    ? (product.desc_fr || product.desc_es)
    : product.desc_es;

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description,
    image: product.img ? `${config.brand.domain}/storage/${product.img}` : undefined,
    brand: { '@type': 'Brand', name: config.brand.name },
    offers: {
      '@type': 'Offer',
      url,
      priceCurrency: 'XAF',
      price: product.price_fcfa,
      availability: 'https://schema.org/InStock',
    },
  };
}
