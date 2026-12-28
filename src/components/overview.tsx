import type { Work } from '@/content/work';
import { Piece } from './iso';

/**
 * A simplified diagram: who or what is on each side, and what the product does
 * in the middle, drawn as a chip. The words are text, so it reads well aloud.
 */
export function Overview({ work }: { work: Work }) {
  const { from, parts, to } = work.overview;
  const side = (items: Work['overview']['from'], className: string) => (
    <ul className={className}>
      {items.map(([icon, name, note]) => (
        <li key={name}><Piece icon={icon} small /><span><b>{name}</b>{note}</span></li>
      ))}
    </ul>
  );
  return (
    <figure className="overview">
      <div>
        {side(from, 'side side-in')}
        <div className="core">
          <p>{work.name}</p>
          <ul>{parts.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
        {side(to, 'side side-out')}
      </div>
      <figcaption>A simplified diagram. It shows the main parts, and leaves out how they are built and secured.</figcaption>
    </figure>
  );
}
