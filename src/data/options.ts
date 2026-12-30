import type { MediaCategory, NewsCategory, RecruitmentStatus } from './types';

/** Fixed lists shared by the site and the admin panel. */
export const statusLabels: Record<RecruitmentStatus, string> = {
  open: 'Open', exceptions: 'Closed, exceptions may be considered', closed: 'Closed', unknown: 'Not published',
};
export const newsCategories: NewsCategory[] = [
  'Community News', 'Server News', 'Department Updates', 'Staff Announcements', 'Recruitment', 'Events', 'Development Updates',
];
export const mediaCategories: MediaCategory[] = [
  'Community Screenshots', 'Department Operations', 'Military Operations', 'Police Operations', 'Fire & Rescue', 'Community Events', 'Promotional Videos',
];
