import { formatPrice, getPrice, type Currency } from '@/lib/i18n';
import { getOriginalPrice, type Product } from '@/lib/products';

export function ProductPrice({ product, currency, locale }: { product: Product; currency: Currency; locale: string }) {
  const original = getOriginalPrice(product, currency);
  const current = formatPrice(getPrice(product, currency), currency);
  if (original === undefined) return <span>{current}</span>;
  return <span className="inline-flex flex-wrap items-baseline gap-x-3 gap-y-1">
    <span className="inline-flex flex-col"><span className="text-[10px] font-medium text-stone-500">{locale === 'fr' ? 'Avant' : 'Antes'}</span>
      <del className="text-[.85em] font-medium text-stone-500">{formatPrice(original, currency)}</del></span>
    <span className="inline-flex flex-col"><span className="text-[10px] font-medium text-stone-600">{locale === 'fr' ? 'Prix actuel' : 'Precio actual'}</span>
      <span className="text-[#a9202e]">{current}</span></span>
  </span>;
}
