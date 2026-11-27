import rawProducts from '../../content/products.json';

export type Product = (typeof rawProducts)[number];
export const products = rawProducts.filter((product) => product.active);

export function productImage(path?: string) {
  if (!path) return '/img/hero1.webp';
  if (path.startsWith('/') || path.startsWith('http')) return path;
  return `/img/storage/${path}`;
}
