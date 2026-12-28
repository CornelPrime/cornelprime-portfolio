import { openSource } from '@/content/open-source';

export function Pulls() {
  return (
    <>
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
    </>
  );
}
