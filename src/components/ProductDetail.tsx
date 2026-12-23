'use client';

import { useState } from 'react';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ShoppingBag, Minus, Plus } from 'lucide-react';
import { toast } from 'sonner';
import { useCart } from '@/stores/cart';
import { useCurrency } from '@/stores/currency';
import { getLocalizedCategory, getLocalizedDesc, getLocalizedName, getPrice, formatPrice, type Locale, type Currency } from '@/lib/i18n';
import { productImage, type Product } from '@/lib/products';
import { christmasWhatsAppUrl, productChristmasNote } from '@/lib/christmas-whatsapp';
import { StoreLocations } from '@/components/StoreLocations';
import { ProductPrice } from '@/components/ProductPrice';

export function ProductDetail({ product, locale, labels }: { product: Product; locale: Locale; labels: Record<string,string> }) {
  const { currency } = useCurrency(); const add = useCart((s) => s.add); const [qty, setQty] = useState(1); const lang = useLocale();
  const name = getLocalizedName(product, locale);
  const isPromotion = product.original_price_eur !== undefined;
  const addProduct = () => { add(product, qty); toast.success(lang === 'fr' ? 'Ajouté au panier' : 'Añadido al carrito'); };
  return <div className="bg-white"><div className="mx-auto max-w-7xl px-5 py-10"><p className="mb-8 text-xs text-stone-500"><Link href="/productos" className="hover:text-green-900">{labels.breadcrumb}</Link>　/　{name}</p><div className="grid gap-10 md:grid-cols-2 md:gap-16"><div className="overflow-hidden rounded-3xl bg-[#F4F1EB]"><img src={productImage(product.img)} alt={name} className="aspect-square h-full w-full object-cover" /></div><div className="py-3"><p className="text-xs font-bold uppercase tracking-[.3em] text-green-800">{getLocalizedCategory(product, locale)}</p><h1 className="mt-4 text-3xl font-black uppercase tracking-tight md:text-5xl">{name}</h1><div className="mt-5 flex flex-wrap items-center gap-4">{isPromotion && <span className="rounded-full border border-[#c5a059] bg-[#a9202e] px-4 py-2 text-lg font-black text-white">-25 %</span>}<div className="text-2xl font-black"><ProductPrice product={product} currency={currency as Currency} locale={locale} /></div></div><p className="mt-7 whitespace-pre-line leading-relaxed text-stone-600">{getLocalizedDesc(product, locale)}</p><p className="mt-7 text-xs font-bold uppercase tracking-wider text-green-900">✓　{locale==='fr'?'Livraison sécurisée à Malabo, Bata et en Europe':'Envíos seguros a Malabo, Bata y Europa'}</p><div className="mt-8 flex flex-wrap gap-3"><div className="flex items-center rounded-xl border border-stone-200"><button aria-label="-" className="p-3" onClick={() => setQty(Math.max(1,qty-1))}><Minus size={16}/></button><span className="w-8 text-center text-sm font-bold">{qty}</span><button aria-label="+" className="p-3" onClick={() => setQty(qty+1)}><Plus size={16}/></button></div><button onClick={addProduct} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-black px-6 py-4 text-xs font-black uppercase tracking-widest text-white hover:bg-green-900"><ShoppingBag size={16}/>{labels.add}</button></div><a href={christmasWhatsAppUrl(locale, `${name} — ${formatPrice(getPrice(product, currency as Currency), currency as Currency)} × ${qty}${productChristmasNote(product.id, locale) ? `\n${productChristmasNote(product.id, locale)}` : ""}`)} target="_blank" rel="noopener noreferrer" className="mt-3 block rounded-xl border border-stone-200 px-6 py-4 text-center text-xs font-bold uppercase tracking-widest hover:border-green-800">{labels.buy} por WhatsApp</a></div></div><StoreLocations locale={locale} title={labels.stores} subtitle={labels.storesDesc} whatsappLabel="WhatsApp" mapLabel={locale==='fr'?'Itinéraire':'Cómo llegar'} /></div></div>;
}
