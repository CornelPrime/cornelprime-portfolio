import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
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

const mono = localFont({ src: '../fonts/jetbrains-mono.woff2', weight: '100 800', variable: '--font-mono', display: 'swap' });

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
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#11131c' },
  ],
};

/** Runs before first paint so a saved theme never flashes the other one. */
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
