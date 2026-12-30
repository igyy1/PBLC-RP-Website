import { site as settings } from '../data/site';
import { getArticle } from './news';
import { asset } from './asset';

const site = { url: settings.url.trim().replace(/\/+$/, '') };

interface Meta { title: string; description: string; type?: string; noindex?: boolean }

const pages: Record<string, Meta> = {
  '/': { title: 'PBLC:RP | Emergency Response: Liberty County roleplay community', description: 'PBLC:RP is an Emergency Response: Liberty County roleplay community on Roblox with organised departments, accountable staff and clear regulations.' },
  '/server': { title: 'Server | PBLC:RP', description: 'What the PBLC:RP server focuses on, from presidential scenes and border operations to lockdowns and car meets, with the latest server news.' },
  '/departments': { title: 'Departments | PBLC:RP', description: 'PBLC: Federal Protective Services, the United States Marine Corps and the Department of Homeland Security: representatives, divisions and Discord servers.' },
  '/teams': { title: 'Teams | PBLC:RP', description: 'The directory of internal teams that maintain PBLC:RP, with responsibilities, requirements, leadership and recruitment status.' },
  '/news': { title: 'News | PBLC:RP', description: 'News and announcements from PBLC:RP.' },
  '/media': { title: 'Media | PBLC:RP', description: 'Screenshots and video from the PBLC:RP community.' },
  '/rules': { title: 'Rules and regulations | PBLC:RP', description: 'The PBLC:RP Discord Regulations, In-Game Regulations and Banned Items list, searchable in one place.' },
  '/applications': { title: 'Applications | PBLC:RP', description: 'Apply to the PBLC:RP Staff Team, see which internal teams are recruiting and check the requirements.' },
  '/contact': { title: 'Contact | PBLC:RP', description: 'How to reach PBLC:RP for support, partnerships, departments and applications.' },
};

export function getMeta(path: string): Meta {
  const key = path.replace(/\/+$/, '') || '/';
  if (pages[key]) return pages[key];
  const article = key.startsWith('/news/') ? getArticle(key.slice(6)) : undefined;
  if (article) return { title: `${article.title} | PBLC:RP`, description: article.summary, type: 'article', noindex: article.demo };
  return { title: 'Page not found | PBLC:RP', description: 'This page does not exist.', noindex: true };
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export function metaTags(path: string): string {
  const m = getMeta(path);
  const tags = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<meta property="og:site_name" content="PBLC:RP" />`,
    `<meta property="og:type" content="${m.type ?? 'website'}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:image" content="${site.url}${asset('images/share.jpg')}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  if (m.noindex) tags.push('<meta name="robots" content="noindex" />');
  if (site.url && !m.noindex) tags.push(`<link rel="canonical" href="${site.url}${path}" />`, `<meta property="og:url" content="${site.url}${path}" />`);
  return tags.join('\n    ');
}
