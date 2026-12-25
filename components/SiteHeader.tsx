'use client';

import { useEffect, useRef, useState } from 'react';
import { TrackedLink } from '@/components/TrackedLink';
import { navLinks } from '@/lib/content';

export function SiteHeader() {
  const menu = useRef<HTMLDetailsElement>(null);
  const [current, setCurrent] = useState('');
  const [isDay, setIsDay] = useState(false);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      const passed = navLinks.filter(({ href }) => {
        const section = document.querySelector(href);
        return section && section.getBoundingClientRect().top <= window.innerHeight * 0.45;
      });
      setCurrent(passed.at(-1)?.href ?? '');

      // Turn light with the page: when daybreak has almost filled the screen.
      const daybreak = document.getElementById('daybreak')?.getBoundingClientRect();
      if (daybreak) {
        const held = -daybreak.top / Math.max(1, daybreak.height - window.innerHeight);
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        setIsDay(calm ? daybreak.top < 64 : held > 0.92);
      }
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(read);
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  const links = navLinks.map((link) => (
    <TrackedLink
      key={link.href}
      href={link.href}
      eventName="nav_click"
      eventParams={{ location: 'header', link_text: link.label }}
      aria-current={current === link.href ? 'true' : undefined}
    >
      {link.label}
    </TrackedLink>
  ));

  return (
    <header className={`site-header${isDay ? ' is-day' : ''}`}>
      <TrackedLink
        href="/"
        eventName="logo_click"
        eventParams={{ location: 'header', element: 'logo' }}
        className="wordmark"
      >
        Forgevine
      </TrackedLink>
      <nav aria-label="Primary" className="site-nav">
        {links}
      </nav>
      <TrackedLink
        href="#contact"
        eventName="header_cta_click"
        eventParams={{ location: 'header', destination: 'contact' }}
        className="header-cta"
      >
        Start a project
      </TrackedLink>
      <details ref={menu} className="site-menu">
        <summary>Menu</summary>
        <nav
          aria-label="Menu"
          onClick={() => {
            if (menu.current) menu.current.open = false;
          }}
        >
          {links}
        </nav>
      </details>
    </header>
  );
}
