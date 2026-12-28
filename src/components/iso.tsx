/**
 * Everything three-dimensional on the site. One fixed camera turns ground
 * coordinates (x, y, height) into screen coordinates, so shapes are plain SVG:
 * sharp at any size, light on a phone, and drawn without any script.
 */
const A = 0.7431, B = -0.3742, C = 0.6691, D = 0.4156, UP = 0.829;
/** Lays flat artwork on the ground. */
const GROUND = `matrix(${A} ${B} ${C} ${D} 0 0)`;
const at = (x: number, y: number, z = 0): string => `${(A * x + C * y).toFixed(1)} ${(B * x + D * y - UP * z).toFixed(1)}`;

/** Shading shared by every drawing. Rendered once, in the layout. */
export function IsoDefs() {
  return (
    <svg width="0" height="0" className="defs" aria-hidden="true">
      <defs>
        <linearGradient id="iso-side"><stop offset=".1" stopColor="#000" stopOpacity=".28" /><stop offset=".44" stopColor="#000" stopOpacity=".36" /><stop offset=".52" stopColor="#000" stopOpacity=".62" /><stop offset="1" stopColor="#000" stopOpacity=".7" /></linearGradient>
        <linearGradient id="iso-top" x2="1" y2="1"><stop stopColor="#fff" stopOpacity=".34" /><stop offset=".6" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <radialGradient id="iso-shadow"><stop stopColor="#000" stopOpacity=".7" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
        <radialGradient id="iso-fade" gradientUnits="userSpaceOnUse" r="860"><stop offset=".3" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <mask id="iso-mask" maskUnits="userSpaceOnUse" x="-900" y="-600" width="1800" height="1200"><rect x="-900" y="-600" width="1800" height="1200" fill="url(#iso-fade)" /></mask>
      </defs>
    </svg>
  );
}

/** A square block with rounded corners, standing on the ground. */
function Slab({ half, r, h, className }: { half: number; r: number; h: number; className: string }) {
  const c = half - r;
  // The near edge of the outline runs clockwise from the right-most point to the left-most.
  const near = Array.from({ length: 19 }, (_, i) => 42 + i * 10).map((deg) => {
    const t = (deg * Math.PI) / 180;
    return [(deg < 90 ? c : -c) + r * Math.cos(t), (deg <= 180 ? c : -c) + r * Math.sin(t)] as const;
  });
  const side = `M${near.map(([x, y]) => at(x, y)).join('L')}L${[...near].reverse().map(([x, y]) => at(x, y, h)).join('L')}Z`;
  const top = { x: -half, y: -half, width: half * 2, height: half * 2, rx: r };
  return (
    <g className={className}>
      <path d={side} /><path d={side} fill="url(#iso-side)" />
      <g transform={`translate(0 ${-UP * h}) ${GROUND}`}><rect {...top} /><rect {...top} fill="url(#iso-top)" /><rect {...top} className="edge" /></g>
    </g>
  );
}

type Shape = [number, number][];
const STEM: Shape = [[4, 13], [10, 13], [10, 28], [4, 28]];
const DOT: Shape = [[4, 4], [10, 4], [10, 10], [4, 10]];
const CEE: Shape = [[13, 4], [28, 4], [28, 10], [19, 10], [19, 22], [28, 22], [28, 28], [13, 28]];

/** One part of the logo as a solid: the walls that face us, then its top. */
function Solid({ shape, z, h, className }: { shape: Shape; z: number; h: number; className: string }) {
  const p = shape.map(([x, y]) => [(x - 16) * 7.4, (y - 16) * 7.4] as const);
  const walls = p.flatMap((a, i) => {
    const b = p[(i + 1) % p.length]!;
    const left = b[1] < a[1], front = b[0] < a[0];
    return left || front ? [{ left, d: `M${at(...a, z)}L${at(...b, z)}L${at(...b, z + h)}L${at(...a, z + h)}Z` }] : [];
  });
  return (
    <g className={className}>
      {walls.map((w) => <path key={w.d} d={w.d} className={w.left ? 'wall' : 'wall wall-dark'} />)}
      <path d={`M${p.map(([x, y]) => at(x, y, z + h)).join('L')}Z`} />
    </g>
  );
}

const TRACES = [0, 90, 180, 270].flatMap((turn) =>
  [900, 520, 900, 900, 440, 900, 900, 560, 900].map((end, i) => {
    const y = -120 + i * 30, bend = 190 + Math.abs(i - 4) * 16, to = y * 1.9;
    return { turn, end, to, i, d: `M150 ${y}H${bend}L${(bend + Math.abs(to - y)).toFixed(0)} ${to}H${end}` };
  }),
);

