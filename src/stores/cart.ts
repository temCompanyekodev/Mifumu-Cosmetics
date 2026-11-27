'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type CartProduct = {
  id: number;
  name_es: string;
  name_fr?: string;
  price_fcfa: number;
  price_eur: number;
  price_mad: number;
  img?: string;
};

export type CartLine = { product: CartProduct; quantity: number };

type CartState = {
  lines: CartLine[];
  add: (p: CartProduct, qty?: number) => void;
  inc: (id: number) => void;
  dec: (id: number) => void;
  remove: (id: number) => void;
  clear: () => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      add: (p, qty = 1) =>
        set((s) => {
          const found = s.lines.find((l) => l.product.id === p.id);
          return found
            ? { lines: s.lines.map((l) => l.product.id === p.id ? { ...l, quantity: l.quantity + qty } : l) }
            : { lines: [...s.lines, { product: p, quantity: qty }] };
        }),
      inc: (id) =>
        set((s) => ({
          lines: s.lines.map((l) => l.product.id === id ? { ...l, quantity: l.quantity + 1 } : l),
        })),
      dec: (id) =>
        set((s) => ({
          lines: s.lines
            .map((l) => l.product.id === id ? { ...l, quantity: l.quantity - 1 } : l)
            .filter((l) => l.quantity > 0),
        })),
      remove: (id) => set((s) => ({ lines: s.lines.filter((l) => l.product.id !== id) })),
      clear: () => set({ lines: [] }),
    }),
    { name: 'mifumu_cart', version: 3 }
  )
);

export const useCartCount = () =>
  useCart((s) => s.lines.reduce((sum, l) => sum + l.quantity, 0));