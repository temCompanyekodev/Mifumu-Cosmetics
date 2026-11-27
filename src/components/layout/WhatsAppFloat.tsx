import { getWhatsAppUrl } from '@/lib/site-config';
import { MessageCircle } from 'lucide-react';

export function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppUrl(
        '¡Hola! Vengo de la tienda web de Mifumu Cosmetics y me gustaría obtener más información sobre sus tratamientos orgánicos.'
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