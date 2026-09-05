import Link from 'next/link';
import { PersonalMark } from '@cornelprime/ui';
import { env } from '@/lib/env';

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[var(--border)] py-12">
      <div className="mx-auto flex w-full max-w-[var(--container-content)] flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col gap-3">
          <PersonalMark size={34} />
          <p className="max-w-xs text-[0.9rem] text-[var(--fg-muted)]">
            I build the systems the product sits on.
          </p>
        </div>

        <div className="flex gap-12 text-[0.9rem]">
          <nav aria-label="Site" className="flex flex-col gap-2">
            <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[var(--fg-muted)]">
              Site
            </span>
            <Link href="/work" className="text-[var(--fg-muted)] hover:text-[var(--fg)]">Work</Link>
            <Link href="/writing" className="text-[var(--fg-muted)] hover:text-[var(--fg)]">Writing</Link>
            <Link href="/about" className="text-[var(--fg-muted)] hover:text-[var(--fg)]">About</Link>
            <Link href="/uses" className="text-[var(--fg-muted)] hover:text-[var(--fg)]">Uses</Link>
          </nav>

          <nav aria-label="Elsewhere" className="flex flex-col gap-2">
            <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[var(--fg-muted)]">
              Elsewhere
            </span>
            <a href={env.NEXT_PUBLIC_COMPANY_URL} className="text-[var(--fg-muted)] hover:text-[var(--fg)]">
              Cornelprime
            </a>
            <Link href="/rss.xml" className="text-[var(--fg-muted)] hover:text-[var(--fg)]">RSS</Link>
          </nav>
        </div>
      </div>

      <div className="mx-auto mt-10 w-full max-w-[var(--container-content)] px-5 text-[0.8125rem] text-[var(--fg-muted)] sm:px-8">
        © {year} Ifoghale Cornelius
      </div>
    </footer>
  );
}
