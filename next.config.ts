import type { NextConfig } from 'next';

const config: NextConfig = {
  reactStrictMode: true,
  // Plain files in out/. Any web server can host them; nothing runs at request time.
  output: 'export',
  // Separate folders, so a build never breaks a running dev server.
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  trailingSlash: false,
};

export default config;
