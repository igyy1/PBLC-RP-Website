import { useState } from 'react';
import { Lightbox, MediaTile } from '../components/Media';
import { Picture, Wordmark } from '../components/ui';
import { content } from '../data/content';
import { mediaCategories } from '../data/options';
import type { MediaCategory } from '../data/types';
import { withTransition } from '../lib/hooks';

const { gallery, pages } = content;

export function Media() {
  const [category, setCategory] = useState<MediaCategory | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const items = gallery.filter((g) => !category || g.categories.includes(category));

  return (
    <>
      <header className="media-header">
        <div className="media-header__image"><Picture id="patrol" alt="" priority /></div>
        <div className="wrap"><h1 className="page-title"><Wordmark suffix="Media" /></h1><p>{pages.media}</p></div>
      </header>
      <section className="gallery" aria-label="Gallery">
        <div className="gallery__filters">
          <div className="segments" role="group" aria-label="Filter by category">
            <button type="button" aria-pressed={!category} onClick={() => withTransition(() => setCategory(null))}>All <span>{gallery.length}</span></button>
            {mediaCategories.map((c) => (
              <button key={c} type="button" aria-pressed={category === c} onClick={() => withTransition(() => setCategory(c))}>{c} <span>{gallery.filter((g) => g.categories.includes(c)).length}</span></button>
            ))}
          </div>
        </div>
        <div className="gallery__rows">
          {items.map((item, i) => <MediaTile key={item.id} item={item} onOpen={() => setOpen(i)} sizes="(max-width: 700px) 100vw, 50vw" priority={i < 2} morph />)}
        </div>
      </section>
      <Lightbox items={items} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
    </>
  );
}
