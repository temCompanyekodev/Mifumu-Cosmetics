'use client';

import { useCurrency } from '@/stores/currency';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { config } from '@/lib/site-config';
import type { Currency } from '@/lib/i18n';

export function CurrencySwitcher() {
  const { currency, setCurrency } = useCurrency();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" size="sm" className="text-xs font-black uppercase">{currency}</Button>} />
      <DropdownMenuContent align="end">
        {config.currency.available.map((c) => (
          <DropdownMenuItem
            key={c}
            onClick={() => setCurrency(c as Currency)}
            className={c === currency ? 'font-bold bg-stone-50' : ''}
          >
            {c}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
