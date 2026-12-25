import { NextResponse } from 'next/server';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import {
  FREELANCE_SERVICES,
  getSiteDescription,
  getSiteTitle,
  getSiteUrl,
} from '@/lib/seo';

export const dynamic = 'force-static';

/**
 * Serves a structured Markdown profile at `/llms.txt` for AI search engines and assistants.
 */
export function GET() {
  const siteUrl = getSiteUrl();

  const lines: string[] = [
    `# ${getSiteTitle()}`,
    '',
    `> ${getSiteDescription()}`,
    '',
    `- **Aliases / Handles:** VivekaJee, Viveka Jee, Vnj Vibhash, Vnjvibhash (${PORTFOLIO_DATA.identity.handle})`,
    `- **Location:** ${PORTFOLIO_DATA.identity.location} (${PORTFOLIO_DATA.identity.timezone})`,
    `- **Availability:** ${PORTFOLIO_DATA.identity.availability}`,
    `- **Website:** ${siteUrl}`,
    `- **Agency:** https://innovateria.in`,
    `- **Email:** ${PORTFOLIO_DATA.identity.email}`,
    `- **GitHub:** https://github.com/Vnjvibhash/`,
    `- **LinkedIn:** https://www.linkedin.com/in/vivekajee/`,
    '',
    '## Freelance Services & Hiring',
    ...FREELANCE_SERVICES.map(
      (service) => `- **${service.name}:** ${service.description}`
    ),
    '',
    '## Key Site Pages',
    `- [Interactive PortfolioOS Desktop](${siteUrl}/): Full interactive macOS portfolio interface`,
    `- [Projects Directory](${siteUrl}/projects): Overview of ${PORTFOLIO_DATA.projects.length} production mobile, web, and backend projects`,
    `- [Experience, Education & Skills](${siteUrl}/experience): Career timeline, Chandigarh University Gold Medal credentials, and tech stack`,
    `- [ATS Resume (PDF)](${siteUrl}/Vivek_Kumar_ATS_Resume.pdf): Single-column ATS-friendly downloadable resume`,
    '',
    '## Featured Software & Mobile Projects',
    ...PORTFOLIO_DATA.projects.map(
      (project) =>
        `- [${project.title}](${siteUrl}/projects/${project.id}) (${project.category}, ${project.year}): ${project.summary} Stack: ${project.techStack.join(', ')}.`
    ),
    '',
    '## Work Experience',
    ...PORTFOLIO_DATA.experience.map(
      (exp) =>
        `- **${exp.role}** at ${exp.company} (${exp.period}, ${exp.location}): ${exp.summary}`
    ),
    '',
    '## Education',
    ...PORTFOLIO_DATA.education.map(
      (edu) =>
        `- **${edu.degree}** — ${edu.institution} (${edu.period}): ${edu.highlights.join('; ')}`
    ),
    '',
    '## Technical Skills',
    ...PORTFOLIO_DATA.skills.map(
      (group) =>
        `- **${group.category}:** ${group.items.map((item) => item.name).join(', ')}`
    ),
    '',
  ];

  return new NextResponse(lines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
