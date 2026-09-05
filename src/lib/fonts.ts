import { Inter, Instrument_Serif, JetBrains_Mono } from 'next/font/google';

/**
 * Self-hosted by next/font: no runtime request to Google, no layout shift, and
 * no third-party host in the critical path.
 */
export const sans = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const display = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-instrument',
});

export const mono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains',
});

export const fontVariables = `${sans.variable} ${display.variable} ${mono.variable}`;
