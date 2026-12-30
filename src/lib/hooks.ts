import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [query]);
  return matches;
}

export const useReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)');

/** Runs at most once per frame while the page scrolls or resizes, and once on mount. */
export function useScroll(callback: () => void) {
  useEffect(() => {
    let frame = 0;
    const run = () => { frame = 0; callback(); };
    const queue = () => { frame ||= requestAnimationFrame(run); };
    callback();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
    };
  }, [callback]);
}

/** Id of the last section whose top has passed a line 35% down the screen. */
export function useScrollSpy(ids: string[]): string | null {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join('|');
  useEffect(() => {
    const list = key ? key.split('|') : [];
    let frame = 0;
    const update = () => {
      frame = 0;
      let current: string | null = null;
      for (const id of list) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= innerHeight * 0.35) current = id;
      }
      setActive(current);
    };
    const queue = () => { frame ||= requestAnimationFrame(update); };
    update();
    addEventListener('scroll', queue, { passive: true });
    return () => { cancelAnimationFrame(frame); removeEventListener('scroll', queue); };
  }, [key]);
  return active;
}

/** Animates a state change with the View Transitions API where it exists. */
export function withTransition(update: () => void) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still || !document.startViewTransition) return update();
  // The new state must be on the page before the callback ends, or there is nothing to animate to.
  const transition = document.startViewTransition(() => flushSync(update));
  // A second click cancels the first animation, which rejects this promise. That is expected.
  transition.ready.catch(() => {});
}
