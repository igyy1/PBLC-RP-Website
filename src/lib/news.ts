/**
 * The only module that knows where articles come from.
 * To move to a database, reimplement these functions against an API (making them
 * async and calling them from route loaders). Pages use nothing else.
 */
import { content } from '../data/content';
import type { Article, NewsCategory } from '../data/types';

const { articles } = content;
const byDate = (a: Article, b: Article) => b.date.localeCompare(a.date);

export const listArticles = (category?: NewsCategory): Article[] =>
  articles.filter((a) => !category || a.category === category).sort(byDate);

export const listDepartmentArticles = (department: string): Article[] => listArticles().filter((a) => a.department === department);

export const getArticle = (slug: string): Article | undefined => articles.find((a) => a.slug === slug);

export const getFeatured = (): Article | undefined => articles.find((a) => a.featured) ?? listArticles()[0];

export const getRelated = (article: Article, count = 3): Article[] =>
  listArticles().filter((a) => a.slug !== article.slug)
    .sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category))
    .slice(0, count);

const formatter = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const formatDate = (iso: string) => formatter.format(new Date(`${iso}T00:00:00Z`));
