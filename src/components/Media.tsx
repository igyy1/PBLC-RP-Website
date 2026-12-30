import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { MediaItem } from '../data/types';
import { asset } from '../lib/asset';
import { Icon } from './icons';
import { imageRatio, Picture } from './ui';

export function MediaTile({ item, onOpen, sizes, priority, morph }: { item: MediaItem; onOpen: () => void; morph?: boolean; sizes?: string; priority?: boolean }) {
  const video = item.kind === 'video';
  return (
    <button type="button" className="tile" onClick={onOpen} data-cursor={video ? 'Play' : 'View'}
      style={{ '--ratio': item.ratio ?? imageRatio(item.image), viewTransitionName: morph ? `media-${item.id}` : undefined } as CSSProperties}>
      <Picture id={item.image} alt={item.alt} sizes={sizes} priority={priority} style={{ objectPosition: item.position }} />
      {video && <span className="tile__play"><Icon name="play" size={26} /></span>}
      <span className="tile__caption">
        <span>{item.caption}</span>
        {item.placeholder && <span className="demo-tag">Placeholder</span>}
      </span>
    </button>
  );
}

/** Full-size viewer. Arrow keys, on-screen buttons and swipes move between items; Escape closes. */
export function Lightbox({ items, index, onChange, onClose }: { items: MediaItem[]; index: number | null; onChange: (i: number) => void; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [startX, setStartX] = useState<number | null>(null);
  const open = index !== null;
  const item = open ? items[index] : null;

  useEffect(() => {
    const dialog = ref.current!;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const step = (by: number) => index !== null && onChange((index + by + items.length) % items.length);

  return (
    <dialog ref={ref} className="lightbox" aria-label="Media viewer" onClose={() => !ref.current?.open && onClose()}
      onClick={(e) => { if (e.target instanceof Element && e.target.classList.contains('lightbox__stage')) onClose(); }}
      onKeyDown={(e) => {
        if (e.target instanceof HTMLVideoElement) return;
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      }}>
      {item && (
        <>
          <div className="lightbox__bar">
            <p>{index! + 1} of {items.length}</p>
            <button type="button" className="icon-button" onClick={onClose}><Icon name="close" size={22} /><span className="sr-only">Close viewer</span></button>
          </div>
          <div className="lightbox__stage" key={item.id}
            onPointerDown={(e) => e.pointerType !== 'mouse' && setStartX(e.clientX)}
            onPointerUp={(e) => {
              if (startX !== null && Math.abs(e.clientX - startX) > 50) step(e.clientX < startX ? 1 : -1);
              setStartX(null);
            }}>
            {item.kind === 'video' && item.video
              ? <video src={asset(item.video)} controls autoPlay muted playsInline loop aria-label={item.alt} />
              : <Picture id={item.image} alt={item.alt} priority />}
          </div>
          <div className="lightbox__foot">
            <button type="button" className="icon-button" onClick={() => step(-1)}><Icon name="left" size={22} /><span className="sr-only">Previous</span></button>
            <div aria-live="polite">
              <p className="lightbox__caption">{item.caption}</p>
              <p className="lightbox__credit">{item.placeholder ? 'Placeholder, to be replaced with community media' : item.credit ? `Photograph: ${item.credit}` : item.categories.join(', ')}</p>
            </div>
            <button type="button" className="icon-button" onClick={() => step(1)}><Icon name="arrow" size={22} /><span className="sr-only">Next</span></button>
          </div>
        </>
      )}
    </dialog>
  );
}
