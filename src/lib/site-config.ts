// src/lib/site-config.ts
// Fuente tipada de content/config.json.
// Ningún componente debe escribir strings de marca/contacto a mano.

import rawConfig from '../../content/config.json';

type RawConfig = typeof rawConfig;

export type Brand = RawConfig['brand'];
export type Contact = RawConfig['contact'];
export type Locale = RawConfig['locale']['available'][number];
export type Currency = RawConfig['currency']['available'][number];
export type ShippingConfig = RawConfig['shipping'];

// -------------------------------------------------------------
// Config tipada (read-only en runtime)
// -------------------------------------------------------------
export const config = rawConfig;

// -------------------------------------------------------------
// Marca y contacto
// -------------------------------------------------------------
export function getBrandName(): string {
  return config.brand.name;
}

export function getDomain(): string {
  return config.brand.domain;
}

export function getWhatsAppNumber(): string {
  return config.contact.whatsapp;
}

/**
 * Genera una URL de WhatsApp con mensaje pre-codificado.
 * @example getWhatsAppUrl('Hola, quiero info') -> 'https://wa.me/212...?text=Hola%2C%20quiero%20info'
 */
export function getWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${config.contact.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

// -------------------------------------------------------------
// Idioma
// -------------------------------------------------------------
export function getDefaultLocale(): Locale {
  return config.locale.default as Locale;
}

export function getAvailableLocales(): readonly Locale[] {
  return config.locale.available as readonly Locale[];
}

export function isValidLocale(value: string): value is Locale {
  return (config.locale.available as readonly string[]).includes(value);
}

// -------------------------------------------------------------
// Moneda
// -------------------------------------------------------------
export function getDefaultCurrency(): Currency {
  return config.currency.default as Currency;
}

export function getAvailableCurrencies(): readonly Currency[] {
  return config.currency.available as readonly Currency[];
}

export function isValidCurrency(value: string): value is Currency {
  return (config.currency.available as readonly string[]).includes(value);
}

export function getCurrencySymbol(currency: Currency): string {
  return config.currency.symbols[currency as keyof typeof config.currency.symbols];
}

export function getCurrencyLocale(currency: Currency): string {
  return config.currency.locales[currency as keyof typeof config.currency.locales];
}

// -------------------------------------------------------------
// Envío
// -------------------------------------------------------------
export function hasFreeShipping(subtotalXAF: number): boolean {
  return subtotalXAF >= config.shipping.freeThresholdXAF;
}

export function getFreeShippingThresholdXAF(): number {
  return config.shipping.freeThresholdXAF;
}
