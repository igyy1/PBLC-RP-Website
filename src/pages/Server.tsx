import { ArticleCard } from '../components/ArticleCard';
import { PageHeader, Picture, Reveal, TextLink } from '../components/ui';
import { content } from '../data/content';
import { listArticles } from '../lib/news';

const { server, pages } = content;

export function Server() {
  const news = listArticles('Server News');
  return (
    <>
      <PageHeader title="Server" texture="rosette-12" lede={pages.server} />
      <section className="section section--tight" aria-labelledby="focus-title">
        <div className="wrap">
          <h2 id="focus-title" className="focus-title">{server.title}</h2>
          <div className="focuses">
            {server.focuses.map((f) => (
              <article key={f.id} id={f.id} className="focus">
                <div className="focus__image"><Picture id={f.image} alt={f.imageAlt} sizes="(max-width: 900px) 100vw, 60vw" /></div>
                <Reveal className="focus__text"><h3>{f.title}</h3><p>{f.text}</p></Reveal>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="server-news" className="section section--raised" aria-labelledby="server-news-title">
        <div className="wrap">
          <div className="section-head"><h2 id="server-news-title">Server news</h2><TextLink to="/news">All news</TextLink></div>
          {news.length
            ? <div className="news-grid">{news.map((a) => <Reveal key={a.slug}><ArticleCard article={a} sizes="(max-width: 700px) 100vw, 50vw" /></Reveal>)}</div>
            : <p className="empty">No server news has been published yet.</p>}
        </div>
      </section>
    </>
  );
}
