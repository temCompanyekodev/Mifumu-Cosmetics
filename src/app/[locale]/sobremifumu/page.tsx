import { getLocale, getTranslations } from 'next-intl/server';
import { Leaf, Heart, Sparkles } from 'lucide-react';
import { StoreLocations } from '@/components/StoreLocations';

export default async function AboutPage() {
  const locale = await getLocale(); const fr = locale === 'fr'; const t = await getTranslations('About');
  const values = [
    { icon: Leaf, title: t('v1'), text: t('d1') },
    { icon: Heart, title: t('v2'), text: t('d2') },
    { icon: Sparkles, title: t('v3'), text: t('d3') },
  ];
  return <div className="overflow-hidden bg-white"><section className="px-5 pb-14 pt-16 text-center md:pb-20 md:pt-24"><p className="mb-4 text-xs font-black uppercase tracking-[.4em] text-green-800">{t('kicker')}</p><h1 className="text-4xl font-black uppercase tracking-tight md:text-6xl">Mifumu Cosmetics</h1><p className="mx-auto mt-6 max-w-2xl leading-relaxed text-stone-600">{t('intro')}</p></section><section className="mx-auto max-w-6xl px-5 pb-20"><img src="/img/pv.webp" alt="Mifumu Cosmetics" className="max-h-[620px] w-full rounded-3xl object-cover" /></section><section className="bg-[#FDFBF7] px-5 py-20 md:py-28"><div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">{values.map(({icon:Icon,title,text})=><article key={title} className="rounded-3xl border border-stone-200/70 bg-white p-8 text-center shadow-sm md:p-10"><div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-900 text-white"><Icon size={30}/></div><h2 className="mb-4 text-lg font-black uppercase">{title}</h2><p className="text-sm leading-relaxed text-stone-600">{text}</p></article>)}</div></section><section className="mx-auto max-w-6xl px-5 py-16 text-center"><p className="mx-auto max-w-3xl text-lg leading-relaxed text-stone-600">{fr ? 'Nous associons des ingrédients naturels et un savoir-faire inspiré des traditions africaines pour prendre soin de vos cheveux à chaque étape.' : 'Combinamos ingredientes naturales y saberes inspirados en las tradiciones africanas para acompañar el cuidado de tu cabello en cada etapa.'}</p><StoreLocations locale={locale} title={fr?'Points de vente à Malabo':'Puntos de venta en Malabo'} subtitle={fr?'Retrouvez nos produits et contactez chaque boutique pour plus d’informations.':'Encuentra nuestros productos y contacta con cada tienda para más información.'} whatsappLabel="WhatsApp" mapLabel={fr?'Itinéraire':'Cómo llegar'} /></section></div>;
}
