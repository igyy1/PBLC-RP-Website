import type { Article } from '../data/types';
import { formatDate } from '../lib/news';
import { AppLink, DemoTag, Picture } from './ui';

export const ArticleMeta = ({ article, author }: { article: Article; author?: boolean }) => (
  <p className="article-meta">
    <span>{article.category}</span>
    <time dateTime={article.date}>{formatDate(article.date)}</time>
    {author && <span>{article.author}</span>}
    {article.demo && <DemoTag />}
  </p>
);

export function ArticleCard({ article, layout = 'stack', level = 3, sizes }: { article: Article; layout?: 'stack' | 'row' | 'lead'; level?: 2 | 3; sizes?: string }) {
  const Heading = `h${level}` as 'h2' | 'h3';
  return (
    <article className={`story story--${layout}`}>
      <AppLink to={`/news/${article.slug}`} className="story__link">
        <span className="story__image" style={{ viewTransitionName: `story-${article.slug}` }}><Picture id={article.image} alt="" sizes={sizes} /></span>
        <div className="story__text">
          <ArticleMeta article={article} />
          <Heading>{article.title}</Heading>
          <p className="story__summary">{article.summary}</p>
        </div>
      </AppLink>
    </article>
  );
}
