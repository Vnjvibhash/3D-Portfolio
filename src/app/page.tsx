import Link from 'next/link';
import { DesktopShell } from '@/components/Desktop/DesktopShell';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import {
  FREELANCE_SERVICES,
  buildPortfolioJsonLd,
  getSiteUrl,
  serializeJsonLd,
} from '@/lib/seo';

export default function HomePage() {
  const siteUrl = getSiteUrl();
  const jsonLd = buildPortfolioJsonLd(siteUrl);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <header className="sr-only">
        <h1>
          {PORTFOLIO_DATA.identity.fullName} (VivekaJee · Vnjvibhash) — Freelance
          Software, Mobile &amp; Web Developer
        </h1>
        <p>
          Hire Vivek Kumar (also known as VivekaJee, Viveka Jee, Vnj Vibhash, and
          Vnjvibhash) as a freelance mobile app developer, Next.js full-stack
          developer, and backend architect. {PORTFOLIO_DATA.identity.tagline}
        </p>
        <p>
          Services: {FREELANCE_SERVICES.map((s) => s.name).join('; ')}. Based in{' '}
          {PORTFOLIO_DATA.identity.location} ({PORTFOLIO_DATA.identity.availability}).
        </p>

        <nav aria-label="Portfolio sections">
          <ul>
            <li>
              <Link href="/projects">
                All Projects ({PORTFOLIO_DATA.projects.length})
              </Link>
            </li>
            <li>
              <Link href="/experience">Experience, Education &amp; Skills</Link>
            </li>
            {PORTFOLIO_DATA.projects.map((project) => (
              <li key={project.id}>
                <Link href={`/projects/${project.id}`}>
                  {project.title} — {project.subtitle}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Social and External Profiles">
          <ul>
            {PORTFOLIO_DATA.socials
              .filter((s) => s.url.startsWith('http'))
              .map((social) => (
                <li key={social.label}>
                  <a href={social.url} rel="noopener noreferrer">
                    {social.label}: {social.handle}
                  </a>
                </li>
              ))}
          </ul>
        </nav>
      </header>

      <DesktopShell />

      <noscript>
        <div
          style={{
            maxWidth: '900px',
            margin: '0 auto',
            padding: '2rem 1.5rem',
            color: '#f8fafc',
            backgroundColor: '#09090d',
            fontFamily: 'system-ui, sans-serif',
            lineHeight: 1.6,
          }}
        >
          <section>
            <h2>
              {PORTFOLIO_DATA.identity.fullName} — VivekaJee · Viveka Jee · Vnj Vibhash
              (Vnjvibhash)
            </h2>
            <p>{PORTFOLIO_DATA.identity.role}</p>
            <p>{PORTFOLIO_DATA.identity.tagline}</p>
            {PORTFOLIO_DATA.identity.bio.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
            <p>
              <strong>Freelance Software, Mobile &amp; Web Developer</strong> —{' '}
              {PORTFOLIO_DATA.identity.availability}. Contact:{' '}
              <a href={`mailto:${PORTFOLIO_DATA.identity.email}`}>
                {PORTFOLIO_DATA.identity.email}
              </a>
            </p>
            <p>
              <Link href="/projects">Browse All Projects</Link> ·{' '}
              <Link href="/experience">View Experience &amp; Skills</Link>
            </p>
          </section>

          <section>
            <h2>Experience</h2>
            <ul>
              {PORTFOLIO_DATA.experience.map((exp) => (
                <li key={exp.id}>
                  <strong>{exp.role}</strong> at {exp.company} ({exp.period}) —{' '}
                  {exp.location}. {exp.summary}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2>Featured Projects</h2>
            <ul>
              {PORTFOLIO_DATA.projects.map((project) => (
                <li key={project.id}>
                  <Link href={`/projects/${project.id}`}>
                    <strong>{project.title}</strong>
                  </Link>{' '}
                  ({project.category}, {project.year}): {project.summary}{' '}
                  {(project.liveUrl || project.repoUrl) && (
                    <a
                      href={project.liveUrl || project.repoUrl}
                      rel="noopener noreferrer"
                    >
                      Live / Repo
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2>Education</h2>
            <ul>
              {PORTFOLIO_DATA.education.map((edu) => (
                <li key={edu.degree}>
                  <strong>{edu.degree}</strong> — {edu.institution} ({edu.period})
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2>Skills</h2>
            <ul>
              {PORTFOLIO_DATA.skills.map((group) => (
                <li key={group.id}>
                  <strong>{group.category}:</strong>{' '}
                  {group.items.map((item) => item.name).join(', ')}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </noscript>
    </>
  );
}
