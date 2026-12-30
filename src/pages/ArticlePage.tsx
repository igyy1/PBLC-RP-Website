import { useParams } from 'react-router';
import { ArticleCard, ArticleMeta } from '../components/ArticleCard';
import { useToast } from '../components/Toast';
import { copyText, Picture, TextLink } from '../components/ui';
import { Icon } from '../components/icons';
import type { ArticleBlock } from '../data/types';
import { getArticle, getRelated } from '../lib/news';
import { NotFound } from './NotFound';

export function ArticlePage() {
  const { slug = '' } = useParams();
  const article = getArticle(slug);
  const toast = useToast();
  if (!article) return <NotFound />;
  return (
    <>
      <article className="article" key={slug}>
        <header className="wrap article__header">
          <TextLink to="/news">All news</TextLink>
          <h1>{article.title}</h1>
          <p className="article__summary">{article.summary}</p>
          <div className="article__byline">
            <ArticleMeta article={article} author />
            <button type="button" className="plain-button" onClick={() => copyText(location.href).then(() => toast('Article link copied'), () => toast('Your browser blocked copying. Copy the address bar instead.'))}>
              <Icon name="link" size={16} /> Copy link
            </button>
          </div>
        </header>
        <div className="article__hero" style={{ viewTransitionName: `story-${slug}` }}><Picture id={article.image} alt={article.imageAlt} priority /></div>
        <div className="wrap article__body">
          {article.demo && <p className="notice"><strong>This article is a sample.</strong> It is not a real PBLC:RP announcement.</p>}
          {article.body.map((b, i) => <Block key={i} block={b} />)}
        </div>
      </article>
      <section className="section section--tight related" aria-labelledby="related-title">
        <div className="wrap">
          <div className="section-head"><h2 id="related-title">More news</h2></div>
          <div className="news-grid news-grid--three">{getRelated(article).map((a) => <ArticleCard key={a.slug} article={a} sizes="(max-width: 700px) 100vw, 33vw" />)}</div>
        </div>
      </section>
    </>
  );
}

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case 'paragraph': return <p>{block.text}</p>;
    case 'heading': return <h2>{block.text}</h2>;
    case 'list': return <ul>{block.items.map((i) => <li key={i}>{i}</li>)}</ul>;
    case 'quote': return <blockquote><p>{block.text}</p>{block.cite && <footer>{block.cite}</footer>}</blockquote>;
    case 'image': return <figure><Picture id={block.image} alt={block.alt} sizes="(max-width: 1100px) 100vw, 1000px" />{block.caption && <figcaption>{block.caption}</figcaption>}</figure>;
  }
}
