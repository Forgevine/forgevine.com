'use client';

import { useEffect, useState } from 'react';

/** A phrase under a marker bar that lifts as it scrolls into view. */
export function Uncovered({ children }: { children: React.ReactNode }) {
  return (
    <span className="uncovered" data-reveal>
      {children}
    </span>
  );
}

interface RedactedProps {
  /** What is hidden, for people who cannot see the bar. */
  what: string;
  /** Width of the bar in em. */
  width: number;
}

/** A marker bar that never lifts. Pressing it says why. */
export function Redacted({ what, width }: RedactedProps) {
  const [asked, setAsked] = useState(false);

  useEffect(() => {
    if (!asked) return;
    const timer = setTimeout(() => setAsked(false), 3000);
    return () => clearTimeout(timer);
  }, [asked]);

  return (
    <span className="redacted">
      <button
        type="button"
        style={{ width: `${width}em` }}
        aria-label={`${what}, redacted`}
        onClick={() => setAsked(true)}
      />
      <span role="status">{asked && 'Under NDA. Yours would be too.'}</span>
    </span>
  );
}
