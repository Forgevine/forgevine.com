import { Redacted } from '@/components/Redaction';
import { TrackedLink } from '@/components/TrackedLink';
import { VineNode } from '@/components/Vine';
import { engagements } from '@/lib/content';

export function Hero() {
  return (
    <section className="hero" data-progress>
      <h1 aria-label="Forgevine">
        Forge
        <span>
          v<VineNode className="node-v" />
        </span>
        ine
      </h1>

      <div className="hero-pitch">
        <VineNode className="node-turn" />
        <p className="tagline">A Web3 dev shop that works in the shadow.</p>
        <p>
          We embed with small teams, build the product, harden it, and hand it over. Most of
          what we ship never gets a public page — and we like it that way.
        </p>
        <div className="hero-actions">
          <TrackedLink
            href="#contact"
            eventName="cta_button_click"
            eventParams={{ location: 'hero', destination: 'contact' }}
            className="button"
          >
            Start a project
          </TrackedLink>
          <TrackedLink
            href="#status"
            eventName="hero_secondary_click"
            eventParams={{ location: 'hero', destination: 'status' }}
            className="text-link"
          >
            {`See the ${engagements.length} engagements in flight`}
          </TrackedLink>
        </div>
        <ul className="hero-terms">
          <li>NDA-first</li>
          <li>Seniors only</li>
          <li>No public portfolio</li>
        </ul>
      </div>

      <div className="hero-tag">
        <VineNode className="node-tie" />
        <div className="tag">
          <svg viewBox="0 0 150 80" aria-hidden="true">
            <path d="M4 6C40 2 96 20 132 74M4 6C52 -4 112 28 138 70M-4 0C-8 6 -4 13 3 12C10 10 9 1 3 -1C1 -2 -2 -2 -4 0Z" />
          </svg>
          <div className="tag-paper">
            <dl>
              <div>
                <dt>Client</dt>
                <dd>
                  <Redacted what="Client name" width={6.4} />
                </dd>
              </div>
              <div>
                <dt>Chain</dt>
                <dd>
                  <Redacted what="Chain" width={3.8} />
                </dd>
              </div>
              <div>
                <dt>Launch</dt>
                <dd>
                  <Redacted what="Launch date" width={5.2} />
                </dd>
              </div>
            </dl>
            <p className="handwritten">Under NDA</p>
          </div>
        </div>
      </div>
    </section>
  );
}
