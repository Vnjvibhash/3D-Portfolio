import type { Metadata } from 'next';
import Link from 'next/link';
import { PortfolioPageShell } from '@/components/SEO/PortfolioPageShell';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import {
  buildProjectsCollectionJsonLd,
  getSiteUrl,
  serializeJsonLd,
} from '@/lib/seo';
import styles from '@/app/seo-pages.module.css';

export const metadata: Metadata = {
  title: 'Projects — Flutter, Next.js, Android & Backend Engineering',
  description: `Explore ${PORTFOLIO_DATA.projects.length} production mobile apps, Next.js and React platforms, and Node.js backend systems engineered by ${PORTFOLIO_DATA.identity.fullName}.`,
  keywords: [
    'Vivek Kumar Projects',
    'VivekaJee',
    'Viveka Jee',
    'Vnj Vibhash',
    'Vnjvibhash',
    'Flutter E-Commerce App',
    'Android Status Saver',
    'Innovateria',
    'Next.js Portfolio Projects',
    'Node.js REST API',
  ],
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    type: 'website',
    url: '/projects',
    title: `Projects — ${PORTFOLIO_DATA.identity.fullName}`,
    description: `${PORTFOLIO_DATA.projects.length} shipped mobile applications, web dashboards, and scalable backend APIs.`,
  },
  twitter: {
    card: 'summary_large_image',
    title: `Projects — ${PORTFOLIO_DATA.identity.fullName}`,
    description: `${PORTFOLIO_DATA.projects.length} shipped mobile applications, web dashboards, and scalable backend APIs.`,
  },
};

export default function ProjectsPage() {
  const siteUrl = getSiteUrl();
  const jsonLd = buildProjectsCollectionJsonLd(siteUrl);

  return (
    <PortfolioPageShell
      activeRoute="projects"
      breadcrumbs={[{ name: 'Home', href: '/' }, { name: 'Projects' }]}
      desktopLaunchHref="/?app=finder&folder=all"
      desktopLaunchLabel="Open Projects in Desktop Finder"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <section className={styles.heroCard}>
        <span className={styles.eyebrow}>
          {PORTFOLIO_DATA.projects.length} Shipped Applications
        </span>
        <h1 className={styles.heroTitle}>
          Mobile, Web &amp; Backend Projects by {PORTFOLIO_DATA.identity.fullName}{' '}
          (VivekaJee)
        </h1>
        <p className={styles.heroLead}>
          Portfolio of Vivek Kumar (VivekaJee, Viveka Jee, Vnj Vibhash, Vnjvibhash):
          production cross-platform apps in Flutter and Dart, native Android releases in
          Kotlin and Java, web admin portals, and RESTful backend APIs built for
          real-world scale.
        </p>
        <div className={styles.actionRow}>
          <Link href="/?app=finder&folder=all" className={styles.ctaButton}>
            Launch Interactive PortfolioOS
          </Link>
          <Link href="/experience" className={styles.secondaryButton}>
            View Career &amp; Skills
          </Link>
        </div>
      </section>

      <h2 className={styles.sectionHeading}>All Portfolio Case Studies</h2>

      <div className={styles.grid}>
        {PORTFOLIO_DATA.projects.map((project) => (
          <article key={project.id} className={styles.card}>
            <div>
              <div className={styles.cardMeta}>
                <span>{project.category}</span>
                <span>
                  {project.status} · {project.year}
                </span>
              </div>
              <h3 className={styles.cardTitle}>
                <Link href={`/projects/${project.id}`}>{project.title}</Link>
              </h3>
              <p className={styles.cardSubtitle}>{project.subtitle}</p>
              <p className={styles.cardBody}>{project.summary}</p>
            </div>

            <div className={styles.pillRow}>
              {project.techStack.slice(0, 5).map((tech) => (
                <span key={tech} className={styles.pill}>
                  {tech}
                </span>
              ))}
            </div>

            <div className={styles.cardFooter}>
              <Link href={`/projects/${project.id}`} className={styles.inlineLink}>
                Read Case Study →
              </Link>
              <Link
                href={`/?app=safari&project=${project.id}`}
                className={styles.inlineLink}
              >
                Open in Safari
              </Link>
            </div>
          </article>
        ))}
      </div>
    </PortfolioPageShell>
  );
}
