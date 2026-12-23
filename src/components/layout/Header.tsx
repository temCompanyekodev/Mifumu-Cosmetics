'use client';

import { Link } from '@/i18n/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { ChristmasMenuLabel } from '@/components/ChristmasMenuLabel';
import { christmasWhatsAppUrl } from '@/lib/christmas-whatsapp';
import { LocaleSwitcher } from './LocaleSwitcher';
import { CurrencySwitcher } from './CurrencySwitcher';
import { CartButton } from './CartButton';
import { Menu, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { config } from '@/lib/site-config';

function InstagramIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function Header() {
  const t = useTranslations('Nav');
  const locale = useLocale();

  const links = [
    { href: '/' as const, label: t('home') },
    { href: '/ofertas' as const, label: <ChristmasMenuLabel locale={locale} /> },
    { href: '/productos' as const, label: t('products') },
    { href: '/sobremifumu' as const, label: t('about') },
  ];
  const mobileLinks = [...links, { href: '/carrito' as const, label: t('cart') }];

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-stone-100">
      <nav className="max-w-7xl mx-auto h-20 px-4 md:px-6 flex items-center justify-between">
        <Link href="/">
          <img src={config.brand.logo} alt={config.brand.name} className="h-12" />
        </Link>

        <div className="hidden lg:flex items-center gap-8 text-xs font-black uppercase tracking-widest text-stone-800">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-green-800 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-1 md:gap-2">
          <LocaleSwitcher />
          <CurrencySwitcher />
          <CartButton />

          <Sheet>
            <SheetTrigger render={<Button variant="ghost" size="icon" className="lg:hidden" aria-label="Abrir menú"><Menu className="w-5 h-5" /></Button>} />
            <SheetContent side="right" className="w-80 p-6">
              <div className="flex flex-col gap-6 mt-12 text-sm font-black uppercase tracking-widest text-stone-800">
                {mobileLinks.map((link) => (
                  <SheetClose key={link.href} render={<Link href={link.href} className="hover:text-green-800 transition-colors" />}>
                    {link.label}
                  </SheetClose>
                ))}
              </div>

              <div className="mt-auto grid grid-cols-2 gap-3 border-t border-stone-100 pt-6">
                <a
                  href={christmasWhatsAppUrl(locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex items-center justify-center gap-2 rounded-xl border border-stone-200 px-3 py-3 text-xs font-bold text-stone-700 transition-colors hover:border-green-700 hover:text-green-800"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={config.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex items-center justify-center gap-2 rounded-xl border border-stone-200 px-3 py-3 text-xs font-bold text-stone-700 transition-colors hover:border-pink-500 hover:text-pink-600"
                >
                  <InstagramIcon />
                  <span>Instagram</span>
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
