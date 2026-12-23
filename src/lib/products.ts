import rawProducts from '../../content/products.json';
import type { Currency } from '@/lib/i18n';

export type Product = (typeof rawProducts)[number] & {
  original_price_eur?: number;
  original_price_mad?: number;
  original_price_fcfa?: number;
};
export const products: Product[] = rawProducts.filter((product) => product.active);
export const promotionalProducts = products.filter((product) => product.original_price_eur !== undefined);

export function getOriginalPrice(product: Product, currency: Currency) {
  return currency === 'EUR' ? product.original_price_eur
    : currency === 'MAD' ? product.original_price_mad : product.original_price_fcfa;
}

export function productImage(path?: string) {
  if (!path) return '/img/hero1.webp';
  if (path.startsWith('/') || path.startsWith('http')) return path;
  return `/img/storage/${path}`;
}
