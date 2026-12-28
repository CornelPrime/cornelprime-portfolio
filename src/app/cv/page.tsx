import type { Metadata } from 'next';
import { CV_FILE } from '@/components/site';
import { certifications, period, person, roles, skills } from '@/content/person';

export const metadata: Metadata = {
  title: 'CV',
  description: `Experience, skills and certifications of ${person.name}.`,
  alternates: { canonical: '/cv' },
};

const bare = (url: string): string => url.replace(/^https:\/\/(www\.)?/, '');

export default function Cv() {
  return (
    <article className="wrap page cv">
      <header>
        <div>
          <h1>{person.name}</h1>
          <p className="cv-title">{person.role} and software architect</p>
        </div>
        <p className="cv-contact">
          {person.place}<br />
          <a href={`mailto:${person.email}`}>{person.email}</a><br />
          <a href={person.linkedin}>{bare(person.linkedin)}</a><br />
          <a href={person.github}>{bare(person.github)}</a>
        </p>
      </header>

      <p className="lead">
        Software engineer, system designer and engineering manager with more than seven years building web and mobile
        applications, and more than three leading the teams that build them. Strongest in full-stack development, cloud
        infrastructure and video streaming.
      </p>
      <p className="actions no-print"><a className="btn" href={CV_FILE} download>Download PDF</a></p>

      <section>
        <h2>Experience</h2>
        <div>
          {roles.map((r) => (
            <section className="cv-role" key={r.org}>
              <h3>{r.title}</h3>
              <p>{[r.org, r.place].filter(Boolean).join(', ')}<span className="num">{period(r)}</span></p>
              <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </section>
          ))}
        </div>
      </section>

      <section>
        <h2>Skills</h2>
        <dl className="cv-list">{skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </section>

      <section>
        <h2>Recognition</h2>
        <dl className="cv-list">
          <div><dt>Problem Solver Award</dt><dd>SeamHealth Innovations, 2024</dd></div>
          <div><dt>Promoted twice in six months</dt><dd>For performance and leadership</dd></div>
        </dl>
      </section>

      <section>
        <h2>Education</h2>
        <dl className="cv-list">
          <div><dt>BSc Industrial Physics</dt><dd>University of Benin, 2019. Second Class Upper</dd></div>
        </dl>
      </section>

      <section>
        <h2>Certifications</h2>
        <dl className="cv-list">{certifications.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </section>
    </article>
  );
}
