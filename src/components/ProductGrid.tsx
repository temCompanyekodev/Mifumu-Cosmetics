'use client';

import { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ShoppingBag } from 'lucide-react';
import { products as allProducts, productImage, type Product } from '@/lib/products';
import { getLocalizedCategory, getLocalizedName, getPrice, formatPrice, type Locale, type Currency } from '@/lib/i18n';
import { ProductPrice } from '@/components/ProductPrice';
import { useCurrency } from '@/stores/currency';
import { useCart } from '@/stores/cart';
import { toast } from 'sonner';

export function ProductGrid({ items = allProducts, limit, categories = false, christmas = false }: { items?: Product[]; limit?: number; categories?: boolean; christmas?: boolean }) {
  const locale = useLocale() as Locale;
  const t = useTranslations('Shop');
  const { currency } = useCurrency();
  const add = useCart((state) => state.add);
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');
  const groups = useMemo(() => ['all', ...new Set(items.map((p) => getLocalizedCategory(p, locale)).filter(Boolean))], [items, locale]);
  const maxPrice = Math.max(...items.map((product) => getPrice(product, currency as Currency)), 0);
  const [priceRatio, setPriceRatio] = useState(1);
  const priceCeiling = maxPrice * priceRatio;
  const copy = locale === 'fr'
    ? { all: 'Toutes les catégories', add: 'Ajouter au panier', added: 'Ajouté au panier', search: 'Rechercher', searchPlaceholder: 'Nom du produit…', category: 'Catégories', price: 'Prix maximum', sort: 'Trier par', featured: 'En vedette', low: 'Prix croissant', high: 'Prix décroissant', name: 'Nom A–Z', count: 'produits', clear: 'Effacer les filtres', filters: 'Filtres' }
    : { all: 'Todas las categorías', add: 'Añadir al carrito', added: 'Añadido al carrito', search: 'Buscar productos', searchPlaceholder: 'Nombre del producto…', category: 'Categorías', price: 'Precio máximo', sort: 'Ordenar por', featured: 'Destacados', low: 'Precio: menor a mayor', high: 'Precio: mayor a menor', name: 'Nombre A–Z', count: 'productos', clear: 'Limpiar filtros', filters: 'Filtros' };

  const filtered = items.filter((product) => {
    const matchesCategory = category === 'all' || getLocalizedCategory(product, locale) === category;
    const matchesQuery = getLocalizedName(product, locale).toLocaleLowerCase().includes(query.toLocaleLowerCase());
    return matchesCategory && matchesQuery && getPrice(product, currency as Currency) <= priceCeiling;
  });
  const shown = [...filtered].sort((a, b) => {
    if (sort === 'low') return getPrice(a, currency as Currency) - getPrice(b, currency as Currency);
    if (sort === 'high') return getPrice(b, currency as Currency) - getPrice(a, currency as Currency);
    if (sort === 'name') return getLocalizedName(a, locale).localeCompare(getLocalizedName(b, locale), locale);
    return a.id - b.id;
  }).slice(0, limit);
  const categoryCount = (group: string) => group === 'all' ? items.length : items.filter((product) => getLocalizedCategory(product, locale) === group).length;
  const resetFilters = () => { setCategory('all'); setQuery(''); setPriceRatio(1); setSort('featured'); };

  return <>
    {categories ? <>
      <details className="mb-5 rounded-2xl border border-stone-200 bg-white lg:hidden">
        <summary className="cursor-pointer list-none px-5 py-4 text-sm font-bold">☷　{copy.filters}</summary>
        <div className="border-t border-stone-100 p-5"><FilterControls {...{groups,category,setCategory,categoryCount,query,setQuery,priceCeiling,setPriceRatio,maxPrice,copy}} /></div>
      </details>
      <div className="grid items-start gap-8 lg:grid-cols-[250px_minmax(0,1fr)] xl:gap-10">
        <aside className="sticky top-24 hidden rounded-2xl border border-stone-200 bg-white p-6 shadow-sm lg:block"><h2 className="mb-6 text-sm font-black uppercase tracking-[.18em]">{copy.filters}</h2><FilterControls {...{groups,category,setCategory,categoryCount,query,setQuery,priceCeiling,setPriceRatio,maxPrice,copy}} /></aside>
        <div className="min-w-0"><div className="mb-5 flex flex-col gap-3 border-b border-stone-200 pb-4 sm:flex-row sm:items-center sm:justify-between"><p className="text-sm text-stone-500"><span className="font-bold text-stone-900">{filtered.length}</span> {copy.count}</p><label className="flex items-center gap-3 text-xs font-semibold text-stone-500">{copy.sort}<select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-xl border border-stone-200 bg-white px-3 py-2.5 text-xs font-bold text-stone-800 outline-none focus:border-green-800"><option value="featured">{copy.featured}</option><option value="low">{copy.low}</option><option value="high">{copy.high}</option><option value="name">{copy.name}</option></select></label></div>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 xl:grid-cols-3">{shown.map((product) => <ProductCard key={product.id} product={product} locale={locale} currency={currency as Currency} christmas={christmas} add={() => { add(product, 1); toast.success(copy.added); }} addLabel={copy.add} />)}</div>
          {!shown.length && <div className="rounded-2xl border border-dashed border-stone-300 bg-stone-50 px-6 py-16 text-center"><p className="font-bold text-stone-800">{t('empty')}</p><button onClick={resetFilters} className="mt-4 text-xs font-bold uppercase tracking-wider text-green-900 underline">{copy.clear}</button></div>}
        </div>
      </div>
    </> : <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">{shown.map((product) => <ProductCard key={product.id} product={product} locale={locale} currency={currency as Currency} christmas={christmas} add={() => { add(product, 1); toast.success(copy.added); }} addLabel={copy.add} />)}</div>}
  </>;
}

function FilterControls({ groups, category, setCategory, categoryCount, query, setQuery, priceCeiling, setPriceRatio, maxPrice, copy }: {
  groups: string[]; category: string; setCategory: (value: string) => void; categoryCount: (value: string) => number;
  query: string; setQuery: (value: string) => void; priceCeiling: number; setPriceRatio: (value: number) => void; maxPrice: number;
  copy: { all: string; search: string; searchPlaceholder: string; category: string; price: string };
}) {
  const { currency } = useCurrency();
  return <div className="space-y-7">
    <div><label htmlFor="catalog-search" className="mb-2 block text-[10px] font-black uppercase tracking-[.16em] text-stone-500">{copy.search}</label><input id="catalog-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={copy.searchPlaceholder} className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-3 text-sm outline-none transition placeholder:text-stone-400 focus:border-green-800 focus:bg-white" /></div>
    <div><h3 className="mb-3 text-[10px] font-black uppercase tracking-[.16em] text-stone-500">{copy.category}</h3><ul className="space-y-1">{groups.map((group) => <li key={group}><button onClick={() => setCategory(group)} className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-xs transition ${category === group ? 'bg-green-50 font-bold text-green-950' : 'text-stone-600 hover:bg-stone-50 hover:text-stone-950'}`}><span>{group === 'all' ? copy.all : group}</span><span className="ml-3 text-[10px] text-stone-400">{categoryCount(group)}</span></button></li>)}</ul></div>
    <div><div className="mb-3 flex items-center justify-between"><h3 className="text-[10px] font-black uppercase tracking-[.16em] text-stone-500">{copy.price}</h3><span className="text-[10px] font-bold text-stone-700">{formatPrice(priceCeiling, currency as Currency)}</span></div><input aria-label={copy.price} type="range" min={0} max={maxPrice || 1} step={Math.max(1, Math.round(maxPrice / 100))} value={priceCeiling} onChange={(e) => setPriceRatio(maxPrice ? Number(e.target.value) / maxPrice : 1)} className="w-full accent-[#1B4332]"/><div className="mt-1 flex justify-between text-[10px] text-stone-400"><span>{formatPrice(0, currency as Currency)}</span><span>{formatPrice(maxPrice, currency as Currency)}</span></div></div>
  </div>;
}

function ProductCard({ product, locale, currency, add, addLabel, christmas = false }: { product: Product; locale: Locale; currency: Currency; add: () => void; addLabel: string; christmas?: boolean }) {
  const festive = christmas && product.original_price_eur !== undefined;
  return <article className={`group flex h-full flex-col overflow-hidden rounded-2xl border shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${festive ? 'border-[#c5a059] bg-[#fff8e8]' : 'border-stone-100 bg-white'}`}>
    <Link href={`/productos/${product.id}`} className="block flex-1"><div className={`relative overflow-hidden bg-[#F4F1EB] ${festive ? 'aspect-[5/4]' : 'aspect-[4/5]'}`}><img src={productImage(product.img)} alt={getLocalizedName(product, locale)} className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105" />
      {festive && <span className="absolute left-2 top-2 rounded-full border border-dashed border-[#f3d47f] bg-[#a9202e] px-3 py-2 text-xs font-black text-white shadow-md sm:left-3 sm:top-3 sm:text-sm">−25 %</span>}</div>
      <div className="p-4 sm:p-5"><p className="mb-2 text-[9px] font-bold uppercase tracking-[0.2em] text-green-800">{getLocalizedCategory(product, locale)}</p><h3 className="min-h-10 text-sm font-bold text-stone-900 sm:text-base">{getLocalizedName(product, locale)}</h3><p className="mt-3 text-sm font-black"><ProductPrice product={product} currency={currency} locale={locale} /></p></div></Link>
    <div className="px-4 pb-4 sm:px-5 sm:pb-5"><button onClick={add} className="flex w-full items-center justify-center gap-2 rounded-xl bg-black px-3 py-3 text-[10px] font-bold uppercase tracking-wider text-white transition hover:bg-green-900"><ShoppingBag className="h-4 w-4" />{addLabel}</button></div>
  </article>;
}
