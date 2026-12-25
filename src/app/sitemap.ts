import type { MetadataRoute } from 'next';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { getSiteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = '2026-12-25';

  const projectRoutes: MetadataRoute.Sitemap = PORTFOLIO_DATA.projects.map((project) => ({
    url: `${siteUrl}/projects/${project.id}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: project.featured ? 0.85 : 0.75,
  }));

  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
      images: [
        `${siteUrl}/opengraph-image`,
        `${siteUrl}${PORTFOLIO_DATA.identity.avatarPath}`,
      ],
    },
    {
      url: `${siteUrl}/projects`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
      images: [`${siteUrl}/opengraph-image`],
    },
    {
      url: `${siteUrl}/experience`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...projectRoutes,
  ];
}
