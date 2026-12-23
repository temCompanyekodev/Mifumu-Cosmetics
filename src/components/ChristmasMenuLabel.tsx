export function ChristmasMenuLabel({ locale }: { locale: string }) {
  const word = locale === 'fr' ? 'Offres' : 'Ofertas';
  return <span className="inline-flex items-baseline">
    {word.slice(0, -1)}
    <span className="relative">
      {word.slice(-1)}
      <svg aria-hidden="true" viewBox="0 0 30 25" className="pointer-events-none absolute -top-6 -left-1 h-7 w-8 -rotate-12">
        <path d="M4 17C7 9 13 3 20 3c-3 4-1 8 3 12L4 19Z" fill="#c42635" stroke="#8d1724" strokeWidth="1" />
        <path d="M3 17c6-3 13-4 20-3l2 5c-8-1-15 0-21 3Z" fill="#fff8e8" stroke="#dfd4bc" />
        <circle cx="23" cy="4" r="3.5" fill="#fff8e8" stroke="#dfd4bc" />
        <path d="M18 3c5 0 6 1 6 2" fill="none" stroke="#c42635" strokeWidth="3" />
      </svg>
    </span>
  </span>;
}
