/**
 * Hand-drawn morning glory parts. Fill and line are printed slightly out of
 * register on purpose. Everything grows from (0, 0) towards +x.
 */

const LEAVES = [
  {
    edge: 'M0 0C-6 -10 -3 -24 12 -27C30 -29 52 -14 74 1C54 13 32 30 13 28C-2 26 -6 11 0 0Z',
    veins:
      'M0 0C24 -1 48 0 70 1M8 -2C14 -10 22 -17 30 -21M8 2C15 11 22 17 31 21M28 -1C35 -6 42 -9 49 -11M28 1C36 6 43 9 50 10',
  },
  {
    edge: 'M0 0C8 -14 24 -23 43 -19C56 -16 66 -9 76 3C62 9 48 15 31 13C17 12 7 8 0 0Z',
    veins:
      'M0 0C24 -3 50 -3 73 2M18 -2C22 -8 28 -13 35 -16M32 -3C37 -8 43 -12 50 -14M22 -1C28 4 34 8 40 11M42 -2C48 2 53 5 58 7',
  },
  {
    // Something took a bite out of this one.
    edge: 'M0 0C-5 -11 0 -21 10 -24C24 -27 33 -21 39 -17C38 -10 46 -6 52 -10C60 -6 67 -2 72 3C52 11 34 26 16 25C2 24 -5 11 0 0Z',
    veins:
      'M0 0C22 -2 46 0 68 3M9 -2C14 -9 20 -15 27 -19M10 2C16 10 22 15 30 18M30 1C37 6 42 8 48 9',
  },
  {
    edge: 'M0 0C5 -9 16 -14 28 -10C34 -7 38 -2 41 3C33 8 22 10 13 7C7 5 3 3 0 0Z',
    veins: 'M0 0C13 -3 27 -2 38 2',
  },
];

export type LeafShape = 0 | 1 | 2 | 3;
export type LeafTone = 0 | 1 | 2;

interface LeafProps {
  shape: LeafShape;
  tone: LeafTone;
  transform?: string;
}

export function Leaf({ shape, tone, transform }: LeafProps) {
  const { edge, veins } = LEAVES[shape];
  return (
    <g transform={transform}>
      <path className={`leaf-${tone}`} transform="translate(2.5 3)" d={edge} />
      <path className="ink" d={edge + veins} />
    </g>
  );
}

export function Bud({ transform }: { transform?: string }) {
  return (
    <g transform={transform}>
      <path
        className="petal"
        transform="translate(2 2)"
        d="M12 -5C24 -13 44 -10 60 2C44 11 24 12 12 6Z"
      />
      <path
        className="ink"
        d="M0 0C5 -5 9 -6 13 -5C25 -13 45 -10 60 2C45 11 25 12 12 6C8 6 4 4 0 0ZM14 -4C28 -6 42 -3 58 2M16 5C27 3 34 0 41 -8"
      />
    </g>
  );
}

/** Rounded so the server and every browser print the same path. */
function point(x: number, y: number) {
  return `${Math.round(x * 10) / 10} ${Math.round(y * 10) / 10}`;
}

export function Bloom({ radius, seed }: { radius: number; seed: number }) {
  let edge = '';
  for (let i = 0; i < 40; i++) {
    const angle = (i / 40) * Math.PI * 2;
    const r =
      radius *
      (1 + 0.034 * Math.cos(5 * angle + seed) + 0.02 * Math.sin(3 * angle + seed * 2));
    edge += (i ? 'L' : 'M') + point(r * Math.cos(angle), r * 0.93 * Math.sin(angle));
  }
  edge += 'Z';

  let rays = '';
  for (let i = 0; i < 5; i++) {
    const angle = (i * 2 * Math.PI - seed) / 5 + 0.05 * Math.sin(i * 9 + seed);
    const from = angle - 0.1;
    const to = angle + 0.12;
    rays +=
      'M' + point(radius * 0.16 * Math.cos(from), radius * 0.16 * Math.sin(from)) +
      'L' + point(radius * 0.93 * Math.cos(angle), radius * 0.87 * Math.sin(angle)) +
      'L' + point(radius * 0.18 * Math.cos(to), radius * 0.18 * Math.sin(to)) + 'Z';
  }

  return (
    <>
      <path className="petal" transform="translate(3 3)" d={edge} />
      <path className="petal-ray" d={rays} />
      <circle className="petal-eye" r={Math.round(radius * 2) / 10} />
      <path className="ink" d={`${edge}M-3 2C-1 -3 2 -4 4 -1M0 3C2 1 3 0 5 1`} />
    </>
  );
}
