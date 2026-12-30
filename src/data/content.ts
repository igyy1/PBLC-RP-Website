import type { Content } from './types';
import data from './content.json';

/** All editable text, links and settings. Change it in the admin panel (npm run admin) or in content.json. */
export const content = data as unknown as Content;
