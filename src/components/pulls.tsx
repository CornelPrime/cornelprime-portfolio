import { openSource } from '@/content/open-source';
import { findWork } from '@/content/work';
import { Field } from './iso';

/** The merged pull requests, as blocks and as a list. The introduction is whatever the page needs to add. */
export function Pulls({ children }: { children?: React.ReactNode }) {
  return (
    <div className="panel oss tint" style={{ '--c': findWork('opencrvs-nigeria')!.colour } as React.CSSProperties}>
      <div className="oss-top">
        <div>
          <h2><span className="big">{openSource.merged}</span> pull requests merged into OpenCRVS</h2>
          {children}
        </div>
        <figure>
          <Field total={openSource.merged} raised={openSource.picks.map((p) => p.add)} />
          <figcaption>One block for each merge. The six below are raised, and taller where I added more code.</figcaption>
        </figure>
      </div>
      <ul className="pulls">
        {openSource.picks.map((p) => (
          <li key={p.n}>
            <a href={`${openSource.base}${p.n}`}>
              <b>{p.title}</b>
              <span className="num"><span>#{p.n}</span><span className="vh">, lines changed: </span><span><span className="add">+{p.add}</span> <span className="del">−{p.del}</span></span></span>
            </a>
          </li>
        ))}
      </ul>
      <p className="more"><a href={openSource.all}>All {openSource.merged} merged pull requests on GitHub</a></p>
    </div>
  );
}
