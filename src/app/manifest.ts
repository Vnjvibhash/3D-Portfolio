import type { MetadataRoute } from 'next';
import { PORTFOLIO_DATA } from '@/data/portfolio';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PORTFOLIO_DATA.identity.fullName} — macOS Liquid Glass Portfolio`,
    short_name: PORTFOLIO_DATA.identity.firstName,
    description: `${PORTFOLIO_DATA.identity.role}. ${PORTFOLIO_DATA.identity.tagline}`,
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
