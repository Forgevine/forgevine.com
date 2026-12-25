'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Bloom, Bud, Leaf, type LeafShape, type LeafTone } from '@/components/botanical';

/** Length of one pen stroke of stem, in pixels. */
const STROKE = 34;

interface Stem {
  at: number;
  d: string;
  width: number;
  day: boolean;
}

interface Growth {
  at: number;
  kind: 'leaf' | 'bud' | 'bloom' | 'last';
  transform: string;
  shape: LeafShape;
  tone: LeafTone;
  seed: number;
  day: boolean;
}

interface Plan {
  width: number;
  height: number;
  total: number;
  /** Where each stroke ends. */
  ends: { x: number; y: number }[];
  stems: Stem[];
  growths: Growth[];
}

/** Small seeded generator: the vine is irregular, but the same on every visit. */
function pen(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

const n1 = (value: number) => value.toFixed(1);

/** Draws one line through every visible [data-vine-node] in the page, in page pixels. */
function draw(page: HTMLElement): Plan | null {
  const origin = page.getBoundingClientRect();
  const topOf = (el: Element) => el.getBoundingClientRect().top - origin.top;
  const nodes = [...page.querySelectorAll<HTMLElement>('[data-vine-node]')]
    .filter((node) => node.offsetWidth > 0)
    .map((node) => ({ x: node.getBoundingClientRect().left - origin.left, y: topOf(node) }));
  const daylight = page.querySelector('[data-vine-day]');
  if (nodes.length < 2 || !daylight) return null;

  const width = page.offsetWidth;
  const narrow = width <= 800;
  const dayFrom = topOf(daylight);
  const random = pen(7);

  let { x: px, y: py } = nodes[0];
  let d = `M${px} ${py}`;
  let side = 1;
  for (let i = 1; i < nodes.length; i++) {
    const a = nodes[i - 1];
    const b = nodes[i];
    const bends = Math.max(1, Math.round((b.y - a.y) / 210));
    for (let j = 1; j <= bends; j++) {
      const last = j === bends;
      const t = j / bends;
      const sway = side * (narrow ? 4 + 5 * random() : 14 + 38 * random());
      const x = last ? b.x : a.x + (b.x - a.x) * Math.min(1, t * 1.5) + sway;
      const y = last ? b.y : a.y + (b.y - a.y) * (t + ((random() - 0.5) * 0.25) / bends);
      const handle = (y - py) * (0.4 + 0.2 * random());
      side = -side;
      d += `C${px} ${py + handle} ${x} ${y - handle} ${x} ${y}`;
      px = x;
      py = y;
    }
  }

  const line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  line.setAttribute('d', d);
  const total = line.getTotalLength();
  const point = (at: number) => line.getPointAtLength(Math.min(total, at));

  const stems: Stem[] = [];
  const ends: Plan['ends'] = [];
  for (let at = 0; at < total; at += STROKE) {
    const start = point(at);
    const middle = point(at + STROKE / 2);
    const end = point(at + STROKE);
    stems.push({
      at,
      d: `M${n1(start.x)} ${n1(start.y)}Q${n1(2 * middle.x - (start.x + end.x) / 2)} ${n1(2 * middle.y - (start.y + end.y) / 2)} ${n1(end.x)} ${n1(end.y)}`,
      width: (narrow ? 3.2 : 6) * (1.25 - (0.55 * at) / total) + 1.6 * random(),
      day: start.y > dayFrom,
    });
    ends.push({ x: end.x, y: end.y });
  }

  const growths: Growth[] = [];
  let flip = 1;
  let count = 0;
  for (let at = 46; at < total - 60; at += (narrow ? 84 : 58) + 60 * random()) {
    const { x, y } = point(at);
    const day = y > dayFrom;
    const size = (narrow ? 0.5 : 1) * (0.7 + 0.65 * random());
    const shape = Math.floor(random() * 4) as LeafShape;
    const angle = -30 + 75 * random();
    if (random() > 0.22) flip = -flip;
    count++;
    const flowers = count % 6 === 4;
    growths.push({
      at,
      // Morning glories stay furled in the dark and open in daylight.
      kind: flowers ? (day ? 'bloom' : 'bud') : 'leaf',
      transform: `translate(${n1(x)} ${n1(y)}) scale(${(flip * size).toFixed(2)} ${size.toFixed(2)}) rotate(${angle.toFixed(0)})`,
      shape,
      tone: (count % 3) as LeafTone,
      seed: count,
      day,
    });
  }
  const end = point(total);
  growths.push({
    at: total - 20,
    kind: 'last',
    transform: `translate(${n1(end.x)} ${n1(end.y)}) scale(${narrow ? 0.74 : 1})`,
    shape: 0,
    tone: 0,
    seed: 1.3,
    day: true,
  });

  return { width, height: page.offsetHeight, total, ends, stems, growths };
}

function Sprout({ growth }: { growth: Growth }) {
  if (growth.kind === 'leaf') return <Leaf shape={growth.shape} tone={growth.tone} />;
  if (growth.kind === 'bud') return <Bud />;
  if (growth.kind === 'last') return <Bloom radius={84} seed={growth.seed} />;
  return (
    <g transform="translate(30 4)">
      <Bloom radius={34} seed={growth.seed} />
    </g>
  );
}

/** The vine that grows out of the wordmark and down the page as you scroll. */
export function Vine() {
  const svg = useRef<SVGSVGElement>(null);
  const tipLeaf = useRef<SVGGElement>(null);
  const [plan, setPlan] = useState<Plan | null>(null);

  // Redraw whenever the page changes height or width (fonts, resizing, opened details).
  useEffect(() => {
    const page = svg.current?.parentElement;
    if (!page) return;
    const observer = new ResizeObserver(() => setPlan(draw(page)));
    observer.observe(page);
    return () => observer.disconnect();
  }, []);

  const grow = useCallback(() => {
    const root = svg.current;
    if (!root || !plan) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const viewport = window.innerHeight;
    const max = document.documentElement.scrollHeight - viewport;
    const scrolled = max > 0 ? Math.min(1, window.scrollY / max) : 1;
    // The tip runs at two thirds of the screen and catches up with the end of the page.
    const tip = viewport * (0.68 + 0.32 * scrolled) - root.getBoundingClientRect().top;

    let stroke = 0;
    while (stroke < plan.ends.length && plan.ends[stroke].y < tip) stroke++;
    const length =
      still || stroke === plan.ends.length
        ? plan.total
        : stroke * STROKE + Math.max(0, STROKE - (plan.ends[stroke].y - tip));

    // A young leaf leads the way, so the growing end never looks cut off.
    const from = plan.ends[stroke - 1];
    const to = plan.ends[stroke];
    if (tipLeaf.current) {
      const growing = !still && from && to;
      tipLeaf.current.style.display = growing ? '' : 'none';
      if (growing) {
        const part = (length - stroke * STROKE) / STROKE;
        const x = from.x + (to.x - from.x) * part;
        const y = from.y + (to.y - from.y) * part;
        const angle = (Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI;
        const size = plan.width <= 800 ? 0.6 : 0.95;
        tipLeaf.current.setAttribute(
          'transform',
          `translate(${n1(x)} ${n1(y)}) rotate(${n1(angle - 8)}) scale(${size})`
        );
        tipLeaf.current.classList.toggle('is-day', plan.stems[stroke].day);
      }
    }

    root.querySelectorAll<SVGElement>('[data-at]').forEach((part) => {
      const at = Number(part.dataset.at);
      const on = at < length;
      if (part.classList.contains('is-grown') !== on) part.classList.toggle('is-grown', on);
      if (part.tagName !== 'path') return;
      const left = length - at;
      const dash = on && left < STROKE + 4 ? `${Math.max(0.1, left)} 99` : '';
      if (part.style.strokeDasharray !== dash) part.style.strokeDasharray = dash;
    });
  }, [plan]);

  useLayoutEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(grow);
    };
    grow();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, [grow]);

  return (
    <svg
      ref={svg}
      className="vine"
      aria-hidden="true"
      viewBox={plan ? `0 0 ${plan.width} ${plan.height}` : undefined}
      style={plan ? { height: plan.height } : undefined}
    >
      {plan && (
        <>
          {plan.stems.map((stem) => (
            <path key={`line-${stem.at}`} data-at={stem.at} className={`stem-line${stem.day ? ' is-day' : ''}`} d={stem.d} strokeWidth={stem.width + 3} />
          ))}
          {plan.stems.map((stem) => (
            <path key={`fill-${stem.at}`} data-at={stem.at} className={`stem-fill${stem.day ? ' is-day' : ''}`} d={stem.d} strokeWidth={stem.width} />
          ))}
          {plan.growths.map((growth, i) => (
            <g key={i} data-at={growth.at} className={growth.day ? 'is-day' : undefined} transform={growth.transform}>
              <g className="sprout">
                <Sprout growth={growth} />
              </g>
            </g>
          ))}
          <g ref={tipLeaf} style={{ display: 'none' }}>
            <Leaf shape={3} tone={1} />
          </g>
        </>
      )}
    </svg>
  );
}

/** A point the vine passes through. Placed by CSS, so each breakpoint can route it. */
export function VineNode({ className }: { className: string }) {
  return <span className={`vine-node ${className}`} data-vine-node aria-hidden="true" />;
}