/** The logo as a chip, with current running out along its traces in the colour of each project. */
export function Chip({ colours }: { colours: string[] }) {
  return (
    <svg className="chip" viewBox="-900 -500 1800 1000" aria-hidden="true">
      <g mask="url(#iso-mask)">
        <g transform={GROUND} className="traces">
          {TRACES.map((t, n) => (
            <g key={n} transform={`rotate(${t.turn})`}>
              <path d={t.d} />
              {t.end < 900 && <circle cx={t.end} cy={t.to} r="8" />}
              {t.i % 2 === 0 && <path d={t.d} pathLength="100" className="pulse" style={{ stroke: colours[n % colours.length], animationDelay: `-${(n * 1.37) % 6}s` }} />}
            </g>
          ))}
        </g>
      </g>
      <ellipse cx="34" cy="26" rx="330" ry="180" fill="url(#iso-shadow)" />
      <Slab half={165} r={24} h={48} className="slab-chip" />
      <Solid shape={CEE} z={48} h={40} className="logo-body" />
      <Solid shape={DOT} z={48} h={40} className="logo-dot" />
      <Solid shape={STEM} z={48} h={40} className="logo-body" />
    </svg>
  );
}

/** Line icons on a 24 unit grid. */
const ICONS = {
  person: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20.5c.6-4 3.6-6 7.5-6s6.9 2 7.5 6',
  team: 'M9 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 19.5c.5-3.5 3-5.2 6.5-5.2s6 1.7 6.5 5.2M15.5 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c2 .7 3.2 2.3 3.5 4.7',
  link: 'M9.5 14.5l5-5M11 6.5l1.5-1.5a4.6 4.6 0 0 1 6.5 6.5L17.5 13M13 17.5L11.5 19A4.6 4.6 0 0 1 5 12.5L6.5 11',
  shop: 'M4 10v10h16V10M3 10l2-6h14l2 6zM10 20v-6h4v6',
  coins: 'M12 9c4 0 7-1.3 7-3s-3-3-7-3-7 1.3-7 3 3 3 7 3zM5 6v6c0 1.7 3 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3 3 7 3s7-1.3 7-3v-6',
  bank: 'M3 9l9-5.5L21 9zM5.5 9v8M10 9v8M14 9v8M18.5 9v8M3 20.5h18',
  record: 'M5 3.5h14v17H5zM9 3.5v17M12 8.5h4M12 12h4',
  message: 'M4 5h16v11h-9l-4.5 4V16H4z',
  camera: 'M3 7h12v10H3zM15 11l6-3.5v9L15 13z',
  play: 'M7 4l13 8-13 8z',
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14',
  browser: 'M3 4.5h18v15H3zM3 9h18M6 6.8h.01M8.5 6.8h.01',
  phone: 'M7 2.5h10v19H7zM10.5 18.5h3',
  place: 'M12 21.5c4.5-5 7-8.5 7-12a7 7 0 1 0-14 0c0 3.5 2.5 7 7 12zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  form: 'M5 3h14v18H5zM8.5 8h7M8.5 12h7M8.5 16h4',
  seal: 'M12 14.5a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 13.5L7 21.5l5-2.5 5 2.5-1.5-8M9.8 8.5l1.6 1.6 2.9-3.1',
  book: 'M12 6c-2-1.5-5-2-9-2v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14',
  board: 'M3 4h18v16H3zM9 4v16M15 4v16M5.5 8h1M11.5 8h1M11.5 11.5h1M17.5 8h1',
  heart: 'M12 20.5C5.5 16 3 12.5 3 9a4.7 4.7 0 0 1 9-2 4.7 4.7 0 0 1 9 2c0 3.5-2.5 7-9 11.5z',
} as const;

export type Icon = keyof typeof ICONS;

/** Line artwork standing up from a surface at height z. `turn` rotates it on the ground: 42 makes it read upright on screen. */
function Relief({ d, z, scale, layers, turn = 0 }: { d: string; z: number; scale: number; layers: number; turn?: number }) {
  return (
    <g className="raised">
      {Array.from({ length: layers }, (_, i) => (
        <g key={i} transform={`translate(0 ${-UP * z - i}) ${GROUND} rotate(${turn}) scale(${scale}) translate(-12 -12)`} className={i === layers - 1 ? 'icon icon-top' : 'icon'}>
          <path d={d} />
        </g>
      ))}
    </g>
  );
}

/** A component: an icon raised on a block, in the colour of its project. Small ones get a larger, flatter icon. */
export function Piece({ icon, name, small }: { icon: Icon; name?: string; small?: boolean }) {
  return (
    <svg className="piece" viewBox="-130 -100 260 190" aria-hidden="true" style={name ? { viewTransitionName: `piece-${name}` } : undefined}>
      <ellipse cx="14" cy="16" rx="128" ry="72" fill="url(#iso-shadow)" />
      <Slab half={80} r={16} h={26} className="slab-piece" />
      <Relief d={ICONS[icon]} z={26} scale={small ? 5.6 : 4.3} layers={small ? 9 : 18} />
    </svg>
  );
}

