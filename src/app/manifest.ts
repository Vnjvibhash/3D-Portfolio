import type { MetadataRoute } from 'next';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { getSiteDescription, getSiteTitle } from '@/lib/seo';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: getSiteTitle(),
    short_name: PORTFOLIO_DATA.identity.firstName,
    description: getSiteDescription(),
    start_url: '/',
    display: 'standalone',
    background_color: '#09090d',
    theme_color: '#e11d48',
    categories: ['portfolio', 'technology', 'software'],
    icons: [
      {
        src: PORTFOLIO_DATA.identity.avatarPath,
        sizes: 'any',
        type: 'image/jpeg',
      },
    ],
  };
}
