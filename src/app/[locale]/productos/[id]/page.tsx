import { notFound } from 'next/navigation';
import { getLocale, getTranslations } from 'next-intl/server';
import { ProductDetail } from '@/components/ProductDetail';
import { products } from '@/lib/products';

export function generateStaticParams() { return products.map((product) => ({ id: String(product.id) })); }

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((item) => item.id === Number(id));
  if (!product) notFound();
  const locale = await getLocale();
  const t = await getTranslations('Shop');
  return <ProductDetail product={product} locale={locale as 'es'|'fr'} labels={{ breadcrumb: t('detail'), category: t('category'), add: t('add'), buy: t('buy'), stores: t('stores'), storesDesc: t('storesDesc') }} />;
}
