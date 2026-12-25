import { PORTFOLIO_DATA } from '@/data/portfolio';

/**
 * Resolves the canonical production base URL for metadata, sitemaps,
 * Open Graph tags, and Schema.org structured data.
 */
export function getSiteUrl(): string {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined) ??
    PORTFOLIO_DATA.identity.website;

  const trimmed = configured.trim().replace(/\/+$/, '');
  try {
    return new URL(trimmed).toString().replace(/\/+$/, '');
  } catch {
    return PORTFOLIO_DATA.identity.website;
  }
}

/**
 * Collects deduplicated SEO keywords from identity, core capabilities, and skills.
 */
export function getSeoKeywords(): string[] {
  const skillNames = PORTFOLIO_DATA.skills.flatMap((group) =>
    group.items.map((item) => item.name)
  );
  const projectTags = PORTFOLIO_DATA.projects.flatMap((project) => project.techStack);

  const rawKeywords = [
    PORTFOLIO_DATA.identity.fullName,
    PORTFOLIO_DATA.identity.handle.replace(/^@/, ''),
    'Innovateria',
    'Software Developer Portfolio',
    'Mobile App Developer',
    'Backend Architect',
    'Full-Stack Developer',
    'Next.js Portfolio',
    'macOS Liquid Glass Portfolio',
    PORTFOLIO_DATA.identity.location,
    ...skillNames,
    ...projectTags,
  ];

  const seen = new Set<string>();
  const unique: string[] = [];

  for (const keyword of rawKeywords) {
    const normalized = keyword.trim();
    const key = normalized.toLowerCase();
    if (!normalized || seen.has(key)) continue;
    seen.add(key);
    unique.push(normalized);
  }

  return unique;
}

/**
 * Generates a Schema.org JSON-LD graph describing the website, profile page,
 * person credentials, and shipped software projects.
 */
export function buildPortfolioJsonLd(siteUrl: string) {
  const personId = `${siteUrl}/#person`;
  const websiteId = `${siteUrl}/#website`;
  const profilePageId = `${siteUrl}/#profilepage`;
  const projectsId = `${siteUrl}/#projects`;

  const socialUrls = Array.from(
    new Set(
      PORTFOLIO_DATA.socials
        .map((s) => s.url)
        .filter((url) => url.startsWith('https://') || url.startsWith('http://'))
    )
  );

  const knowsAbout = Array.from(
    new Set(
      PORTFOLIO_DATA.skills.flatMap((group) => group.items.map((item) => item.name))
    )
  );

  const currentEmployers = Array.from(
    new Set(
      PORTFOLIO_DATA.experience
        .filter((exp) => exp.period.toLowerCase().includes('present'))
        .map((exp) => exp.company)
    )
  );

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: siteUrl,
        name: `${PORTFOLIO_DATA.identity.fullName} — macOS Liquid Glass Portfolio`,
        description: `${PORTFOLIO_DATA.identity.role}. ${PORTFOLIO_DATA.identity.tagline}`,
        inLanguage: 'en-US',
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': profilePageId,
        url: siteUrl,
        name: `${PORTFOLIO_DATA.identity.fullName} (${PORTFOLIO_DATA.identity.handle}) — Portfolio`,
        description: PORTFOLIO_DATA.identity.tagline,
        isPartOf: { '@id': websiteId },
        about: { '@id': personId },
        mainEntity: { '@id': personId },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: PORTFOLIO_DATA.identity.fullName,
        alternateName: PORTFOLIO_DATA.identity.handle,
        url: siteUrl,
        image: `${siteUrl}${PORTFOLIO_DATA.identity.avatarPath}`,
        email: `mailto:${PORTFOLIO_DATA.identity.email}`,
        telephone: PORTFOLIO_DATA.identity.phone,
        jobTitle: PORTFOLIO_DATA.identity.role,
        description: PORTFOLIO_DATA.identity.bio.join(' '),
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Bengaluru',
          addressRegion: 'Karnataka',
          addressCountry: 'IN',
        },
        sameAs: socialUrls,
        knowsAbout,
        alumniOf: PORTFOLIO_DATA.education.map((edu) => ({
          '@type': 'EducationalOrganization',
          name: edu.institution,
        })),
        worksFor: currentEmployers.map((company) => ({
          '@type': 'Organization',
          name: company,
        })),
        award: [
          'Academic Gold Medalist, Chandigarh University (2022–23)',
          '1st Runner-Up, Rajasthan IT Day Hackathon (2023)',
        ],
      },
      {
        '@type': 'ItemList',
        '@id': projectsId,
        name: `${PORTFOLIO_DATA.identity.fullName} — Featured Software & Mobile Projects`,
        numberOfItems: PORTFOLIO_DATA.projects.length,
        itemListElement: PORTFOLIO_DATA.projects.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'SoftwareApplication',
            name: project.title,
            description: project.summary,
            applicationCategory: project.category,
            operatingSystem:
              project.category === 'Android Native'
                ? 'Android'
                : project.category === 'Flutter & Mobile'
                  ? 'Android, iOS'
                  : 'Web',
            url: project.liveUrl || project.repoUrl || siteUrl,
            author: { '@id': personId },
            keywords: project.techStack.join(', '),
          },
        })),
      },
    ],
  };
}
