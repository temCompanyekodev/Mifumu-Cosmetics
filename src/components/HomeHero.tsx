'use client';

import { A11y, Autoplay, EffectFade, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Link } from '@/i18n/navigation';
import { ChristmasLights } from '@/components/ChristmasDecor';

const slides = [
  { image: '/img/hero1.webp', alt: 'Tratamiento capilar Mifumu en un entorno natural' },
  { image: '/img/hero3.webp', alt: 'Productos naturales para el cuidado del cabello' },
  { image: '/img/hero2.webp', alt: 'Rutina capilar de Mifumu Cosmetics' },
];

export function HomeHero({ brand, title, description, cta, secondaryCta, locale }: { brand: string; title: string; description: string; cta: string; secondaryCta: string; locale: string }) {
  return <section className="home-hero relative isolate flex h-[82svh] min-h-[560px] items-center justify-center overflow-hidden px-6 text-center text-white md:h-[86vh] md:min-h-[680px]">
    <Swiper
      modules={[A11y, Autoplay, EffectFade, Pagination]}
      effect="fade"
      fadeEffect={{ crossFade: true }}
      autoplay={{ delay: 5500, disableOnInteraction: false, pauseOnMouseEnter: true }}
      pagination={{ clickable: true }}
      loop
      speed={1000}
      a11y={{ enabled: true }}
      className="absolute inset-0 z-0 h-full w-full"
    >
      {slides.map((slide) => <SwiperSlide key={slide.image} className="relative h-full w-full"><img src={slide.image} alt={slide.alt} className="absolute inset-0 h-full w-full object-cover object-center"/><div className="pointer-events-none absolute inset-0 z-[1] bg-black/55"/></SwiperSlide>)}
    </Swiper>
    <ChristmasLights />
    <div className="relative z-20 mx-auto max-w-5xl px-2 pb-8 drop-shadow-[0_2px_18px_rgba(0,0,0,0.3)]">
      <a href="#navidad" className="mx-auto mb-5 block w-fit rounded-full border border-[#e7c36d] bg-[#a9202e] px-5 py-2 text-xs font-black uppercase tracking-widest text-[#fff4d6]">✦　{locale === 'fr' ? 'Offre de Noël' : 'Oferta de Navidad'} · −25 %</a>
      <span className="mb-7 inline-block rounded-full border border-white/40 bg-black/15 px-5 py-2 text-[9px] font-black uppercase tracking-[0.45em] backdrop-blur-sm">{brand}</span>
      <h1 className="mx-auto max-w-4xl text-4xl font-black uppercase leading-[.98] tracking-tight sm:text-5xl md:text-6xl">{title}</h1>
      <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/90 md:text-xl">{description}</p>
      <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link href="/productos" className="inline-flex min-w-48 items-center justify-center rounded-full bg-white px-8 py-4 text-xs font-black uppercase tracking-[.18em] text-stone-950 transition hover:bg-green-200">{cta}</Link>
        <Link href="/sobremifumu" className="inline-flex min-w-48 items-center justify-center rounded-full border border-white/75 bg-black/10 px-8 py-4 text-xs font-black uppercase tracking-[.18em] text-white transition hover:bg-white/15">{secondaryCta}</Link>
      </div>
    </div>
  </section>;
}
