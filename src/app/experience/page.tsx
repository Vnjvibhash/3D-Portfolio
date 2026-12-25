import type { Metadata } from 'next';
import Link from 'next/link';
import { PortfolioPageShell } from '@/components/SEO/PortfolioPageShell';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import {
  FREELANCE_SERVICES,
  buildExperienceJsonLd,
  getSiteUrl,
  serializeJsonLd,
} from '@/lib/seo';
import styles from '@/app/seo-pages.module.css';

export const metadata: Metadata = {
  title: 'Freelance Experience, Services & Engineering Skills',
  description: `Hire ${PORTFOLIO_DATA.identity.fullName} (VivekaJee / Vnjvibhash) — Freelance Mobile, Next.js & Backend Developer with experience at Cogent E Services and Innovateria.`,
  keywords: [
    'Freelance Software Developer',
    'Freelance Mobile App Developer India',
    'Freelance Flutter Developer Bengaluru',
    'Freelance Next.js Developer',
    'Vivek Kumar Experience',
    'VivekaJee',
    'Viveka Jee',
    'Vnj Vibhash',
    'Vnjvibhash',
    'Cogent E Services Vivek Kumar',
    'Innovateria Founder',
    'Chandigarh University Gold Medalist',
  ],
  alternates: {
    canonical: '/experience',
  },
  openGraph: {
    type: 'profile',
    url: '/experience',
    title: `Experience & Skills — ${PORTFOLIO_DATA.identity.fullName}`,
    description: `${PORTFOLIO_DATA.experience.length} career milestones, education honors, and core engineering capabilities.`,
  },
  twitter: {
    card: 'summary_large_image',
    title: `Experience & Skills — ${PORTFOLIO_DATA.identity.fullName}`,
    description: `${PORTFOLIO_DATA.experience.length} career milestones, education honors, and core engineering capabilities.`,
  },
};

export default function ExperiencePage() {
  const siteUrl = getSiteUrl();
  const jsonLd = buildExperienceJsonLd(siteUrl);

  return (
    <PortfolioPageShell
      activeRoute="experience"
      breadcrumbs={[{ name: 'Home', href: '/' }, { name: 'Experience & Skills' }]}
      desktopLaunchHref="/?app=about&section=experience"
      desktopLaunchLabel="Open in Desktop About App"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <section className={styles.heroCard}>
        <span className={styles.eyebrow}>
          {PORTFOLIO_DATA.identity.availability}
        </span>
        <h1 className={styles.heroTitle}>
          Experience, Education &amp; Skills — {PORTFOLIO_DATA.identity.fullName}{' '}
          (VivekaJee / Vnjvibhash)
        </h1>
        <p className={styles.heroLead}>
          Known online as <strong>VivekaJee</strong>, <strong>Viveka Jee</strong>,{' '}
          <strong>Vnj Vibhash</strong>, and <strong>Vnjvibhash</strong>.{' '}
          {PORTFOLIO_DATA.identity.bio.join(' ')}
        </p>

        <div className={styles.metricsRow}>
          {PORTFOLIO_DATA.stats.map((stat) => (
            <div key={stat.label} className={styles.metricBox}>
              <span className={styles.metricValue}>{stat.value}</span>
              <span className={styles.metricLabel}>
                {stat.label} · {stat.hint}
              </span>
            </div>
          ))}
        </div>

        <div className={styles.actionRow}>
          <a
            href="/Vivek_Kumar_ATS_Resume.pdf"
            download="Vivek_Kumar_ATS_Resume.pdf"
            className={styles.ctaButton}
          >
            Download ATS Resume (PDF)
          </a>
          <Link href="/?app=about&section=experience" className={styles.secondaryButton}>
            Open Interactive Timeline
          </Link>
          <a
            href={`mailto:${PORTFOLIO_DATA.identity.email}?subject=Freelance%20Project%20Inquiry`}
            className={styles.secondaryButton}
          >
            Hire for Freelance Project
          </a>
          <Link href="/projects" className={styles.secondaryButton}>
            Browse All Projects
          </Link>
        </div>
      </section>

      <h2 className={styles.sectionHeading}>
        Freelance Development Services
      </h2>
      <div className={styles.grid}>
        {FREELANCE_SERVICES.map((service) => (
          <section key={service.name} className={styles.card}>
            <div>
              <h3 className={styles.cardTitle}>{service.name}</h3>
              <p className={styles.cardBody}>{service.description}</p>
            </div>
            <div className={styles.cardFooter}>
              <a
                href={`mailto:${PORTFOLIO_DATA.identity.email}`}
                className={styles.inlineLink}
              >
                Email Inquiry →
              </a>
              <a
                href="https://wa.me/917762974716"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.inlineLink}
              >
                WhatsApp
              </a>
            </div>
          </section>
        ))}
      </div>

      <h2 className={styles.sectionHeading}>
        Work Experience ({PORTFOLIO_DATA.experience.length})
      </h2>
      <div className={styles.timeline}>
        {PORTFOLIO_DATA.experience.map((exp) => (
          <article key={exp.id} className={styles.card}>
            <div>
              <div className={styles.cardMeta}>
                <span>
                  {exp.company} · {exp.type}
                </span>
                <span>
                  {exp.period} · {exp.location}
                </span>
              </div>
              <h3 className={styles.cardTitle}>{exp.role}</h3>
              <p className={styles.cardBody}>{exp.summary}</p>
              {exp.achievements.length > 0 && (
                <ul className={styles.bulletList}>
                  {exp.achievements.map((ach) => (
                    <li key={ach}>{ach}</li>
                  ))}
                </ul>
              )}
            </div>
            <div className={styles.pillRow}>
              {exp.stack.map((tech) => (
                <span key={tech} className={styles.pill}>
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <h2 className={styles.sectionHeading}>Education &amp; Academic Honors</h2>
      <div className={styles.grid}>
        {PORTFOLIO_DATA.education.map((edu) => (
          <article key={edu.degree} className={styles.card}>
            <div>
              <div className={styles.cardMeta}>
                <span>{edu.institution}</span>
                <span>{edu.period}</span>
              </div>
              <h3 className={styles.cardTitle}>{edu.degree}</h3>
              <ul className={styles.bulletList}>
                {edu.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <h2 className={styles.sectionHeading}>Technical Skills</h2>
      <div className={styles.grid}>
        {PORTFOLIO_DATA.skills.map((group) => (
          <section key={group.id} className={styles.card}>
            <div>
              <h3 className={styles.cardTitle}>{group.category}</h3>
              <p className={styles.cardBody}>{group.description}</p>
              <ul className={styles.bulletList}>
                {group.items.map((skill) => (
                  <li key={skill.name}>
                    <strong>{skill.name}</strong> ({skill.years}) — {skill.detail}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </PortfolioPageShell>
  );
}
