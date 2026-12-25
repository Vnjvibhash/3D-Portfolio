import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PortfolioPageShell } from '@/components/SEO/PortfolioPageShell';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import {
  buildProjectDetailJsonLd,
  getSiteUrl,
  serializeJsonLd,
} from '@/lib/seo';
import styles from '@/app/seo-pages.module.css';

type ProjectPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return PORTFOLIO_DATA.projects.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = PORTFOLIO_DATA.projects.find((item) => item.id === id);

  if (!project) {
    return {
      title: 'Project Not Found',
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.summary,
    keywords: [
      project.title,
      project.category,
      ...project.techStack,
      PORTFOLIO_DATA.identity.fullName,
    ],
    alternates: {
      canonical: `/projects/${project.id}`,
    },
    openGraph: {
      type: 'article',
      url: `/projects/${project.id}`,
      title: `${project.title} — ${project.subtitle} | ${PORTFOLIO_DATA.identity.fullName}`,
      description: project.summary,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} — ${project.subtitle}`,
      description: project.summary,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const projectIndex = PORTFOLIO_DATA.projects.findIndex((item) => item.id === id);

  if (projectIndex === -1) {
    notFound();
  }

  const project = PORTFOLIO_DATA.projects[projectIndex];
  const prevProject =
    PORTFOLIO_DATA.projects[
      (projectIndex - 1 + PORTFOLIO_DATA.projects.length) %
        PORTFOLIO_DATA.projects.length
    ];
  const nextProject =
    PORTFOLIO_DATA.projects[(projectIndex + 1) % PORTFOLIO_DATA.projects.length];

  const siteUrl = getSiteUrl();
  const jsonLd = buildProjectDetailJsonLd(siteUrl, project);

  return (
    <PortfolioPageShell
      activeRoute="projects"
      breadcrumbs={[
        { name: 'Home', href: '/' },
        { name: 'Projects', href: '/projects' },
        { name: project.title },
      ]}
      desktopLaunchHref={`/?app=safari&project=${project.id}`}
      desktopLaunchLabel="Inspect in Desktop Safari"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <article className={styles.heroCard}>
        <span className={styles.eyebrow}>
          {project.category} · {project.status} · {project.year}
        </span>
        <h1 className={styles.heroTitle}>{project.title}</h1>
        <p className={styles.cardSubtitle}>{project.subtitle}</p>
        <p className={styles.heroLead}>{project.description}</p>

        {project.metrics.length > 0 && (
          <div className={styles.metricsRow}>
            {project.metrics.map((metric) => (
              <div key={metric.label} className={styles.metricBox}>
                <span className={styles.metricValue}>{metric.value}</span>
                <span className={styles.metricLabel}>{metric.label}</span>
              </div>
            ))}
          </div>
        )}

        <div className={styles.actionRow}>
          <Link
            href={`/?app=safari&project=${project.id}`}
            className={styles.ctaButton}
          >
            Open Interactive Preview on Desktop
          </Link>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryButton}
            >
              Visit Live Deployment
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryButton}
            >
              View Source on GitHub
            </a>
          )}
        </div>
      </article>

      <div className={styles.grid}>
        <section className={styles.card}>
          <div>
            <h2 className={styles.cardTitle}>Architecture &amp; Design</h2>
            <p className={styles.cardBody}>{project.architecture}</p>
          </div>
          <div className={styles.pillRow}>
            {project.techStack.map((tech) => (
              <span key={tech} className={styles.pill}>
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section className={styles.card}>
          <div>
            <h2 className={styles.cardTitle}>Key Engineering Highlights</h2>
            <ul className={styles.bulletList}>
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <nav className={styles.actionRow} aria-label="Adjacent projects">
        <Link href={`/projects/${prevProject.id}`} className={styles.secondaryButton}>
          ← {prevProject.title}
        </Link>
        <Link href={`/projects/${nextProject.id}`} className={styles.secondaryButton}>
          {nextProject.title} →
        </Link>
      </nav>
    </PortfolioPageShell>
  );
}
