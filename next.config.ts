import type { NextConfig } from 'next';

if (process.env.NODE_ENV === 'production' && /^$|\/\/localhost\b/.test(process.env.NEXT_PUBLIC_SITE_URL ?? '')) {
  console.warn('NEXT_PUBLIC_SITE_URL is unset or localhost: canonical links, the sitemap and link previews will not work once deployed.');
}

const config: NextConfig = {
  reactStrictMode: true,
  // Plain files in out/. Any web server can host them; nothing runs at request time.
  output: 'export',
  // Separate folders, so a build never breaks a running dev server.
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  trailingSlash: false,
};

export default config;
