import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Toaster } from 'sonner';
import { routing } from '@/i18n/routing';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFloat } from '@/components/layout/WhatsAppFloat';
import { JsonLd } from '@/components/JsonLd';
import { ChristmasAnnouncement } from '@/components/ChristmasAnnouncement';
import {
  buildMetadata,
  buildOrganizationJsonLd,
  buildWebsiteJsonLd,
} from '@/lib/seo';
import type { Locale } from '@/lib/i18n';
import '@/app/globals.css';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata('home', locale as Locale);
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as 'es' | 'fr')) notFound();

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <head>
        <JsonLd
          data={[
            buildOrganizationJsonLd(),
            buildWebsiteJsonLd(locale as Locale),
          ]}
        />
      </head>
      <body className="bg-[#FDFBF7] text-[#0A0A0A] antialiased overflow-x-hidden">
        <NextIntlClientProvider messages={messages}>
          <ChristmasAnnouncement locale={locale} />
          <Header />
          <main className="min-h-[60vh]">{children}</main>
          <Footer />
          <WhatsAppFloat />
          <Toaster position="top-center" richColors />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
