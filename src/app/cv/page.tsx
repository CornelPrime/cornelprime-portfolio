import type { Metadata } from 'next';
import { CV_FILE } from '@/components/site';
import { certifications, period, person, roles, skills } from '@/content/person';
import { work } from '@/content/work';

export const metadata: Metadata = {
  title: 'CV',
  description: `Experience, skills and certifications of ${person.name}.`,
  alternates: { canonical: '/cv' },
};

const bare = (url: string): string => url.replace(/^https:\/\/(www\.)?/, '');

const BACKGROUND: [string, [string, string][]][] = [
  ['Education', [['BSc Industrial Physics', 'University of Benin, 2019. Second Class Upper']]],
  ['Recognition', [
    ['Problem Solver Award', 'SeamHealth Innovations, 2024'],
    ['Promoted twice in six months', 'For performance and leadership'],
  ]],
  ['Certifications', certifications],
];

export default function Cv() {
  return (
    <article className="notes cv">
      <header className="mast mast-text tint">
        <div className="wrap">
          <h1>{person.name}</h1>
          <p className="kind">Engineering manager, software architect and backend engineer</p>
          <div className="hero-row">
            <p className="lead">
              More than seven years designing, building and leading the delivery of web and mobile applications in fintech,
              healthcare, video streaming and software as a service. A hands-on technical leader: I turn business requirements
              into architecture, set the standards a team works to, and stay close to the backend, the infrastructure and the
              people.
            </p>
            <p className="actions"><a className="btn" href={CV_FILE} download>Download CV</a></p>
          </div>
        </div>
      </header>

      <dl className="wrap facts">
        <div><dt>Based in</dt><dd>{person.place}</dd></div>
        <div><dt>Phone</dt><dd><a href={`tel:${person.phone.replaceAll(' ', '')}`}>{person.phone}</a></dd></div>
        <div><dt>Email</dt><dd><a href={`mailto:${person.email}`}>{person.email}</a></dd></div>
        <div><dt>Online</dt><dd><a href={person.linkedin}>{bare(person.linkedin)}</a><br /><a href={person.github}>{bare(person.github)}</a></dd></div>
      </dl>

      <section className="wrap">
        <h2>Experience</h2>
        <div className="roles">
          {roles.map((r, i) => {
            const seen = work.filter((w) => w.org === r.org);
            return (
              <details key={r.org} open={i === 0}>
                <summary>
                  <h3>{r.title}</h3>
                  <span className="role-org">{r.org}</span>
                  <span className="num">{period(r)}</span>
                </summary>
                <div className="role-body">
                  {r.about && <p className="role-about">{r.about}</p>}
                  {seen.length > 0 && <p className="role-more">{seen.map((w) => <a key={w.slug} href={`/work/${w.slug}`}>See {w.name}</a>)}</p>}
                  <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </details>
            );
          })}
        </div>
      </section>

      <section className="wrap">
        <h2>Skills</h2>
        <dl className="columns">{skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </section>

      <section className="wrap">
        <h2>Background</h2>
        <div className="columns">
          {BACKGROUND.map(([title, items]) => (
            <div key={title}>
              <h3>{title}</h3>
              <dl>{items.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
