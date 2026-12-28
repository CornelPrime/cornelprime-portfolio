'use client';

import { usePathname } from 'next/navigation';

/** Plain links, so every move between pages gets the same browser transition. */
export function Nav() {
  const path = usePathname();
  return (
    <nav aria-label="Main">
      <a href="/#work" aria-current={path.startsWith('/work/') ? 'true' : undefined}>Work</a>
      <a href="/#code" className="wide-only">Open source</a>
      <a href="/cv" aria-current={path === '/cv' ? 'page' : undefined}>CV</a>
      <a href="#contact">Contact</a>
    </nav>
  );
}
