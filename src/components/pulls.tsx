import { openSource } from '@/content/open-source';

export function Pulls() {
  return (
    <>
      <ul className="pulls">
        {openSource.picks.map((p) => (
          <li key={p.n}>
            <a href={`${openSource.base}${p.n}`}><code>#{p.n}</code><span>{p.title}</span></a>
            <code className="diff"><span className="add">+{p.add}</span> <span className="del">−{p.del}</span></code>
          </li>
        ))}
      </ul>
      <p className="more"><a href={openSource.all}>All {openSource.merged} merged pull requests on GitHub</a></p>
    </>
  );
}
