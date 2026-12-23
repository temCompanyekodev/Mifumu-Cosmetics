import { getLocale, getTranslations } from 'next-intl/server';
import { christmasWhatsAppUrl } from '@/lib/christmas-whatsapp';
import { config } from '@/lib/site-config';
import { MessageCircle } from 'lucide-react';
import { Link } from '@/i18n/navigation';

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export async function Footer() {
  const t = await getTranslations('Footer');
  const locale = await getLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#FDFBF7] py-12 px-6 border-t border-stone-100">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-4">
          <img src={config.brand.logo} alt={config.brand.name} className="h-8 opacity-80" />
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-stone-400">
            © {year} {config.brand.name}
          </span>
        </div>

        <div className="flex gap-6 text-stone-400">
          <a
            href={config.contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="hover:text-pink-500 transition-colors"
          >
            <InstagramIcon className="w-5 h-5" />
          </a>
          <a
            href={christmasWhatsAppUrl(locale)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="hover:text-green-500 transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
          </a>
        </div>

        <nav aria-label="Navegación del pie" className="flex flex-wrap justify-center gap-5 text-[10px] font-bold uppercase tracking-widest text-stone-500">
          <Link href="/">{t('home')}</Link>
          <Link href="/productos">{t('products')}</Link>
          <Link href="/sobremifumu">{t('about')}</Link>
          <Link href="/carrito">{t('cart')}</Link>
        </nav>

        <div className="text-[9px] text-stone-400 uppercase tracking-[0.2em]">
          {t('madeBy')}
        </div>
      </div>
    </footer>
  );
}
