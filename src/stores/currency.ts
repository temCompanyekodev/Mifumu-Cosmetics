'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { config } from '@/lib/site-config';
import type { Currency } from '@/lib/i18n';

type CurrencyState = {
  currency: Currency;
  setCurrency: (c: Currency) => void;
};

export const useCurrency = create<CurrencyState>()(
  persist(
    (set) => ({
      currency: config.currency.default as Currency,
      setCurrency: (currency) => set({ currency }),
    }),
    { name: 'mifumu_currency' }
  )
);