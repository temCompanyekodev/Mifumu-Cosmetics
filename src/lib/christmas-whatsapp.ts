import { getWhatsAppUrl } from '@/lib/site-config';
import { promotionalProducts } from '@/lib/products';
import { getOriginalPrice } from '@/lib/products';
import { formatPrice, getPrice, type Currency } from '@/lib/i18n';

export function christmasNote(locale: string) {
  return locale === 'fr'
    ? '🎄 Offre de Noël · −25 %'
    : '🎄 Oferta de Navidad · −25 %';
}

export function productChristmasNote(id: number, locale: string) {
  return promotionalProducts.some((product) => product.id === id) ? christmasNote(locale) : '';
}

export function promotionPriceMessage(id: number, currency: Currency, locale: string) {
  const product = promotionalProducts.find((item) => item.id === id);
  if (!product) return '';
  const original = getOriginalPrice(product, currency);
  if (original === undefined) return '';
  const fr = locale === 'fr';
  return `🎄 −25 % · ${fr ? 'Offre de Noël' : 'Oferta de Navidad'}\n${fr ? 'Prix précédent' : 'Precio anterior'}: ${formatPrice(original, currency)}\n${fr ? 'Prix actuel' : 'Precio actual'}: ${formatPrice(getPrice(product, currency), currency)}`;
}

export function christmasWhatsAppUrl(locale: string, message?: string) {
  return getWhatsAppUrl([message, christmasNote(locale)].filter(Boolean).join('\n\n'));
}
