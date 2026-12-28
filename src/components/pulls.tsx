import { openSource } from '@/content/open-source';

export function Pulls() {
  return (
    <>
      <ul className="pulls">
        {openSource.picks.map((p) => (
          <li key={p.n}>
            <a href={`${openSource.base}${p.n}`}><span className="num">#{p.n}</span><b>{p.title}</b></a>
            <span className="num"><span className="vh">Lines changed: </span><span className="add">+{p.add}</span> <span className="del">−{p.del}</span></span>
          </li>
        ))}
      </ul>
      <p className="more"><a href={openSource.all}>All {openSource.merged} merged pull requests on GitHub</a></p>
    </>
  );
}
