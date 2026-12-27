import type { Work } from '@/content/work';

/** Box size in each layout. The wide canvas is 1020 units across, the tall one 340. */
const BOX = { wide: { w: 170, h: 68, canvas: 1020 }, tall: { w: 140, h: 64, canvas: 340 } } as const;

type Size = keyof typeof BOX;
type Point = [number, number];

/** A right-angled path through the points, with rounded corners, ending at an arrowhead. */
function line(points: Point[]): string {
  const step = (from: Point, to: Point, by: number): Point => {
    const length = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1;
    return [from[0] + ((to[0] - from[0]) / length) * by, from[1] + ((to[1] - from[1]) / length) * by];
  };
  return points
    .map((p, i) => {
      const before = points[i - 1];
      const after = points[i + 1];
      if (!before) return `M${p}`;
      if (!after) return `L${step(p, before, 7)}`;
      const r = Math.min(8, Math.hypot(p[0] - before[0], p[1] - before[1]) / 2, Math.hypot(p[0] - after[0], p[1] - after[1]) / 2);
      return `L${step(p, before, r)}Q${p} ${step(p, after, r)}`;
    })
    .join('');
}

function Drawing({ diagram, size }: { diagram: Work['diagram']; size: Size }) {
  const { w, h, canvas } = BOX[size];
  const layout = diagram[size];

  const route = (from: string, to: string): Point[] => {
    const [ax, ay] = layout.at[from]!;
    const [bx, by] = layout.at[to]!;
    const bend = layout.bends?.[`${from}>${to}`];
    if (ax === bx || bend !== undefined) {
      const down = by > ay;
      const start: Point = [ax + w / 2, down ? ay + h : ay];
      const end: Point = [bx + w / 2, down ? by : by + h];
      return bend === undefined ? [start, end] : [start, [start[0], bend], [end[0], bend], end];
    }
    const right = bx > ax;
    const start: Point = [right ? ax + w : ax, ay + h / 2];
    const end: Point = [right ? bx : bx + w, by + h / 2];
    const middle = (start[0] + end[0]) / 2;
    return ay === by ? [start, end] : [start, [middle, start[1]], [middle, end[1]], end];
  };

  return (
    <svg className={`diagram diagram-${size}`} viewBox={`-1 -1 ${canvas + 2} ${layout.height + 2}`} aria-hidden="true">
      {layout.zones.map((z) => {
        const x = { start: z.x + 16, middle: z.x + z.w / 2, end: z.x + z.w - 16 }[z.align ?? 'start'];
        return (
          <g key={z.label} className="zone">
            <rect x={z.x} y={z.y} width={z.w} height={z.h} rx="10" />
            <text x={x} y={z.y + 25} textAnchor={z.align ?? 'start'}>{z.label}</text>
          </g>
        );
      })}
      {diagram.edges.map(({ from, to, main }) => {
        const points = route(from, to);
        const [x, y] = points[points.length - 1]!;
        const [px, py] = points[points.length - 2]!;
        const angle = (Math.atan2(y - py, x - px) * 180) / Math.PI;
        return (
          <g key={from + to} className={main ? 'edge edge-main' : 'edge'}>
            <path d={line(points)} />
            <path className="tip" d="M0 0l-9-5v10z" transform={`translate(${x} ${y}) rotate(${angle})`} />
          </g>
        );
      })}
      {layout.labels?.map(([text, x, y, anchor]) => (
        <text key={text} className="edge-label" x={x} y={y} textAnchor={anchor ?? 'middle'}>{text}</text>
      ))}
      {diagram.nodes.map((n) => {
        const [x, y] = layout.at[n.id]!;
        const shift = n.kind === 'store' ? 6 : 0;
        return (
          <g key={n.id} className={`node${n.key ? ' node-key' : ''}`} transform={`translate(${x} ${y})`}>
            {n.kind === 'store' ? (
              <>
                <path d={`M0 8v${h - 16}a${w / 2} 8 0 0 0 ${w} 0V8`} />
                <ellipse cx={w / 2} cy="8" rx={w / 2} ry="8" />
              </>
            ) : (
              <rect width={w} height={h} rx={n.kind === 'person' ? h / 2 : 6} />
            )}
            <text x={w / 2} y={h / 2 - 4 + shift} className="node-label">{n.label}</text>
            <text x={w / 2} y={h / 2 + 15 + shift} className="node-sub">{n.sub}</text>
          </g>
        );
      })}
    </svg>
  );
}

export function Diagram({ diagram }: { diagram: Work['diagram'] }) {
  return (
    <figure className="figure">
      <div role="img" aria-label={diagram.alt}>
        <Drawing diagram={diagram} size="wide" />
        <Drawing diagram={diagram} size="tall" />
      </div>
      {diagram.caption && <figcaption>{diagram.caption}</figcaption>}
    </figure>
  );
}
