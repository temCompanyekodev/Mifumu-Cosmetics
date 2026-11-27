'use client';

import { Link } from '@/i18n/navigation';
import { useCartCount } from '@/stores/cart';
import { ShoppingBasket } from 'lucide-react';

export function CartButton() {
  const count = useCartCount();

  return (
    <Link
      href="/carrito"
      aria-label="Carrito"
      className="relative bg-black text-white p-2.5 rounded-xl hover:scale-105 transition-transform"
    >
      <ShoppingBasket className="w-5 h-5" />
      {count > 0 && (
        <span className="absolute -top-2 -right-2 bg-green-700 text-white text-[10px] w-5 h-5 rounded-full border-2 border-white font-bold flex items-center justify-center">
          {count}
        </span>
      )}
    </Link>
  );
}