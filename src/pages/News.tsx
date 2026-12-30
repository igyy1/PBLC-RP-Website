import { useEffect, useState } from 'react';
import { ArticleCard, ArticleMeta } from '../components/ArticleCard';
import { AppLink, Picture, Reveal, Wordmark } from '../components/ui';
import { newsCategories } from '../data/options';
import type { NewsCategory } from '../data/types';
import { withTransition } from '../lib/hooks';
import { getFeatured, listArticles } from '../lib/news';

export function News() {
  const featured = getFeatured();
  const [category, setCategory] = useState<NewsCategory | null>(null);

  // The filter is kept in the address (?category=Events) so a filtered view can be shared.
  useEffect(() => {
    const wanted = new URLSearchParams(location.search).get('category');
    const match = newsCategories.find((c) => c === wanted);
    if (match) setCategory(match);
  }, []);
  const choose = (next: NewsCategory | null) => {
    withTransition(() => setCategory(next));
    history.replaceState(history.state, '', location.pathname + (next ? `?category=${encodeURIComponent(next)}` : ''));
  };

  const list = listArticles(category ?? undefined).filter((a) => category || a.slug !== featured?.slug);

  return (
    <>
      <header className="front">
        {featured && <div className="front__image" style={{ viewTransitionName: category === featured.category ? undefined : `story-${featured.slug}` }}><Picture id={featured.image} alt="" priority /></div>}
        <div className="wrap front__inner">
          <h1 className="front__title"><Wordmark suffix="News" /></h1>
          {featured && (
            <AppLink to={`/news/${featured.slug}`} className="front__story">
              <ArticleMeta article={featured} author />
              <h2>{featured.title}</h2>
              <p>{featured.summary}</p>
              <span className="text-link">Read the story</span>
            </AppLink>
          )}
        </div>
      </header>
      <section className="section section--tight" aria-labelledby="latest-title">
        <div className="wrap">
          {listArticles().some((a) => a.demo) && (
            <p className="notice"><strong>These articles are samples.</strong> They show how this section will look, and none of them is a real PBLC:RP announcement.</p>
          )}
          <div className="section-head"><h2 id="latest-title">{category ?? 'Latest announcements'}</h2></div>
          <div className="toolbar">
            <div className="segments" role="group" aria-label="Filter by category">
              <button type="button" aria-pressed={!category} onClick={() => choose(null)}>All</button>
              {newsCategories.map((c) => <button key={c} type="button" aria-pressed={category === c} onClick={() => choose(c)}>{c}</button>)}
            </div>
          </div>
          {list.length ? (
            <div className="news-grid">
              {list.map((a, i) => <Reveal key={a.slug} delay={(i % 2) * 80}><ArticleCard article={a} sizes="(max-width: 700px) 100vw, 50vw" /></Reveal>)}
            </div>
          ) : <p className="empty">Nothing has been published in {category} yet.</p>}
        </div>
      </section>
    </>
  );
}
