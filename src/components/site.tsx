import Link from 'next/link';
import { person } from '@/content/person';
import { CopyEmail } from './copy-email';
import { Logo } from './logo';

export const CV_FILE = '/Ifoghale-Cornelius-CV.pdf';

export function Header() {
  return (
    <header className="head">
      <div className="wrap">
        <a href="/" className="head-name"><Logo /><span>{person.name}</span></a>
        <nav aria-label="Main">
          <Link href="/#work">Work</Link>
          <Link href="/#code" className="wide-only">Open source</Link>
          <Link href="/cv">CV</Link>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="foot" id="contact">
      <div className="wrap">
        <h2>Let’s talk</h2>
        <p className="foot-mail"><a href={`mailto:${person.email}`}>{person.email}</a></p>
        <div className="foot-row">
          <CopyEmail email={person.email} />
          <ul>
            <li><a href={person.whatsapp} rel="noopener">WhatsApp</a></li>
            <li><a href={person.linkedin} rel="me noopener">LinkedIn</a></li>
            <li><a href={person.github} rel="me noopener">GitHub</a></li>
          </ul>
          <p>{person.place}</p>
        </div>
      </div>
    </footer>
  );
}
