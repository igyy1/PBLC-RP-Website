import { useEffect, useState, type CSSProperties } from 'react';
import { content } from '../data/content';
import type { Focus } from '../data/types';
import { useReducedMotion } from '../lib/hooks';
import { Icon } from './icons';
import { Picture } from './ui';

const INTERVAL = 7000;
const heroSlides = content.hero;
const position = (f: Focus) => `${f.x}% ${f.y}%`;

/** Slide state lives here so the hero text never re-renders with it. */
export function useSlideshow() {
  const [index, setIndex] = useState(0);
  const [previous, setPrevious] = useState(-1);
  const [playing, setPlaying] = useState(true);
  const [loadAll, setLoadAll] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => { if (reduced) setPlaying(false); }, [reduced]);
  // The other three images wait until the first has had the network to itself.
  useEffect(() => { const t = setTimeout(() => setLoadAll(true), 1200); return () => clearTimeout(t); }, []);

  const go = (i: number) => { setPrevious(index); setIndex(i); };
  useEffect(() => {
    if (!playing || heroSlides.length < 2) return;
    const t = setTimeout(() => {
      if (!document.hidden) { setPrevious(index); setIndex((index + 1) % heroSlides.length); }
    }, INTERVAL);
    return () => clearTimeout(t);
  }, [index, playing]);

  return { index, previous, playing, loadAll, go, toggle: () => setPlaying((p) => !p) };
}

export function HeroBackground({ index, previous, loadAll }: { index: number; previous: number; loadAll: boolean }) {
  return (
    <div className="hero__slides" aria-hidden="true">
      {heroSlides.map((s, i) => (
        <div key={i} className={`hero__slide hero__slide--${s.pan}`} data-active={i === index || undefined} data-leaving={i === previous || undefined}
          style={{ '--pos': position(s.focus), '--pos-m': position(s.mobileFocus) } as CSSProperties}>
          {(i === 0 || loadAll) && <Picture id={s.image} alt="" priority={i === 0} />}
        </div>
      ))}
    </div>
  );
}

export function HeroControls({ index, playing, go, toggle }: { index: number; playing: boolean; go: (i: number) => void; toggle: () => void }) {
  if (heroSlides.length < 2) return <span />;
  return (
    <div className="hero__controls" role="group" aria-label="Background images">
      <button type="button" className="icon-button" onClick={toggle}>
        <Icon name={playing ? 'pause' : 'play'} size={16} /><span className="sr-only">{playing ? 'Pause slideshow' : 'Play slideshow'}</span>
      </button>
      {heroSlides.map((s, i) => (
        <button key={i} type="button" className="hero__tab" aria-pressed={i === index} data-playing={playing || undefined} onClick={() => go(i)}>
          <span className="hero__tab-bar"><span key={index === i ? `on-${index}` : 'off'} /></span>
          <span className="sr-only">{`Show image ${i + 1} of ${heroSlides.length}: ${s.alt}`}</span>
        </button>
      ))}
    </div>
  );
}
