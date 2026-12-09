// Every image on the site, registered once: the file, what it shows (alt text, written once so it
// never drifts), and where it came from. Pages use <Photo photo={photos.x} />, which serves
// responsive AVIF/WebP. Files live in src/assets/img/<page>/; nothing links to originals.
//
// source:
//   { kind: 'ai', prompt: 'images/prompts/<file>.txt', tool: '<generator>', date }
//   { kind: 'stock', url, license: 'Pexels' | 'Unsplash' | 'Adobe Stock #123' }
//   { kind: 'client', from: '<who supplied it>', date }
//   { kind: 'placeholder' }  ← the build warns until these are replaced
import type { ImageMetadata } from 'astro';
import placeholderWide from '../assets/img/placeholder/placeholder-wide.jpg';
import placeholderPortrait from '../assets/img/placeholder/placeholder-portrait.jpg';

type Source =
  | { kind: 'ai'; prompt: string; tool: string; date: string }
  | { kind: 'stock'; url: string; license: string }
  | { kind: 'client'; from: string; date: string }
  | { kind: 'placeholder' };

export interface Photo {
  src: ImageMetadata;
  alt: string;
  source: Source;
  /** CSS object-position, to keep the subject in frame when cropped, e.g. '70% 40%' */
  pos?: string;
}

export const photos = {
  heroPlaceholder: {
    src: placeholderWide,
    alt: 'Placeholder image',
    source: { kind: 'placeholder' },
  },
  portraitPlaceholder: {
    src: placeholderPortrait,
    alt: 'Placeholder image',
    source: { kind: 'placeholder' },
  },
} satisfies Record<string, Photo>;
