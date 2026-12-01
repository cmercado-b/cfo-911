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

export const images = {
  logo: 'cfo-911-logo.png',
  logoWhite: 'cfo-911-logo-white.png',
  hero: 'cfo-911-boardroom.webp',
  charles: 'charles-dargan-cfo-911-founder.webp',
  services: 'interim-cfo-financial-review.webp',
  investors: 'capital-advisory-financial-statements.webp',
  subHero: 'cfo-911-market-data-hero.webp',
};
