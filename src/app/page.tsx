import type { Metadata } from 'next';
import { Chip, Piece } from '@/components/iso';
import { Pulls } from '@/components/pulls';
import { CV_FILE } from '@/components/site';
import { person } from '@/content/person';
import { findWork, work } from '@/content/work';
import { siteUrl } from '@/lib/env';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: person.name,
  jobTitle: person.role,
  url: siteUrl,
  sameAs: [person.github, person.linkedin],
  address: { '@type': 'PostalAddress', addressLocality: 'Abuja', addressCountry: 'NG' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Benin' },
};

/** What I do, and what I do it with. */
const DO: [string, string, string][] = [
  ['Lead engineering teams', 'I plan and prioritise the work, hire and mentor engineers, manage performance, and set the standards a team works to. I’ve done it as Director of Technology at SeamHealth and now at Xchangebox.', 'Planning, hiring, mentoring, code review'],
  ['Set the architecture', 'I turn business and product requirements into system and API designs, and look for the risks to scale, security and reliability before they reach customers.', 'Microservices, modular monoliths, event-driven systems, API design'],
  ['Build the backend', 'I still write it: services and APIs, sign-in and permissions, and real-time features.', 'Node.js, NestJS, Java, Spring Boot, Python, Django, PostgreSQL, Redis, RabbitMQ'],
  ['Keep it running', 'I design the cloud infrastructure, the release pipelines and the monitoring, and lead the investigation when something in production goes wrong.', 'AWS, DigitalOcean, Docker, Jenkins, Nginx, Linux'],
];

/** Principles worth saying up front, each taken from the project where it mattered most. */
const HOW = [['payrep-core-banking', 0], ['seamhealth-delivery', 2], ['opencrvs-nigeria', 1]] as const;

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="hero">
        <Chip colours={work.map((w) => w.colour)} />
        <div className="wrap">
          <h1>I design backend systems and lead the teams that run them.</h1>
          <div className="hero-row">
            <p className="lead">
              {person.name}, Engineering Manager at Xchangebox in Abuja. Banking, trade finance, healthcare, video and civil
              registration.
            </p>
            <p className="actions">
              <a className="btn" href={CV_FILE} download>Download CV</a>
              <a className="btn btn-line" href={`mailto:${person.email}`}>Email me</a>
            </p>
          </div>
        </div>
      </section>

      <section className="wrap" id="work">
        <h2>Selected work</h2>
        <div className="cards">
          {work.map((w, i) => (
            <article className="card tint" key={w.slug} style={{ '--c': w.colour } as React.CSSProperties}>
              <Piece icon={w.icon} name={w.slug} />
              {/* A plain link: the browser then carries the piece from this page to the next. */}
              <h3><a href={`/work/${w.slug}`}>{w.name}</a></h3>
              <p className="kind">{w.kind}</p>
              {/* The first two are what I work on now, and get the room to say so. */}
              {i < 2 && <p>{w.summary}</p>}
            </article>
          ))}
        </div>
      </section>

      <section className="wrap">
        <div className="title-row">
          <h2>What I do</h2>
          <a href="/cv">Read the full CV</a>
        </div>
        <ul className="do">
          {DO.map(([title, body, tools]) => <li key={title}><h3>{title}</h3><p>{body}</p><p className="tools">{tools}</p></li>)}
        </ul>
      </section>

      <section className="wrap" id="code">
        <Pulls>
          <p>The open source system governments use to register births and deaths. I also configured it for Nigeria.</p>
          <p><a href="/work/opencrvs-nigeria">About the Nigeria project</a></p>
        </Pulls>
      </section>

      <section className="wrap">
        <h2>How I work</h2>
        <ul className="how">
          {HOW.map(([slug, i]) => {
            const w = findWork(slug)!;
            const p = w.principles[i]!;
            return (
              <li key={slug}>
                <h3>{p.title}</h3>
                <div>
                  <p>{p.why}</p>
                  <p><b>The cost:</b> {p.cost}</p>
                  <p><a href={`/work/${slug}`}>See it in {w.name}</a></p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="wrap" id="site">
        <h2>This site is part of the work</h2>
        <dl className="columns columns-4">
          <div><dt>Private</dt><dd>No cookies, no analytics, and nothing loaded from anyone else’s servers. The browser is told to block it.</dd></div>
          <div><dt>Light</dt><dd>Plain files with no server behind them. The build fails if a page ships more than 120 kB of script.</dd></div>
          <div><dt>Drawn in code</dt><dd>Every illustration is code, not an image file, so it stays sharp at any size and downloads with the page.</dd></div>
          <div><dt>For everyone</dt><dd>Works by keyboard, on a phone, and for people who prefer less motion.</dd></div>
        </dl>
      </section>
    </>
  );
}
