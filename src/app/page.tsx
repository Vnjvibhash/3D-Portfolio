import { DesktopShell } from '@/components/Desktop/DesktopShell';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { buildPortfolioJsonLd, getSiteUrl } from '@/lib/seo';

export default function HomePage() {
  const siteUrl = getSiteUrl();
  const jsonLd = buildPortfolioJsonLd(siteUrl);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <header className="sr-only">
        <h1>
          {PORTFOLIO_DATA.identity.fullName} — {PORTFOLIO_DATA.identity.role}
        </h1>
        <p>{PORTFOLIO_DATA.identity.tagline}</p>
        <p>
          Based in {PORTFOLIO_DATA.identity.location}.{' '}
          {PORTFOLIO_DATA.identity.availability}.
        </p>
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
              {PORTFOLIO_DATA.identity.fullName} ({PORTFOLIO_DATA.identity.handle})
            </h2>
            <p>{PORTFOLIO_DATA.identity.role}</p>
            <p>{PORTFOLIO_DATA.identity.tagline}</p>
            {PORTFOLIO_DATA.identity.bio.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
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
                  <strong>{project.title}</strong> ({project.category}, {project.year}):{' '}
                  {project.summary}{' '}
                  {(project.liveUrl || project.repoUrl) && (
                    <a
                      href={project.liveUrl || project.repoUrl}
                      rel="noopener noreferrer"
                    >
                      View Project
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
