import { Uncovered } from '@/components/Redaction';
import { StartWithLink } from '@/components/StartWithLink';
import { VineNode } from '@/components/Vine';
import { engagements, services } from '@/lib/content';

export function ServicesSection() {
  return (
    <section id="services" className="services">
      <div className="section-intro">
        <h2>What we do</h2>
        <p>
          A narrow surface, done properly. If it is not on this list, we will tell you who to
          talk to instead.
        </p>
      </div>

      <ol>
        {services.map((service) => (
          <li key={service.slug}>
            <VineNode className="node-service" />
            <article>
              <h3>{service.title}</h3>
              <p>
                {service.description}
                <Uncovered>{service.covered}</Uncovered>
              </p>
              <details>
                <summary>
                  When to bring us in<span className="sr-only"> for {service.title}</span>
                </summary>
                <ul>
                  {service.bringUsInWhen.map((reason) => (
                    <li key={reason}>{reason}</li>
                  ))}
                </ul>
                {engagements
                  .filter((engagement) => engagement.services.includes(service.slug))
                  .map((engagement) => (
                    <p key={engagement.index}>
                      In the forge now: <a href="#status">{engagement.label}</a>,{' '}
                      {engagement.status.toLowerCase()}, {engagement.progress}%
                    </p>
                  ))}
              </details>
              <StartWithLink projectType={service.title} />
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
