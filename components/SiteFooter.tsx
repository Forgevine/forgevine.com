import { TrackedLink } from '@/components/TrackedLink';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <TrackedLink
          href="https://forgevine.com"
          eventName="footer_link_click"
          eventParams={{ link_type: 'domain', location: 'footer' }}
        >
          forgevine.com
        </TrackedLink>
        <p>No public projects. By design.</p>
      </div>
      <nav aria-label="Social">
        <TrackedLink
          href="https://github.com/Forgevine"
          eventName="social_link_click"
          eventParams={{ platform: 'github', location: 'footer' }}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </TrackedLink>
        <TrackedLink
          href="https://twitter.com/forgevine"
          eventName="social_link_click"
          eventParams={{ platform: 'twitter', location: 'footer' }}
          target="_blank"
          rel="noopener noreferrer"
        >
          Twitter
        </TrackedLink>
      </nav>
      <p>© {new Date().getFullYear()} Forgevine. All rights reserved.</p>
    </footer>
  );
}
