import { Redacted } from '@/components/Redaction';
import { VineNode } from '@/components/Vine';
import { questions } from '@/lib/content';

export function QuestionsSection() {
  return (
    <section id="questions" className="questions" data-vine-day>
      <VineNode className="node-root" />
      <VineNode className="node-questions" />
      <VineNode className="node-questions-end" />
      <h2>Asked, quietly</h2>
      <dl>
        <div>
          <dt>Who have you worked with?</dt>
          <dd>
            <span className="nowrap">
              <Redacted what="Client name" width={5} />,
            </span>{' '}
            <span className="nowrap">
              <Redacted what="Client name" width={3.4} />,
            </span>{' '}
            and{' '}
            <span className="nowrap">
              <Redacted what="Client name" width={5.6} />.
            </span>{' '}
            We share references privately, under NDA.
          </dd>
        </div>
        {questions.map(({ question, answer }) => (
          <div key={question}>
            <dt>{question}</dt>
            <dd>{answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
