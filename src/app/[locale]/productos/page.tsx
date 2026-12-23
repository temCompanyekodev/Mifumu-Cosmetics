import { getLocale, getTranslations } from 'next-intl/server';
import { ProductGrid } from '@/components/ProductGrid';
import { StoreLocations } from '@/components/StoreLocations';
import { ChristmasBanner, ChristmasLights } from '@/components/ChristmasDecor';
import { Link } from '@/i18n/navigation';

export default async function ProductsPage() {
  const t = await getTranslations('Shop');
  const locale = await getLocale();
  const fr = locale === 'fr';
  return <section className="min-h-screen bg-white">
    <div className="relative overflow-hidden bg-[#123b2d] px-4 pb-12 pt-16 text-[#fff4d6] md:px-6">
      <ChristmasLights />
      <div className="mx-auto max-w-7xl">
        <ChristmasBanner locale={locale} />
        <header className="text-center">
          <h1 className="text-3xl font-black uppercase tracking-tight md:text-5xl">{t('title')}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed md:text-base">{t('intro')}</p>
          <Link href="/ofertas" className="mt-6 inline-block rounded-full border border-[#c5a059] bg-[#a9202e] px-6 py-3 text-sm font-bold text-white">{fr ? 'Voir les offres de Noël' : 'Ver ofertas navideñas'} →</Link>
        </header>
      </div>
    </div>
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-20">
      <ProductGrid categories christmas />
      <StoreLocations locale={locale} title={t('stores')} subtitle={t('storesDesc')} whatsappLabel="WhatsApp" mapLabel={fr ? 'Itinéraire' : 'Cómo llegar'} />
    </div>
  </section>;
}
