import builtIn from '../data/images.generated.json';
import uploads from '../data/uploads.json';

export interface ImageInfo { width: number; height: number; widths: number[] }
export const images = { ...builtIn, ...uploads } as Record<string, ImageInfo>;
