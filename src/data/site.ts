import { content } from './content';

export const site = { name: 'PBLC:RP', ...content.site };

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/#about' },
  { label: 'Server', to: '/server' },
  { label: 'Departments', to: '/departments' },
  { label: 'Teams', to: '/teams' },
  { label: 'News', to: '/news' },
  { label: 'Media', to: '/media' },
  { label: 'Rules', to: '/rules' },
  { label: 'Applications', to: '/applications' },
] as const;
