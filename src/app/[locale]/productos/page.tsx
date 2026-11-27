import { getLocale, getTranslations } from 'next-intl/server';
import { ProductGrid } from '@/components/ProductGrid';
import { StoreLocations } from '@/components/StoreLocations';

export default async function ProductsPage() {
  const t = await getTranslations('Shop');
  const locale = await getLocale(); const fr = locale === 'fr';
  return <section className="min-h-screen bg-white px-4 py-12 md:px-6 md:py-20"><div className="mx-auto max-w-7xl"><header className="mb-12 text-center md:mb-16"><p className="mb-3 text-xs font-bold uppercase tracking-[.4em] text-green-800">Mifumu Cosmetics</p><h1 className="text-3xl font-black uppercase tracking-tight md:text-5xl">{t('title')}</h1><p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-stone-600 md:text-base">{t('intro')}</p></header><ProductGrid categories /><StoreLocations title={t('stores')} subtitle={t('storesDesc')} whatsappLabel="WhatsApp" mapLabel={fr?'Itinéraire':'Cómo llegar'} /></div></section>;
}
