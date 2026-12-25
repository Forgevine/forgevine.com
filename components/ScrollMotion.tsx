'use client';

import { useEffect } from 'react';

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * One scroll reader for the page. It writes numbers; CSS decides what moves.
 *
 * - `data-progress`: `--p` runs 0..1 while the element crosses the screen, `--e` while it enters
 * - `data-pin`: `--q` runs 0..1 while a tall section holds its sticky child in place
 * - `data-reveal`: gets `.is-on` once, as it comes into view
 *
 * Covered text is only covered after this has mounted, so it is never lost without JavaScript.
 */
export function ScrollMotion() {
  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    const update = () => {
      const height = window.innerHeight;
      const still = calm.matches;

      const crossing = [...document.querySelectorAll<HTMLElement>('[data-progress]')].map(
        (el) => ({ el, rect: el.getBoundingClientRect() })
      );
      const pinned = [...document.querySelectorAll<HTMLElement>('[data-pin]')].map((el) => ({
        el,
        rect: el.getBoundingClientRect(),
      }));
      const arrived = [
        ...document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-on)'),
      ].filter((el) => still || el.getBoundingClientRect().top < height * 0.86);

      crossing.forEach(({ el, rect }) => {
        const p = still ? 0.5 : clamp((height - rect.top) / (height + rect.height));
        const e = still ? 1 : clamp((height - rect.top) / (height * 0.5));
        el.style.setProperty('--p', p.toFixed(4));
        el.style.setProperty('--e', e.toFixed(4));
      });
      pinned.forEach(({ el, rect }) => {
        const q = still ? 1 : clamp(-rect.top / Math.max(1, rect.height - height));
        el.style.setProperty('--q', q.toFixed(4));
      });
      arrived.forEach((el) => el.classList.add('is-on'));
    };

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    document.documentElement.classList.add('has-motion');
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    calm.addEventListener('change', schedule);
    return () => {
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove('has-motion');
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      calm.removeEventListener('change', schedule);
    };
  }, []);

  return null;
}
