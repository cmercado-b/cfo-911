import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { u } from '../data/site';

/**
 * Returns the public URL of an image in /public/images if the file exists,
 * otherwise undefined so the component can render its quiet fallback.
 * Drop the client's files into public/images with these exact names.
 */
export function img(name: string): string | undefined {
  return existsSync(join(process.cwd(), 'public', 'images', name)) ? u('/images/' + name) : undefined;
}

// Sources (Unsplash License: free to use, no attribution required):
//   boardroom      photo-1431540015161-0bf868a2d407
//   services       photo-1763038311036-6d18805537e5
//   investors      photo-1554224155-6726b3ff858f
//   sub-page hero  photo-1560221328-12fe60f83ab8
// Logo and Charles's headshot come from the client's site (www.cfo-911.com);
// the white logo is a recolour of it. Replace with high-res originals when the client sends them.
export const images = {
  logo: 'cfo-911-logo.png',
  logoWhite: 'cfo-911-logo-white.png',
  hero: 'cfo-911-boardroom.webp',
  charles: 'charles-dargan-cfo-911-founder.webp',
  services: 'interim-cfo-financial-review.webp',
  investors: 'capital-advisory-financial-statements.webp',
  subHero: 'cfo-911-market-data-hero.webp',
};
