import { MapPin, MessageCircle } from 'lucide-react';
import { config } from '@/lib/site-config';
import { christmasWhatsAppUrl } from '@/lib/christmas-whatsapp';

const stores = [
  { name: 'Belymas Cosmetics', address: 'Calle 3 de Agosto (junto a CCEIBANK), Malabo', map: 'Calle+3+de+Agosto+Malabo' },
  { name: 'Tienda Nsut Mina by Alene', address: 'Buena Esperanza 1 (junto a N39), Malabo', map: 'Buena+Esperanza+Malabo+Guinea+Ecuatorial' },
  { name: 'Brilla con Chenoa', address: 'Alcaide (Abudja), Malabo', map: 'Abudja+Malabo' },
];

export function StoreLocations({ title, subtitle, whatsappLabel, mapLabel, locale }: { title: string; subtitle: string; whatsappLabel: string; mapLabel: string; locale: string }) {
  return <section className="mt-20 rounded-3xl bg-[#FDFBF7] p-7 md:p-12"><div className="flex items-center gap-3">
    <MapPin className="text-green-900"/>
    <h2 className="text-xl font-black uppercase">{title}</h2>
    </div>
    <p className="mt-3 text-sm text-stone-600">{subtitle}</p>
    <div className="mt-8 grid gap-4 md:grid-cols-3">{stores.map((store) => 
      <article key={store.name} className="rounded-2xl bg-white p-6">
        <h3 className="font-bold">{store.name}</h3>
        <p className="mt-2 text-sm text-stone-500">{store.address}</p>
        <a href={`tel:${config.contact.whatsapp}`} className="mt-3 block text-sm font-semibold text-stone-700">+{config.contact.whatsapp}</a>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <a href={christmasWhatsAppUrl(locale)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-xl bg-black px-3 py-3 text-[10px] font-bold uppercase text-white">
          <MessageCircle size={14}/>{whatsappLabel}</a><a href={`https://maps.google.com/?q=${store.map}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-xl bg-stone-100 px-3 py-3 text-[10px] font-bold uppercase">
          <MapPin size={14}/>{mapLabel}</a></div></article>)}</div></section>;
}
