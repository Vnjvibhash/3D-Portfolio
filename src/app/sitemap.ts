import type { MetadataRoute } from 'next';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { getSiteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  return [
    {
      url: siteUrl,
      lastModified: '2026-12-25',
      changeFrequency: 'weekly',
      priority: 1,
      images: [
        `${siteUrl}/opengraph-image`,
        `${siteUrl}${PORTFOLIO_DATA.identity.avatarPath}`,
      ],
    },
  ];
}
