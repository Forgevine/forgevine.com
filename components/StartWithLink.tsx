'use client';

import { trackEvent } from '@/lib/analytics';
import type { ProjectType } from '@/lib/contact-schema';
import { startWith } from '@/lib/start-with';

/** Goes to the form with the project type already chosen. */
export function StartWithLink({ projectType }: { projectType: ProjectType }) {
  return (
    <a
      href="#contact"
      className="text-link"
      onClick={() => {
        startWith(projectType);
        trackEvent('service_start_click', { location: 'services', project_type: projectType });
      }}
    >
      Start with this<span className="sr-only">: {projectType}</span>
    </a>
  );
}
