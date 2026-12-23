export function ChristmasLights() {
  return <svg aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10 h-14 w-full" viewBox="0 0 1200 56" preserveAspectRatio="xMidYMin slice">
    <defs>
      <g id="christmas-bulb">
        <path d="M0 0v8" stroke="#b99a56" strokeWidth="2" />
        <rect x="-3" y="7" width="6" height="5" rx="1" fill="#b99a56" />
        <ellipse cy="18" rx="5" ry="8" fill="currentColor" />
        <ellipse cx="-1.5" cy="15" rx="1.5" ry="3" fill="white" opacity=".55" />
      </g>
    </defs>
    <path d="M-20 5 Q15 32 50 9 T120 9 T190 9 T260 9 T330 9 T400 9 T470 9 T540 9 T610 9 T680 9 T750 9 T820 9 T890 9 T960 9 T1030 9 T1100 9 T1170 9 T1240 9" fill="none" stroke="#c5a059" strokeWidth="2" />
    {Array.from({length: 17}, (_, i) => <use key={i} href="#christmas-bulb" x={15 + i * 70} y={18} style={{color: ['#ef4444','#f5c45e','#fef3c7','#6ee7a0'][i % 4]}} />)}
  </svg>;
}

export function ChristmasBanner({ locale }: { locale: string }) {
  return <div className="relative mb-12 overflow-hidden rounded-3xl border border-[#c5a059] bg-[#a9202e] px-6 py-9 text-center text-[#fff4d6] shadow-lg md:px-12 md:py-12">
    <span aria-hidden="true" className="absolute -left-5 top-4 text-6xl text-[#e5b657]/35 md:text-8xl">✦</span>
    <span aria-hidden="true" className="absolute -right-3 bottom-1 text-6xl text-[#e5b657]/35 md:text-8xl">❄</span>
    <p className="relative text-xs font-bold uppercase tracking-[.3em] text-[#f2ca73]">Mifumu Cosmetics</p>
    <h2 className="relative mt-3 font-serif text-3xl font-bold md:text-5xl">{locale === 'fr' ? 'Offre de Noël' : 'Oferta de Navidad'}</h2>
    <p className="relative mt-3 text-sm md:text-lg">{locale === 'fr' ? 'Découvrez nos soins capillaires à prix spécial.' : 'Descubre nuestros cuidados capilares a precio especial.'}</p>
    <span className="relative mt-5 inline-block rounded-full border border-[#f2ca73] bg-[#173f30] px-5 py-2 text-sm font-black text-[#ffe2a0]">−25 %</span>
  </div>;
}
