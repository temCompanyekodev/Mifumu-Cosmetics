'use client';

import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { LocaleSwitcher } from './LocaleSwitcher';
import { CurrencySwitcher } from './CurrencySwitcher';
import { CartButton } from './CartButton';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { config } from '@/lib/site-config';

export function Header() {
  const t = useTranslations('Nav');

  const links = [
    { href: '/' as const, label: t('home') },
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

              <div className="mt-12 pt-6 border-t border-stone-100 space-y-2 text-xs text-stone-600">
                <a
                  href={`https://wa.me/${config.contact.whatsapp}`}
                  target="_blank"
                  className="block hover:text-green-900"
                >
                  WhatsApp: +{config.contact.whatsapp}
                </a>
                <a
                  href={config.contact.instagram}
                  target="_blank"
                  className="block hover:text-green-900"
                >
                  Instagram
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
