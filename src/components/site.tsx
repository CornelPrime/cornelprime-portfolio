import Link from 'next/link';
import { person } from '@/content/person';
import { CopyEmail } from './copy-email';
import { Logo } from './logo';
import { ThemeToggle } from './theme-toggle';

export const CV_FILE = '/Ifoghale-Cornelius-CV.pdf';

export function Header() {
  return (
    <header className="head">
      <div className="wrap">
        <Link href="/" className="head-name"><Logo /><span>{person.name}</span></Link>
        <nav aria-label="Main">
          <Link href="/#systems">Systems</Link>
          <Link href="/#code">Code</Link>
          <Link href="/cv">CV</Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="foot wrap" id="contact">
      <h2>Contact</h2>
      <div>
        <p className="foot-mail"><a href={`mailto:${person.email}`}>{person.email}</a><CopyEmail email={person.email} /></p>
        <ul>
          <li><a href={person.whatsapp} rel="noopener">WhatsApp</a></li>
          <li><a href={person.github} rel="me noopener">GitHub</a></li>
          <li><a href={person.linkedin} rel="me noopener">LinkedIn</a></li>
          <li>{person.place}</li>
        </ul>
      </div>
    </footer>
  );
}
