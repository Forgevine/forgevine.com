import type { CSSProperties } from 'react';
import { Bud, Leaf, type LeafShape, type LeafTone } from '@/components/botanical';
import { Redacted } from '@/components/Redaction';
import { VineNode } from '@/components/Vine';
import { engagements, type Engagement } from '@/lib/content';

interface Plant {
  stalk: string;
  leaves: { x: number; y: number; shape: LeafShape; flip: 1 | -1; turn: number; size: number }[];
  buds: { x: number; y: number; turn: number }[];
}

/** One plant per engagement, in the order of `engagements`. */
const plants: Plant[] = [
  {
    stalk: 'M150 352C146 300 160 262 149 214C141 176 152 140 146 104',
    leaves: [
      { x: 152, y: 300, shape: 0, flip: 1, turn: -14, size: 1.05 },
      { x: 150, y: 270, shape: 1, flip: -1, turn: 18, size: 0.95 },
      { x: 153, y: 236, shape: 2, flip: 1, turn: -24, size: 0.9 },
      { x: 147, y: 196, shape: 0, flip: -1, turn: 10, size: 0.85 },
      { x: 147, y: 160, shape: 1, flip: 1, turn: -30, size: 0.7 },
      { x: 146, y: 122, shape: 3, flip: -1, turn: -8, size: 0.9 },
    ],
    buds: [{ x: 146, y: 104, turn: -80 }],
  },
  {
    stalk:
      'M150 352C156 306 138 268 150 226C160 190 148 150 156 92M149 262C176 236 190 220 206 178',
    leaves: [
      { x: 151, y: 312, shape: 1, flip: -1, turn: 12, size: 1.05 },
      { x: 147, y: 280, shape: 0, flip: 1, turn: 10, size: 0.9 },
      { x: 150, y: 226, shape: 2, flip: -1, turn: -6, size: 0.9 },
      { x: 186, y: 226, shape: 3, flip: 1, turn: 14, size: 1 },
      { x: 154, y: 176, shape: 0, flip: 1, turn: -26, size: 0.72 },
      { x: 152, y: 142, shape: 1, flip: -1, turn: 8, size: 0.72 },
    ],
    buds: [
      { x: 156, y: 92, turn: -70 },
      { x: 206, y: 178, turn: -62 },
    ],
  },
  {
    stalk: 'M150 352C148 326 155 306 150 284',
    leaves: [
      { x: 151, y: 322, shape: 3, flip: 1, turn: -20, size: 1.2 },
      { x: 152, y: 302, shape: 3, flip: -1, turn: -14, size: 1.1 },
      { x: 150, y: 284, shape: 3, flip: 1, turn: -52, size: 1 },
    ],
    buds: [],
  },
];

const CLOTH =
  'M150 16C176 18 196 34 206 66C222 140 238 250 256 402C246 414 236 398 224 405C210 414 200 398 186 406C172 415 160 400 146 407C132 414 120 399 106 406C92 413 80 398 66 405C58 409 50 408 44 402C58 260 76 140 94 68C104 34 124 18 150 16Z';
const FOLDS =
  'M136 34C120 130 106 270 101 398M152 40C154 150 150 280 148 398M170 36C184 140 200 280 212 398M190 60C204 130 214 190 222 240M112 60C100 120 90 180 84 236M128 180C124 220 122 250 119 290M176 210C182 250 186 280 190 320';

/** A plant under a cloth. The cloth is lifted by the engagement's own progress figure. */
function CoveredPlant({ engagement, plant }: { engagement: Engagement; plant: Plant }) {
  return (
    <svg
      viewBox="0 0 300 424"
      role="img"
      aria-label={`${engagement.label}: a plant under a cloth, ${engagement.progress}% uncovered`}
    >
      <path className="leaf-0" transform="translate(3 3)" d="M106 352L114 408C136 415 166 414 187 407L195 351C166 346 132 347 106 352Z" />
      <path className="stalk" d={plant.stalk} />
      {plant.leaves.map(({ x, y, shape, flip, turn, size }, i) => (
        <Leaf
          key={i}
          shape={shape}
          tone={(i % 3) as LeafTone}
          transform={`translate(${x} ${y}) scale(${flip * size} ${size}) rotate(${turn})`}
        />
      ))}
      {plant.buds.map(({ x, y, turn }) => (
        <Bud key={y} transform={`translate(${x} ${y}) rotate(${turn}) scale(.8)`} />
      ))}
      <path className="ink" d="M104 352C130 346 168 345 197 351L194 364C166 368 132 369 107 365ZM109 366L115 408C136 415 167 414 187 407L192 365M122 384C134 387 145 387 156 386M128 394C136 396 143 396 149 395M20 414C70 411 98 414 114 411M188 410C214 414 250 409 284 413M150 0C149 8 151 12 150 20" />
      <g className="cloth">
        <path className="cloth-fill" d={CLOTH} />
        <path className="ink" d={CLOTH + FOLDS} />
      </g>
    </svg>
  );
}

export function ForgeSection() {
  return (
    <section id="status" className="forge">
      <VineNode className="node-forge" />
      <VineNode className="node-forge-side" />
      <div className="section-intro">
        <h2>What’s in the forge</h2>
        <p>
          An intentionally redacted view of the shop. No client names, no chains, no dates —
          just the shape of what is moving right now.
        </p>
      </div>

      <ul>
        {engagements.map((engagement, i) => (
          <li
            key={engagement.index}
            data-progress
            style={{ '--progress': engagement.progress / 100 } as CSSProperties}
          >
            <CoveredPlant engagement={engagement} plant={plants[i % plants.length]} />
            <div>
              <h3>{engagement.label}</h3>
              <p>{engagement.scope}</p>
              <p className="forge-status">
                {engagement.status}, {engagement.progress}%
              </p>
              <p>
                Engagement {engagement.index}, for{' '}
                <Redacted what="Client name" width={5.4 - i * 0.7} />
              </p>
            </div>
          </li>
        ))}
      </ul>

      <p className="forge-deal">
        Client names, chains, and launch dates stay off this page until they are public.{' '}
        <b>That is the deal.</b>
      </p>
      <VineNode className="node-forge-end" />
    </section>
  );
}
