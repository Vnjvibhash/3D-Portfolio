import { PORTFOLIO_DATA } from '@/data/portfolio';
import type { PortfolioProject } from '@/types/os';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export const BRAND_ALIASES = [
  'Vivek Kumar',
  'VivekaJee',
  'Viveka Jee',
  'Vnj Vibhash',
  'Vnjvibhash',
] as const;

/**
 * Returns the primary website title describing Vivek's name, primary alias, and role.
 */
export function getSiteTitle(): string {
  return `${PORTFOLIO_DATA.identity.fullName} (VivekaJee) — ${PORTFOLIO_DATA.identity.role}`;
}

/**
 * Returns the primary meta description covering brand aliases and engineering work.
 */
export function getSiteDescription(): string {
  return 'Official portfolio of Vivek Kumar (VivekaJee, Viveka Jee, Vnj Vibhash / Vnjvibhash) — designing next-gen mobile apps, web platforms & scalable backends.';
}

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
 * Collects clean, deduplicated SEO keywords focused on Vivek's roles and tech stack.
 */
export function getSeoKeywords(): string[] {
  const rawKeywords = [
    ...BRAND_ALIASES,
    'vivekajee',
    'vnjvibhash',
    'Innovateria',
    'Software Developer',
    'Mobile App Developer',
    'Backend Architect',
    'Full-Stack Developer',
    'Flutter Developer',
    'Next.js Developer',
    'React Developer',
    'Node.js Developer',
    'Android Kotlin Developer',
    'Java Developer',
    'TypeScript',
    'Firebase',
    'Laravel',
    'REST APIs',
    'Bengaluru India',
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
 * Escapes `<` characters when serializing JSON-LD into a script element.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function getSocialUrls(): string[] {
  return Array.from(
    new Set(
      PORTFOLIO_DATA.socials
        .map((s) => s.url)
        .filter((url) => url.startsWith('https://') || url.startsWith('http://'))
    )
  );
}

function buildPersonEntity(siteUrl: string) {
  const personId = `${siteUrl}/#person`;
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
    '@type': 'Person',
    '@id': personId,
    name: PORTFOLIO_DATA.identity.fullName,
    alternateName: [...BRAND_ALIASES, PORTFOLIO_DATA.identity.handle],
    url: siteUrl,
    image: `${siteUrl}${PORTFOLIO_DATA.identity.avatarPath}`,
    email: PORTFOLIO_DATA.identity.email,
    telephone: PORTFOLIO_DATA.identity.phone,
    jobTitle: PORTFOLIO_DATA.identity.role,
    description: PORTFOLIO_DATA.identity.bio.join(' '),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bengaluru',
      addressRegion: 'Karnataka',
      addressCountry: 'IN',
    },
    sameAs: getSocialUrls(),
    knowsAbout,
    alumniOf: PORTFOLIO_DATA.education.map((edu) => ({
      '@type': 'EducationalOrganization',
      name: edu.institution,
    })),
    worksFor: currentEmployers.map((company) => ({
      '@type': 'Organization',
      name: company,
    })),
    founder: {
      '@type': 'Organization',
      name: 'Innovateria',
      url: 'https://innovateria.in',
      description:
        'Software agency delivering cross-platform mobile apps, admin portals, and RESTful backend APIs.',
    },
    hasOccupation: PORTFOLIO_DATA.experience.slice(0, 5).map((exp) => ({
      '@type': 'Role',
      roleName: exp.role,
      description: `${exp.role} at ${exp.company} (${exp.period})`,
    })),
    hasCredential: PORTFOLIO_DATA.education.map((edu) => ({
      '@type': 'EducationalOccupationalCredential',
      name: edu.degree,
      recognizedBy: {
        '@type': 'EducationalOrganization',
        name: edu.institution,
      },
    })),
    award: [
      'Academic Gold Medalist, Chandigarh University (2022–23)',
      '1st Runner-Up, Rajasthan IT Day Hackathon (2023)',
    ],
  };
}

function buildSoftwareAppEntity(siteUrl: string, project: PortfolioProject) {
  const sameAs = [project.liveUrl, project.repoUrl].filter(Boolean);

  return {
    '@type': 'SoftwareApplication',
    '@id': `${siteUrl}/projects/${project.id}#app`,
    name: project.title,
    description: project.description,
    applicationCategory: project.category,
    operatingSystem:
      project.category === 'Android Native'
        ? 'Android'
        : project.category === 'Flutter & Mobile'
          ? 'Android, iOS'
          : 'Web',
    url: `${siteUrl}/projects/${project.id}`,
    sameAs: sameAs.length > 0 ? sameAs : undefined,
    dateCreated: project.year,
    author: { '@id': `${siteUrl}/#person` },
    keywords: project.techStack.join(', '),
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };
}

