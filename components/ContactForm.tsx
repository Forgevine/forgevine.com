'use client';

import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { VineNode } from '@/components/Vine';
import { trackEvent } from '@/lib/analytics';
import { contactEmail } from '@/lib/content';
import {
  contactSchema,
  projectTypes,
  type ContactFormData,
} from '@/lib/contact-schema';
import { onStartWith } from '@/lib/start-with';

const receiptRows: { field: keyof ContactFormData; label: string }[] = [
  { field: 'name', label: 'Name' },
  { field: 'email', label: 'Email' },
  { field: 'projectType', label: 'Project Type' },
  { field: 'message', label: 'Message' },
];

/** Widths, in percent, of the marker bars that stand in for a text of this length. */
function barsFor(length: number) {
  const bars: number[] = [];
  for (let left = Math.min(length, 150); left > 0; left -= 45) {
    bars.push(Math.max(8, Math.min(100, left * 2.2)));
  }
  return bars;
}

function Receipt({ sent, onAgain }: { sent: ContactFormData; onAgain: () => void }) {
  const receipt = useRef<HTMLDivElement>(null);

  useEffect(() => {
    receipt.current?.focus();
  }, []);

  return (
    <div ref={receipt} className="receipt" role="status" tabIndex={-1}>
      <h3>Thank you. Your message is in.</h3>
      <p>We will get back to you within two business days.</p>
      <div className="receipt-copy">
        <p>How it looks to everyone else</p>
        <dl>
          {receiptRows.map(({ field, label }) => (
            <div key={field}>
              <dt>{label}</dt>
              <dd>
                <span className="sr-only">blacked out</span>
                {barsFor(sent[field].length).map((width, i) => (
                  <span key={i} className="receipt-bar" style={{ width: `${width}%` }} />
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <button type="button" className="text-link" onClick={onAgain}>
        Write another
      </button>
    </div>
  );
}

export function ContactForm() {
  const [sent, setSent] = useState<ContactFormData | null>(null);
  const [failed, setFailed] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  useEffect(
    () =>
      onStartWith((projectType) => {
        setSent(null);
        setValue('projectType', projectType, { shouldValidate: true });
      }),
    [setValue]
  );

  const onSubmit = async (data: ContactFormData) => {
    setFailed(false);

    try {
      trackEvent('contact_form_submit', {
        project_type: data.projectType,
      });

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setSent(data);
      reset();

      trackEvent('contact_form_success', {
        project_type: data.projectType,
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      setFailed(true);

      trackEvent('contact_form_error', {
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  };

  /** Everything a field needs to be registered and to announce its own error. */
  const field = (name: keyof ContactFormData) => ({
    ...register(name),
    id: name,
    'aria-required': true,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  });

  const errorFor = (name: keyof ContactFormData) =>
    errors[name] && (
      <p className="field-error" id={`${name}-error`}>
        {errors[name].message}
      </p>
    );

  return (
    <section id="contact" className="contact">
      <VineNode className="node-contact-root" />
      <div className="contact-intro">
        <h2>Start a quiet conversation</h2>
        <p>Tell us what you are building. NDA-friendly, no deck required.</p>
        <VineNode className="node-contact-1" />
        <VineNode className="node-contact-2" />
        <VineNode className="node-contact-end" />
      </div>

      {sent ? (
        <Receipt sent={sent} onAgain={() => setSent(null)} />
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          {failed && (
            <p className="form-failed" role="alert">
              Something went wrong. Please try again or write to{' '}
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>. Nothing you typed was lost.
            </p>
          )}

          <div className="field">
            <label htmlFor="name">Name *</label>
            <input {...field('name')} type="text" autoComplete="name" placeholder="Your name" />
            {errorFor('name')}
          </div>

          <div className="field">
            <label htmlFor="email">Email *</label>
            <input
              {...field('email')}
              type="email"
              autoComplete="email"
              placeholder="your.email@example.com"
            />
            {errorFor('email')}
          </div>

          <div className="field">
            <label htmlFor="projectType">Project Type *</label>
            <select {...field('projectType')}>
              <option value="">Select a project type</option>
              {projectTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            {errorFor('projectType')}
          </div>

          <div className="field">
            <label htmlFor="message">Message *</label>
            <textarea
              {...field('message')}
              rows={6}
              placeholder="Tell us what you are building — rough is fine..."
            />
            {errorFor('message')}
          </div>

          <button type="submit" className="button" disabled={isSubmitting}>
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>
          <p className="form-note">Under NDA by default. Nothing you send is published.</p>
        </form>
      )}
    </section>
  );
}
