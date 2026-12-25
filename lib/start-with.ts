import type { ProjectType } from '@/lib/contact-schema';

const EVENT = 'forgevine:start-with';

/** Tells the contact form which service the visitor picked further up the page. */
export function startWith(projectType: ProjectType) {
  window.dispatchEvent(new CustomEvent<ProjectType>(EVENT, { detail: projectType }));
}

export function onStartWith(callback: (projectType: ProjectType) => void) {
  const listener = (event: Event) => callback((event as CustomEvent<ProjectType>).detail);
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
