import type Lenis from 'lenis';

let lenis: Lenis | null = null;
export const setLenis = (instance: Lenis | null) => void (lenis = instance);

let engaged: Promise<void> | undefined;
/**
 * Resolves at the first sign of a visitor using the page, or at once if it is already scrolled.
 * Every scroll scene is below the hero, so the animation code stays out of the first load.
 */
export const whenEngaged = () =>
  (engaged ??= new Promise((resolve) => {
    if (window.scrollY > 0) return resolve();
    const events = ['scroll', 'wheel', 'touchstart', 'pointermove', 'pointerdown', 'keydown', 'focusin'];
    const done = () => {
      events.forEach((e) => window.removeEventListener(e, done));
      resolve();
    };
    events.forEach((e) => window.addEventListener(e, done, { passive: true }));
  }));

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function scrollToY(y: number, immediate = false) {
  const jump = immediate || prefersReducedMotion();
  if (lenis) lenis.scrollTo(y, { immediate: jump, force: true });
  else window.scrollTo({ top: y, behavior: jump ? 'instant' : 'smooth' });
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return false;
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  scrollToY(id === 'top' ? 0 : el.getBoundingClientRect().top + window.scrollY - margin);
  el.focus({ preventScroll: true });
  return true;
}
