import { getLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { ProductGrid } from '@/components/ProductGrid';
import { HomeHero } from '@/components/HomeHero';
import { ChristmasBanner } from '@/components/ChristmasDecor';
import { config } from '@/lib/site-config';
import { getFreeShippingThresholdXAF } from '@/lib/site-config';
import { formatPrice } from '@/lib/i18n';

export default async function HomePage() {
  const t = await getTranslations('HomePage');
  const locale = await getLocale();
  return <div>
    <HomeHero brand={config.brand.name} title={t('title')} description={t('desc')} cta={t('cta')} secondaryCta={t('ctaSecondary')} locale={locale} />
    <section className="bg-white py-20 md:py-28"><div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2 md:gap-20"><div><p className="mb-5 text-xs font-black uppercase tracking-[.35em] text-green-800">{t('benefitsLabel')}</p><h2 className="text-3xl font-black uppercase leading-tight tracking-tight md:text-5xl">{t('benefitsTitle')}</h2><p className="mt-6 leading-relaxed text-stone-600">{t('desc')}</p></div><ul className="space-y-4">{['b1','b2','b3'].map((key) => <li key={key} className="rounded-2xl border border-stone-100 bg-stone-50 p-6 text-xs font-black uppercase tracking-widest">✦　{t(key)}</li>)}</ul></div></section>
    <section id="navidad" className="scroll-mt-20 bg-[#123b2d] px-6 py-16 text-[#fff4d6] md:py-24"><div className="mx-auto max-w-7xl"><ChristmasBanner locale={locale} /><div className="mb-12 text-center"><p className="mb-3 text-xs font-bold uppercase tracking-[.4em] text-[#e8c46e]">Mifumu Cosmetics</p><h2 className="text-3xl font-black uppercase tracking-tight">{locale === 'fr' ? 'Produits en vedette' : 'Productos destacados'}</h2></div><ProductGrid limit={4} christmas/><div className="mt-12 text-center"><Link href="/ofertas" className="inline-flex rounded-full border border-[#c5a059] bg-[#a9202e] px-7 py-3 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#8e1925]">{locale === 'fr' ? 'Voir plus' : 'Ver m\u00e1s'}　→</Link></div><p className="mt-14 text-center text-xs text-[#e8c46e]">{locale === 'fr' ? 'Livraison gratuite dès' : 'Envío gratis desde'} {formatPrice(getFreeShippingThresholdXAF(), 'XAF')}</p></div></section>
  </div>;
}
