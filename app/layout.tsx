import './globals.css';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { Analytics } from '@/components/analytics';

export const metadata: Metadata = {
  title: {
    default: 'Adnin — Mobile Engineer | Full-Stack Developer',
    template: '%s • Adnin',
  },
  description:
    'Mobile engineer + full-stack developer shipping production apps with clean architecture, performance, and reliability.',
  metadataBase: process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined,
  openGraph: {
    title: 'Adnin — Portfolio',
    description:
      'React Native (Expo) + Laravel + TypeScript — production apps, clean architecture, and reliable delivery.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Analytics />
        <div className="min-h-dvh">
          <SiteHeader />
          <main className="mx-auto max-w-4xl px-4 py-10">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
