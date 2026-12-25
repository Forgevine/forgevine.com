'use client';

import Link from 'next/link';
import { trackEvent } from '@/lib/analytics';

interface TrackedLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  eventName?: string;
  eventParams?: Record<string, string | number | boolean | undefined>;
  target?: string;
  rel?: string;
  'aria-current'?: 'true';
}

/**
 * A Link component that automatically tracks clicks with Google Analytics
 * 
 * @example
 * <TrackedLink 
 *   href="/about" 
 *   eventName="navigation_click"
 *   eventParams={{ link_text: "About", location: "header" }}
 * >
 *   About Us
 * </TrackedLink>
 */
export function TrackedLink({
  href,
  children,
  className,
  eventName = 'link_click',
  eventParams,
  target,
  rel,
  'aria-current': ariaCurrent,
}: TrackedLinkProps) {
  const handleClick = () => {
    const linkText = typeof children === 'string' ? children : 'link';
    
    trackEvent(eventName, {
      link_url: href,
      link_text: linkText,
      ...eventParams,
    });
  };

  // External links and in-page anchors use a native anchor so the browser
  // performs the navigation (Next's Link does not scroll to hash targets).
  const isExternal =
    href.startsWith('http://') ||
    href.startsWith('https://') ||
    href.startsWith('//');
  const isHash = href.startsWith('#');

  if (isExternal || isHash) {
    return (
      <a 
        href={href} 
        onClick={handleClick} 
        className={className}
        target={target}
        rel={rel}
        aria-current={ariaCurrent}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={handleClick} className={className}>
      {children}
    </Link>
  );
}

