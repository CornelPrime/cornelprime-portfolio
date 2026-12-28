import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { IsoDefs } from '@/components/iso';
import { Footer, Header } from '@/components/site';
import { person } from '@/content/person';
import { siteUrl } from '@/lib/env';
import './globals.css';

/** Served from this repo, so no page depends on a font service. */
const sans = localFont({
  src: '../fonts/instrument-sans.woff2',
  weight: '400 700',
  variable: '--font',
  display: 'swap',
});

const description =
  'Engineering manager and software architect in Abuja. I lead engineering teams and design the systems they build, across fintech, healthcare and video streaming.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${person.name}, engineering manager and software architect`, template: `%s | ${person.name}` },
  description,
  openGraph: { type: 'website', siteName: person.name, locale: 'en_NG', images: [{ url: '/og.png', width: 1200, height: 630, alt: `${person.name}, software architect and engineering manager` }] },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0b0c11',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <IsoDefs />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
