// src/lib/i18n.ts
// Lógica central de idioma, traducciones y precios.

import { config, getCurrencySymbol, getCurrencyLocale } from './site-config';

export type Locale = 'es' | 'fr';
export type Currency = 'XAF' | 'EUR' | 'MAD';

/**
 * Formatea un precio según la moneda y el locale correcto.
 * @example formatPrice(45000, 'XAF') -> "45.000 FCFA"
 */
export function formatPrice(
  value: number,
  currency: Currency = config.currency.default as Currency
): string {
  const locale = getCurrencyLocale(currency);
  const symbol = getCurrencySymbol(currency);
  return `${value.toLocaleString(locale)} ${symbol}`;
}

/**
 * Devuelve el nombre del producto en el idioma actual, con fallback al otro.
 */
export function getLocalizedName(
  product: { name_es?: string; name_fr?: string },
  locale: Locale
): string {
  return locale === 'fr'
    ? product.name_fr || product.name_es || ''
    : product.name_es || product.name_fr || '';
}

export function getLocalizedDesc(
  product: { desc_es?: string; desc_fr?: string; description_es?: string; description_fr?: string },
  locale: Locale
): string {
  if (locale === 'fr') {
    return product.desc_fr || product.description_fr || product.desc_es || product.description_es || '';
  }
  return product.desc_es || product.description_es || product.desc_fr || product.description_fr || '';
}

export function getLocalizedCategory(
  product: { cat_es?: string; cat_fr?: string },
  locale: Locale
): string {
  return locale === 'fr'
    ? product.cat_fr || product.cat_es || ''
    : product.cat_es || product.cat_fr || '';
}

/**
 * Devuelve el precio del producto según la moneda elegida.
 */
export function getPrice(
  product: { price_fcfa?: number; price_eur?: number; price_mad?: number; price?: number },
  currency: Currency
): number {
  if (currency === 'EUR') return product.price_eur ?? product.price ?? 0;
  if (currency === 'MAD') return product.price_mad ?? product.price ?? 0;
  return product.price_fcfa ?? product.price ?? 0;
}