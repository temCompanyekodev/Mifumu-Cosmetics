'use client';

import { useState } from 'react';
import { Link } from '@/i18n/navigation';
import { promotionalProducts, getOriginalPrice } from '@/lib/products';
import { formatPrice, getLocalizedName, getPrice, type Locale } from '@/lib/i18n';
import { useCurrency } from '@/stores/currency';
import styles from './ChristmasAnnouncement.module.css';

export function ChristmasAnnouncement({ locale }: { locale: string }) {
  const [paused, setPaused] = useState(false);
  const { currency } = useCurrency();
  const fr = locale === 'fr';
  const message = fr ? 'Offre de Noël · −25 %' : 'Oferta de Navidad · −25 %';
  return <aside className={styles.bar} aria-label={fr ? 'Annonce de Noël' : 'Anuncio de Navidad'}>
    <div className={styles.viewport}>
      <div className={`${styles.track} ${paused ? styles.paused : ''}`}>
        {[0, 1].map((group) => <div className={styles.group} key={group} aria-hidden={group === 1 ? true : undefined}>
          <span className={styles.item}><span className={styles.star} aria-hidden="true">✦</span> {message}</span>
          {promotionalProducts.map((product) => {
            const original = getOriginalPrice(product, currency);
            return <Link key={product.id} href={`/productos/${product.id}`} tabIndex={group === 1 ? -1 : undefined} className={styles.product}>
              <span className={styles.star} aria-hidden="true">✦</span>
              <span>{getLocalizedName(product, locale as Locale)}</span>
              <span className={styles.discount}>−25 %</span>
              {original !== undefined && <span className={styles.previous}>{fr ? 'Avant' : 'Antes'} <del>{formatPrice(original, currency)}</del></span>}
              <strong className={styles.current}>{fr ? 'Maintenant' : 'Ahora'} {formatPrice(getPrice(product, currency), currency)}</strong>
            </Link>;
          })}
        </div>)}
      </div>
    </div>
    <Link href="/ofertas" className={styles.details}>{fr ? 'Voir les détails' : 'Ver detalles'} →</Link>
    <button type="button" className={styles.control} onClick={() => setPaused(!paused)} aria-label={paused ? (fr ? 'Reprendre le défilement' : 'Reanudar anuncio') : (fr ? 'Mettre le défilement en pause' : 'Pausar anuncio')} aria-pressed={paused}>
      <span aria-hidden="true">{paused ? '▶' : 'Ⅱ'}</span>
    </button>
  </aside>;
}