const TICK = 'M4.5 12.5l5 5 10-11';
const place = (x: number, y: number, z = 0): string => `translate(${at(x, y, z)})`;
/** Upright dotted lines from the ground to the corners of a block held above it. */
const guides = (half: number, z: number): string =>
  [[-half, -half], [half, half], [-half, half]].map(([x, y]) => `M${at(x!, y!)}L${at(x!, y!, z)}`).join('');

/** One block is lifted out and replaced while the ones beside it keep working. */
function Swap() {
  return (
    <svg className="scene" viewBox="-190 -146 380 256" aria-hidden="true">
      <ellipse cx="6" cy="14" rx="190" ry="100" fill="url(#iso-shadow)" />
      <path className="wire" d={`M${at(-330, 0)}L${at(330, 0)}`} />
      <g transform={place(140, 0)}><Slab half={50} r={11} h={26} className="slab-piece" /><Relief d={TICK} z={26} scale={2.9} layers={8} turn={42} /></g>
      <g transform={GROUND}><rect className="gap" x="-50" y="-50" width="100" height="100" rx="11" /></g>
      <path className="guide" d={guides(47, 74)} />
      <g className="float"><g transform={place(0, 0, 74)}><Slab half={50} r={11} h={26} className="slab-new" /><Relief d="M12 20V4M5 11l7-7 7 7" z={26} scale={2.9} layers={8} turn={42} /></g></g>
      <g transform={place(-140, 0)}><Slab half={50} r={11} h={26} className="slab-piece" /><Relief d={TICK} z={26} scale={2.9} layers={8} turn={42} /></g>
    </svg>
  );
}

/** A change waits above the code until it has been approved. */
function Review() {
  return (
    <svg className="scene" viewBox="-126 -152 252 226" aria-hidden="true">
      <ellipse cx="10" cy="14" rx="126" ry="66" fill="url(#iso-shadow)" />
      <Slab half={76} r={15} h={18} className="slab-base" />
      <path className="guide" d={guides(72, 78)} />
      <g className="float"><g transform={place(0, 0, 78)}><Slab half={76} r={15} h={18} className="slab-piece" /><Relief d={TICK} z={18} scale={4.6} layers={12} turn={42} /></g></g>
    </svg>
  );
}

/** One shared core, joined to everyone who uses it. */
function Share() {
  const around: [number, number][] = [[128, 0], [0, -128], [0, 128], [-128, 0]];
  const [back, front] = [around.slice(0, 2), around.slice(2)];
  const user = ([x, y]: [number, number]) => <g key={`${x} ${y}`} transform={place(x, y)}><Slab half={27} r={7} h={16} className="slab-base" /></g>;
  return (
    <svg className="scene" viewBox="-142 -104 284 200" aria-hidden="true">
      <ellipse cx="6" cy="12" rx="142" ry="84" fill="url(#iso-shadow)" />
      {around.map(([x, y]) => <path key={`${x} ${y}`} className="wire" d={`M${at(0, 0)}L${at(x, y)}`} />)}
      {back.map(user)}
      <Slab half={54} r={12} h={34} className="slab-piece" /><Relief d={ICONS.code} z={34} scale={3.3} layers={9} turn={42} />
      {front.map(user)}
    </svg>
  );
}

const SCENES = { swap: Swap, review: Review, share: Share };
export type SceneName = keyof typeof SCENES;
export function Scene({ name }: { name: SceneName }) {
  const Drawing = SCENES[name];
  return <Drawing />;
}

/** Where the highlighted blocks stand in the field, as [column, row]. */
const SPOTS = [[6, 0], [3, 1], [1, 0], [5, 2], [7, 2], [2, 3]] as const;

/**
 * One block for every merged pull request. The ones given are raised, and
 * stand taller the more lines they added.
 */
export function Field({ total, raised }: { total: number; raised: readonly number[] }) {
  const columns = 8, pitch = 44, rows = Math.ceil(total / columns);
  const blocks = Array.from({ length: total }, (_, i) => {
    const c = i % columns, r = Math.floor(i / columns);
    const pick = SPOTS.findIndex(([x, y]) => x === c && y === r);
    const x = (c - (columns - 1) / 2) * pitch, y = (r - (rows - 1) / 2) * pitch;
    return { x, y, pick, h: pick < 0 ? 9 : 16 + Math.sqrt(raised[pick]!) * 1.7 };
  }).sort((a, b) => B * a.x + D * a.y - (B * b.x + D * b.y));
  return (
    <svg className="field" viewBox="-190 -166 380 284" aria-hidden="true">
      <ellipse cx="6" cy="16" rx="190" ry="110" fill="url(#iso-shadow)" />
      {blocks.map(({ x, y, pick, h }) => (
        <g key={`${x} ${y}`} transform={place(x, y)}>
          <Slab half={17} r={4.5} h={h} className={pick < 0 ? 'block' : `block block-pick pick-${pick + 1}`} />
        </g>
      ))}
    </svg>
  );
}
