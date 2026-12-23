'use client';

import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '@/stores/cart';
import { useCurrency } from '@/stores/currency';
import { formatPrice, getLocalizedName, getPrice, type Currency, type Locale } from '@/lib/i18n';
import { productImage, promotionalProducts } from '@/lib/products';
import { ProductPrice } from '@/components/ProductPrice';
import { config } from '@/lib/site-config';
import { promotionPriceMessage } from '@/lib/christmas-whatsapp';

export function CartPage() {
 const t=useTranslations('Cart'); const checkout=useTranslations('Checkout'); const locale=useLocale() as Locale; const {currency}=useCurrency(); const {lines: savedLines,inc,dec,remove}=useCart(); const lines=savedLines.map(line=>({...line,product:promotionalProducts.find(p=>p.id===line.product.id) ?? line.product})); const [ready,setReady]=useState(false); const [open,setOpen]=useState(false); const [form,setForm]=useState({name:'',phone:'',country:'',city:'',neighborhood:'',note:''}); useEffect(()=>{const timer=window.setTimeout(()=>setReady(true),0);return()=>window.clearTimeout(timer);},[]);
 const total=lines.reduce((sum,line)=>sum+getPrice(line.product,currency as Currency)*line.quantity,0);
 function submit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const items=lines.map(({product,quantity})=>{
   const price=formatPrice(getPrice(product,currency)*quantity,currency);
   const promotion=promotionPriceMessage(product.id,currency,locale);
   return `\u2022 ${getLocalizedName(product,locale)} \u00d7 ${quantity} \u2014 ${price}${promotion ? '\n' + promotion : ''}`;
  }).join('\n\n');
  const message=`${locale==='fr'?'Nouvelle commande Mifumu':'Nuevo pedido Mifumu'}\n\n${checkout('name').replace(' *','')}: ${form.name}\n${checkout('phone').replace(' *','')}: ${form.phone}\n${checkout('country').replace(' *','')}: ${form.country}\n${checkout('city').replace(' *','')}: ${form.city}\n${checkout('neighborhood').replace(' *','')}: ${form.neighborhood}\n\n${items}\n\n${t('total')}: ${formatPrice(total,currency)}\n${form.note ? `${checkout('note')}: ${form.note}` : ''}`;
  window.open(`https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer');
 }
 if(!ready)return <div className="min-h-[60vh]"/>;
 if(!lines.length)return <section className="grid min-h-[60vh] place-items-center px-5 py-16"><div className="max-w-xl rounded-3xl border border-stone-100 bg-white p-10 text-center shadow-sm md:p-16"><ShoppingBag className="mx-auto mb-5 h-10 w-10 text-stone-400"/><h1 className="text-2xl font-black uppercase">{t('empty')}</h1><p className="mt-3 text-sm text-stone-500">{locale==='fr'?'Découvrez nos soins naturels pour les cheveux.':'Descubre nuestros tratamientos capilares naturales.'}</p><Link href="/productos" className="mt-8 inline-flex rounded-full bg-black px-8 py-4 text-xs font-bold uppercase tracking-widest text-white">{t('shop')}</Link></div></section>;
 return <section className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-12 md:py-16"><div className="space-y-4 md:col-span-8"><h1 className="mb-6 text-3xl font-black uppercase">{t('title')}</h1>{lines.map(({product,quantity})=><article key={product.id} className="flex gap-4 rounded-2xl border border-stone-100 bg-white p-4"><img src={productImage(product.img)} alt="" className="h-28 w-24 rounded-xl bg-stone-50 object-cover"/><div className="flex flex-1 flex-col justify-between sm:flex-row sm:items-center"><div><Link href={`/productos/${product.id}`} className="font-bold hover:text-green-900">{getLocalizedName(product,locale)}</Link><CartPrice productId={product.id} fallback={formatPrice(getPrice(product,currency as Currency),currency as Currency)} currency={currency as Currency} locale={locale} /></div><div className="mt-4 flex items-center gap-3 sm:mt-0"><button aria-label="-" onClick={()=>dec(product.id)} className="rounded-lg border p-2"><Minus size={14}/></button><span className="min-w-5 text-center text-sm font-bold">{quantity}</span><button aria-label="+" onClick={()=>inc(product.id)} className="rounded-lg border p-2"><Plus size={14}/></button><button aria-label={locale==='fr'?'Supprimer':'Eliminar'} onClick={()=>remove(product.id)} className="ml-2 p-2 text-stone-400 hover:text-red-600"><Trash2 size={17}/></button></div></div></article>)}</div><aside className="h-fit rounded-3xl border border-stone-100 bg-white p-6 md:sticky md:top-28 md:col-span-4 md:p-8"><h2 className="text-xs font-black uppercase tracking-[.2em] text-stone-400">{t('summary')}</h2><div className="mt-6 flex justify-between text-sm"><span className="text-stone-500">{t('subtotal')}</span><span className="font-bold">{formatPrice(total,currency as Currency)}</span></div><div className="mt-4 flex justify-between border-t pt-4"><span className="font-black uppercase">{t('total')}</span><span className="text-xl font-black">{formatPrice(total,currency as Currency)}</span></div><button onClick={()=>setOpen(true)} className="mt-6 w-full rounded-2xl bg-[#25D366] py-4 text-xs font-black uppercase tracking-widest text-white hover:bg-[#1ebe5d]">{t('order')}</button><Link href="/productos" className="mt-4 block text-center text-xs font-bold text-stone-500 underline">{t('continue')}</Link></aside>
 {open&&<div className="fixed inset-0 z-[100] grid place-items-center bg-black/60 p-4" onClick={()=>setOpen(false)}><div role="dialog" aria-modal="true" aria-labelledby="checkout-title" onClick={e=>e.stopPropagation()} className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-7 shadow-2xl"><button onClick={()=>setOpen(false)} className="float-right rounded-full bg-stone-100 px-3 py-2">✕</button><h2 id="checkout-title" className="text-xl font-black uppercase">{checkout('title')}</h2><p className="mb-6 mt-2 text-sm text-stone-500">{locale==='fr'?'Vos coordonnées seront envoyées avec votre commande sur WhatsApp.':'Tus datos se enviarán junto con tu pedido por WhatsApp.'}</p><form onSubmit={submit} className="space-y-4">{(['name','phone','country','city','neighborhood'] as const).map(key=><label key={key} className="block text-xs font-bold">{checkout(key)}<input required value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})} className="mt-1.5 w-full rounded-xl border border-stone-200 px-4 py-3 text-sm font-normal outline-none focus:border-green-800"/></label>)}<label className="block text-xs font-bold">{checkout('note')}<textarea value={form.note} onChange={e=>setForm({...form,note:e.target.value})} className="mt-1.5 w-full rounded-xl border border-stone-200 px-4 py-3 text-sm font-normal outline-none focus:border-green-800" rows={2}/></label><button type="submit" className="w-full rounded-xl bg-[#25D366] py-4 text-xs font-black uppercase tracking-widest text-white">{checkout('confirm')}</button></form></div></div>}
 </section>;
}

function CartPrice({ productId, fallback, currency, locale }: { productId: number; fallback: string; currency: Currency; locale: Locale }) {
  const promotion = promotionalProducts.find((product) => product.id === productId);
  if (!promotion) return <p className="mt-2 text-sm text-stone-500">{fallback}</p>;
  return <div className="mt-2">
    <span className="mb-2 inline-block rounded-full border border-[#c5a059] bg-[#a9202e] px-3 py-1 text-xs font-bold text-white">-25 %</span>
    <p className="text-sm font-black"><ProductPrice product={promotion} currency={currency} locale={locale} /></p>
  </div>;
}