/**
 * Generates Schema.org BreadcrumbList nodes for sub-pages.
 */
export function buildBreadcrumbJsonLd(siteUrl: string, items: BreadcrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.path === '/' ? siteUrl : `${siteUrl}${item.path}`,
    })),
  };
}

/**
 * Generates the Schema.org JSON-LD graph for the root homepage.
 */
export function buildPortfolioJsonLd(siteUrl: string) {
  const personId = `${siteUrl}/#person`;
  const websiteId = `${siteUrl}/#website`;
  const profilePageId = `${siteUrl}/#profilepage`;
  const projectsId = `${siteUrl}/#projects`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: siteUrl,
        name: getSiteTitle(),
        alternateName: [...BRAND_ALIASES],
        description: getSiteDescription(),
        inLanguage: 'en-US',
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': profilePageId,
        url: siteUrl,
        name: getSiteTitle(),
        description: PORTFOLIO_DATA.identity.tagline,
        isPartOf: { '@id': websiteId },
        about: { '@id': personId },
        mainEntity: { '@id': personId },
      },
      buildPersonEntity(siteUrl),
      {
        '@type': 'ItemList',
        '@id': projectsId,
        name: `${PORTFOLIO_DATA.identity.fullName} — Shipped Software & Mobile Projects`,
        numberOfItems: PORTFOLIO_DATA.projects.length,
        itemListElement: PORTFOLIO_DATA.projects.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: buildSoftwareAppEntity(siteUrl, project),
        })),
      },
    ],
  };
}

/**
 * Generates Schema.org JSON-LD for the `/projects` collection page.
 */
export function buildProjectsCollectionJsonLd(siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbJsonLd(siteUrl, [
        { name: 'Home', path: '/' },
        { name: 'Projects', path: '/projects' },
      ]),
      {
        '@type': 'CollectionPage',
        '@id': `${siteUrl}/projects#collection`,
        url: `${siteUrl}/projects`,
        name: `Projects — ${getSiteTitle()}`,
        description: `Portfolio of ${PORTFOLIO_DATA.projects.length} production mobile apps, web platforms, and backend APIs engineered by ${PORTFOLIO_DATA.identity.fullName}.`,
        isPartOf: { '@id': `${siteUrl}/#website` },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: PORTFOLIO_DATA.projects.length,
          itemListElement: PORTFOLIO_DATA.projects.map((project, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            url: `${siteUrl}/projects/${project.id}`,
            item: buildSoftwareAppEntity(siteUrl, project),
          })),
        },
      },
    ],
  };
}

/**
 * Generates Schema.org JSON-LD for an individual project case study route.
 */
export function buildProjectDetailJsonLd(siteUrl: string, project: PortfolioProject) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbJsonLd(siteUrl, [
        { name: 'Home', path: '/' },
        { name: 'Projects', path: '/projects' },
        { name: project.title, path: `/projects/${project.id}` },
      ]),
      {
        '@type': 'WebPage',
        '@id': `${siteUrl}/projects/${project.id}#webpage`,
        url: `${siteUrl}/projects/${project.id}`,
        name: `${project.title} — ${project.subtitle}`,
        description: project.summary,
        isPartOf: { '@id': `${siteUrl}/#website` },
        mainEntity: buildSoftwareAppEntity(siteUrl, project),
      },
    ],
  };
}

/**
 * Generates Schema.org JSON-LD for the `/experience` career & skills page.
 */
export function buildExperienceJsonLd(siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbJsonLd(siteUrl, [
        { name: 'Home', path: '/' },
        { name: 'Experience & Skills', path: '/experience' },
      ]),
      {
        '@type': 'ProfilePage',
        '@id': `${siteUrl}/experience#profile`,
        url: `${siteUrl}/experience`,
        name: `Experience, Education & Skills — ${PORTFOLIO_DATA.identity.fullName}`,
        description: `${PORTFOLIO_DATA.experience.length} career roles across Cogent E Services, Innovateria, Web Digital Mantra, and Connectwings, plus Chandigarh University Computer Science credentials.`,
        isPartOf: { '@id': `${siteUrl}/#website` },
        mainEntity: buildPersonEntity(siteUrl),
      },
    ],
  };
}
