import { person } from '@/content/person';
import { CopyEmail } from './copy-email';
import { Logo } from './logo';
import { Nav } from './nav';

export const CV_FILE = '/Ifoghale-Cornelius-CV.pdf';

export function Header() {
  return (
    <header className="head">
      <div className="wrap">
        <a href="/" className="head-name"><Logo /><span>{person.name}</span></a>
        <Nav />
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="foot" id="contact">
      <div className="wrap">
        <h2>Let’s talk</h2>
        <div>
          <p className="foot-mail"><a href={`mailto:${person.email}`}>{person.email}</a></p>
          <CopyEmail email={person.email} />
        </div>
        <p className="foot-end">
          <span>{person.name}, {person.place}</span>
          <span>
            <a href={person.whatsapp} rel="noopener">WhatsApp</a>
            <a href={person.linkedin} rel="me noopener">LinkedIn</a>
            <a href={person.github} rel="me noopener">GitHub</a>
          </span>
        </p>
      </div>
    </footer>
  );
}
