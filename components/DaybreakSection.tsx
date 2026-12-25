import { Bloom, Leaf } from '@/components/botanical';
import { VineNode } from '@/components/Vine';

function Line() {
  return (
    <>
      <p>When the work is ready for the light, it’s yours to announce.</p>
      <p className="daybreak-after">Until then, we stay in the background.</p>
    </>
  );
}

/** The page turns from night to day here, and the flowers open. */
export function DaybreakSection() {
  return (
    <section id="daybreak" className="daybreak" data-pin>
      <VineNode className="node-daybreak" />
      <div className="daybreak-stage">
        <div className="daybreak-layer">
          <Line />
        </div>
        <div className="daybreak-layer daybreak-day" aria-hidden="true">
          <Line />
          <svg viewBox="0 0 420 420">
            <path className="stalk" d="M250 470C262 380 246 300 262 170M254 380C210 372 150 372 108 316M253 420C290 420 326 400 330 350" />
            <Leaf shape={0} tone={0} transform="translate(256 300) rotate(-24)" />
            <Leaf shape={1} tone={1} transform="translate(252 336) scale(-1 1) rotate(-30)" />
            <Leaf shape={2} tone={1} transform="translate(196 372) rotate(48)" />
            <Leaf shape={3} tone={0} transform="translate(262 392) rotate(38) scale(.9)" />
            <g transform="translate(262 170)">
              <g className="opening opening-1">
                <Bloom radius={118} seed={0.6} />
              </g>
            </g>
            <g transform="translate(108 316)">
              <g className="opening opening-2">
                <Bloom radius={70} seed={2.1} />
              </g>
            </g>
            <g transform="translate(330 350)">
              <g className="opening opening-3">
                <Bloom radius={46} seed={3.7} />
              </g>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
