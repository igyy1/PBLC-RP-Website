export type RecruitmentStatus = 'open' | 'exceptions' | 'closed' | 'unknown';

export interface Person {
  name: string;
  role: string;
  /** False when the post is vacant. */
  appointed: boolean;
}

export interface Department {
  id: string;
  name: string;
  abbreviation: string;
  description: string;
  representative: string;
  discord: string;
  image: ImageId;
  theme: 'navy' | 'red' | 'silver' | 'slate';
  /** Two-line note shown where recruitment details would go. */
  recruitment: string;
  divisions: { name: string; description: string }[];
}

/** "form" links to `href`; "ticket" links to the Discord server. */
export interface TeamAction { kind: 'form' | 'ticket'; label: string; href: string }

export interface Team {
  id: string;
  name: string;
  short: string;
  summary: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  leadership: Person[];
  status: RecruitmentStatus;
  action: TeamAction;
}

export type NewsCategory =
  | 'Server News' | 'Community News' | 'Department Updates' | 'Staff Announcements'
  | 'Recruitment' | 'Events' | 'Development Updates';

export type ArticleBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'quote'; text: string; cite?: string }
  | { type: 'image'; image: ImageId; alt: string; caption?: string };

export interface Article {
  slug: string;
  title: string;
  summary: string;
  category: NewsCategory;
  /** Department id. The story then also appears on that department's section. */
  department: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  author: string;
  image: ImageId;
  imageAlt: string;
  featured?: boolean;
  /** True marks the article as sample content everywhere it appears. */
  demo: boolean;
  body: ArticleBlock[];
}

export type MediaCategory =
  | 'Community Screenshots' | 'Department Operations' | 'Military Operations'
  | 'Police Operations' | 'Fire & Rescue' | 'Community Events' | 'Promotional Videos';

export interface MediaItem {
  id: string;
  kind: 'image' | 'video';
  image: ImageId;
  /** Path under /public, only for videos. */
  video?: string;
  alt: string;
  caption: string;
  categories: MediaCategory[];
  credit?: string;
  /** Overrides the image's own proportions in the grid. */
  ratio?: number;
  position?: string;
  placeholder: boolean;
  /** Shown in the homepage preview (the first five are used). */
  homepage?: boolean;
}

export interface Regulation {
  id: string;
  number?: number;
  title: string;
  text?: string;
  items?: string[];
}

export interface RegulationSection {
  id: string;
  title: string;
  shortTitle: string;
  introduction: string[];
  rules: Regulation[];
}

/** A key in images.generated.json (built in) or uploads.json (added in the admin panel). */
export type ImageId = string;
/** Percentages from the left and top, used to choose which part of an image survives cropping. */
export interface Focus { x: number; y: number }
export interface HeroSlide { image: ImageId; alt: string; focus: Focus; mobileFocus: Focus; pan: 'in' | 'left' | 'out' | 'right' }
/** `link` is a path on this site ("/rules") or a full https address. Empty hides it. */
export interface LinkedText { title: string; text: string; linkLabel: string; link: string }
export interface ServerFocus { id: string; title: string; text: string; image: ImageId; imageAlt: string }
export interface ContactRoute { id: string; title: string; text: string; via: string; link: string; action: string }

/** Everything the admin panel can change. Stored in content.json. */
export interface Content {
  site: { tagline: string; heroText: string; footerText: string; year: number; url: string; logo: ImageId; links: { discord: string; roblox: string; regulationsChannel: string; codeOfConduct: string } };
  members: { show: boolean; goal: number; lastKnown: number };
  hero: HeroSlide[];
  about: { title: string; image: ImageId; imageAlt: string; imageFocus: Focus; lead: string; points: LinkedText[]; /** Large line between the points and the steps. Empty hides it. */ statement: string; stepsTitle: string; steps: LinkedText[] };
  join: { title: string; text: string; image: ImageId };
  pages: Record<'server' | 'departments' | 'teams' | 'media' | 'rules' | 'applications' | 'contact', string>;
  server: { title: string; focuses: ServerFocus[] };
  departments: Department[];
  iic: { id: string; name: string; short: string; slogan: string; description: string; promise: string; cases: string[]; standards: string[]; leadership: Person[]; membership: string; contact: string };
  teams: Team[];
  staffApplication: { title: string; introduction: string; status: RecruitmentStatus; href: string; requirements: { text: string; linkLabel: string; link: string }[]; additional: { title: string; text: string }[] };
  regulations: RegulationSection[];
  contactRoutes: ContactRoute[];
  articles: Article[];
  gallery: MediaItem[];
}
