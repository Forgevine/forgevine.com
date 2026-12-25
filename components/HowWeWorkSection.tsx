import { Bloom, Leaf } from '@/components/botanical';
import { Uncovered } from '@/components/Redaction';
import { VineNode } from '@/components/Vine';
import { disclosures, stages } from '@/lib/content';

const GROUND = 'M4 150C50 147 90 152 130 149C160 147 180 151 196 149';

/** Seed, seedling, staked, potted: one drawing per stage, in the order of `stages`. */
const stageDrawings = [
  <>
    <path className="ink" d={GROUND} />
    <path className="leaf-1" transform="translate(2 3)" d="M88 172C94 162 110 163 114 173C114 184 94 186 88 172Z" />
    <path className="ink" d="M88 172C94 162 110 163 114 173C114 184 94 186 88 172ZM101 165C100 156 104 150 102 142C101 136 104 132 108 131M96 182C94 190 98 194 95 200M106 182C109 188 107 194 111 199" />
  </>,
  <>
    <path className="ink" d={GROUND} />
    <path className="stalk" d="M100 150C97 128 104 112 100 84" />
    <Leaf shape={0} tone={1} transform="translate(100 112) scale(.8) rotate(-22)" />
    <Leaf shape={1} tone={0} transform="translate(101 100) scale(-.75 .75) rotate(-14)" />
    <Leaf shape={3} tone={1} transform="translate(100 84) scale(.6) rotate(-58)" />
  </>,
  <>
    <path className="ink" d={GROUND} />
    <path className="ink" d="M116 156C115 110 117 60 115 14M121 156C120 110 122 60 120 14M115 14L120 14" />
    <path className="stalk" d="M100 150C96 120 108 96 103 66C100 48 106 38 104 28" />
    <path className="ink" d="M98 100C106 94 122 95 124 101C120 107 104 107 98 100ZM100 56C108 50 124 51 125 57C120 63 106 63 100 56Z" />
    <Leaf shape={0} tone={0} transform="translate(99 126) scale(-.85 .85) rotate(-8)" />
    <Leaf shape={2} tone={1} transform="translate(104 84) scale(-.8 .8) rotate(-20)" />
    <Leaf shape={1} tone={0} transform="translate(103 66) scale(-.6 .6) rotate(20)" />
    <Leaf shape={1} tone={1} transform="translate(121 118) scale(.7) rotate(6)" />
    <Leaf shape={3} tone={1} transform="translate(104 30) scale(-.55 .55) rotate(-44)" />
  </>,
  <>
    <path className="leaf-0" transform="translate(3 3)" d="M70 146L77 194C92 199 112 198 126 193L132 146C112 142 90 142 70 146Z" />
    <path className="ink" d="M4 196C40 193 60 196 76 194M128 193C150 197 176 193 196 195M68 146C88 141 114 141 134 146L131 156C112 160 90 160 71 156ZM73 157L78 194C92 199 112 198 126 193L130 157M126 164C140 166 146 172 150 178M150 176L186 172L189 186L153 190Z" />
    <path className="stalk" d="M101 146C97 116 107 92 101 62" />
    <Leaf shape={0} tone={1} transform="translate(100 124) scale(.85) rotate(-10)" />
    <Leaf shape={2} tone={0} transform="translate(100 108) scale(-.85 .85) rotate(-12)" />
    <Leaf shape={1} tone={0} transform="translate(103 88) scale(.7) rotate(-28)" />
    <g transform="translate(101 44)">
      <Bloom radius={28} seed={1.1} />
    </g>
  </>,
];

export function HowWeWorkSection() {
  return (
    <section id="how-we-work" className="how">
      <VineNode className="node-how" />
      <div className="paper">
        <div className="how-copy">
          <h2>Quiet by default.</h2>
          <p>
            We don’t chase logos or turn clients into case studies.{' '}
            <Uncovered>The work is the marketing.</Uncovered>
          </p>
          <p>
            Forgevine plugs into your team as a quiet extension of it —{' '}
            <Uncovered>white-label delivery</Uncovered>, NDA from the first call, and{' '}
            <Uncovered>no public footprint</Uncovered> until you decide to launch. You take the
            credit for what ships. We take{' '}
            <Uncovered>the edge cases, the maintenance, and the pager.</Uncovered>
          </p>
          <p className="how-why">
            That is why there is no portfolio on this page. There is nothing we are allowed to
            show.
          </p>
        </div>

        <div className="ledger">
          <h3>Disclosure ledger</h3>
          <ul>
            {disclosures.map(({ label, value, note, href }) => (
              <li key={label}>
                <span>{label}</span>
                <b>{value}</b>
                {href ? (
                  <a className="handwritten" href={href}>
                    {note}
                  </a>
                ) : (
                  note && <em className="handwritten">{note}</em>
                )}
              </li>
            ))}
          </ul>
          <p>Want references? We share them privately under NDA — not on a page.</p>
        </div>

        <div className="stages">
          <h3>From first call to handover</h3>
          <ol>
            {stages.map((stage, i) => (
              <li key={stage.title}>
                <svg viewBox="0 0 200 204" aria-hidden="true">
                  {stageDrawings[i]}
                </svg>
                <h4>{stage.title}</h4>
                <p>{stage.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
