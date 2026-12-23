import { getLocale } from 'next-intl/server';
import { ProductGrid } from '@/components/ProductGrid';
import { ChristmasBanner, ChristmasLights } from '@/components/ChristmasDecor';
import { promotionalProducts } from '@/lib/products';
import { Link } from '@/i18n/navigation';

export default async function OffersPage() {
  const locale = await getLocale();
  const fr = locale === 'fr';
  return <section className="relative overflow-hidden bg-[#123b2d] px-4 pb-20 pt-16 text-[#fff4d6] md:px-6">
    <ChristmasLights />
    <div className="mx-auto max-w-7xl">
      <ChristmasBanner locale={locale} />
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-black uppercase tracking-tight md:text-5xl">{fr ? 'Offres de Noël' : 'Ofertas de Navidad'}</h1>
        <p className="mt-3 text-[#e8c46e]">{fr ? 'Découvrez uniquement les produits en promotion.' : 'Descubre los productos con descuento.'}</p>
      </header>
      <ProductGrid items={promotionalProducts} christmas />
      <div className="mt-12 text-center">
        <Link href="/productos" className="inline-block rounded-full border border-[#c5a059] px-6 py-3 text-sm font-bold text-[#fff4d6]">{fr ? 'Voir tous les produits' : 'Ver todos los productos'} →</Link>
      </div>
    </div>
  </section>;
}
