'use client';

import { useLocale } from 'next-intl';
import { christmasWhatsAppUrl } from '@/lib/christmas-whatsapp';
import { MessageCircle } from 'lucide-react';

export function WhatsAppFloat() {
  const locale = useLocale();
  return (
    <a
      href={christmasWhatsAppUrl(locale, locale === 'fr'
        ? 'Bonjour ! Je viens de la boutique Mifumu Cosmetics et je souhaite en savoir plus sur vos soins.'
        : '¡Hola! Vengo de la tienda Mifumu Cosmetics y me gustaría obtener más información sobre sus tratamientos.'
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-8 right-8 z-40 bg-[#25d366] hover:bg-[#128c7e] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  );
}
