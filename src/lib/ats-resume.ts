import { PORTFOLIO_DATA } from '@/data/portfolio';

export interface AtsResumeData {
  fullName: string;
  headline: string;
  contactLine: string;
  linksLine: string;
  summary: string[];
  skillCategories: { category: string; skills: string }[];
  experience: {
    id: string;
    role: string;
    company: string;
    location: string;
    period: string;
    bullets: string[];
    stack: string;
  }[];
  projects: {
    id: string;
    title: string;
    category: string;
    year: string;
    summary: string;
    stack: string;
    url: string;
  }[];
  education: {
    degree: string;
    institution: string;
    period: string;
    highlights: string[];
  }[];
}

const SELECTED_ATS_PROJECT_IDS = new Set([
  'ai-call-assistant',
  'ed-world',
  'shubh-nimantran',
  'print-hub',
  'shop-orbit',
  'whatsapp-status-saver',
  'emi-calculator-loanlens',
  'innovateria-admin',
  'innovateria-server',
  'buddy-expense',
  'idvault',
  'django-auth-api',
]);

/**
 * Normalizes Unicode typography into clean ASCII text compatible with WinAnsi PDF fonts
 * and universal ATS resume parsers.
 */
function toAtsPlainText(input: string): string {
  return input
    .replace(/[\u2014\u2013]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u00B7\u2022]/g, '|')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Builds single-column, ATS-structured resume data sourced from PORTFOLIO_DATA.
 */
export function buildAtsResumeData(): AtsResumeData {
  const { identity, experience, projects, skills, education } = PORTFOLIO_DATA;

  const curatedProjects = projects
    .filter((p) => p.featured || SELECTED_ATS_PROJECT_IDS.has(p.id))
    .slice(0, 12);

  return {
    fullName: toAtsPlainText(identity.fullName),
    headline: toAtsPlainText(
      'Software Developer & Mobile / Backend Architect | Freelance & Remote Ready'
    ),
    contactLine: toAtsPlainText(
      `${identity.location} | ${identity.phone} | ${identity.email}`
    ),
    linksLine: toAtsPlainText(
      `Portfolio: ${identity.website} | GitHub: github.com/Vnjvibhash | LinkedIn: linkedin.com/in/vivekajee`
    ),
    summary: [
      toAtsPlainText(identity.bio[0]),
      toAtsPlainText(`${identity.bio[1]} ${identity.bio[2]}`),
    ],
    skillCategories: skills.map((group) => ({
      category: toAtsPlainText(group.category),
      skills: toAtsPlainText(group.items.map((item) => item.name).join(', ')),
    })),
    experience: experience.map((exp) => ({
      id: exp.id,
      role: toAtsPlainText(exp.role),
      company: toAtsPlainText(exp.company),
      location: toAtsPlainText(exp.location),
      period: toAtsPlainText(exp.period),
      bullets: (exp.achievements.length > 0 ? exp.achievements : [exp.summary]).map(
        toAtsPlainText
      ),
      stack: toAtsPlainText(exp.stack.join(', ')),
    })),
    projects: curatedProjects.map((proj) => ({
      id: proj.id,
      title: toAtsPlainText(proj.title),
      category: toAtsPlainText(proj.category),
      year: toAtsPlainText(proj.year),
      summary: toAtsPlainText(proj.summary),
      stack: toAtsPlainText(proj.techStack.join(', ')),
      url: toAtsPlainText(proj.liveUrl || proj.repoUrl),
    })),
    education: education.map((edu) => ({
      degree: toAtsPlainText(edu.degree),
      institution: toAtsPlainText(edu.institution),
      period: toAtsPlainText(edu.period),
      highlights: edu.highlights.map(toAtsPlainText),
    })),
  };
}

/**
 * Generates plain-text `.txt` ATS resume format.
 */
export function buildAtsResumeText(): string {
  const data = buildAtsResumeData();
  const lines: string[] = [
    data.fullName.toUpperCase(),
    data.headline,
    data.contactLine,
    data.linksLine,
    '',
    'PROFESSIONAL SUMMARY',
    '--------------------',
    ...data.summary,
    '',
    'TECHNICAL SKILLS',
    '----------------',
    ...data.skillCategories.map((cat) => `${cat.category}: ${cat.skills}`),
    '',
    'WORK EXPERIENCE',
    '---------------',
    ...data.experience.flatMap((exp) => [
      `${exp.role} | ${exp.company} | ${exp.location} | ${exp.period}`,
      ...exp.bullets.map((b) => `- ${b}`),
      `Technologies: ${exp.stack}`,
      '',
    ]),
    'KEY PROJECTS',
    '------------',
    ...data.projects.flatMap((proj) => [
      `${proj.title} (${proj.category}, ${proj.year}) - ${proj.url}`,
      `- ${proj.summary} Tech Stack: ${proj.stack}`,
    ]),
    '',
    'EDUCATION & HONORS',
    '------------------',
    ...data.education.flatMap((edu) => [
      `${edu.degree} | ${edu.institution} | ${edu.period}`,
      ...edu.highlights.map((h) => `- ${h}`),
      '',
    ]),
  ];

  return `${lines.join('\n').trim()}\n`;
}

const CHAR_WIDTH_FACTORS: Record<string, number> = {
  i: 0.24,
  l: 0.24,
  I: 0.28,
  j: 0.26,
  t: 0.3,
  f: 0.3,
  r: 0.35,
  ' ': 0.28,
  '.': 0.28,
  ',': 0.28,
  ':': 0.28,
  ';': 0.28,
  '|': 0.28,
  '-': 0.34,
  '/': 0.3,
  '(': 0.34,
  ')': 0.34,
  m: 0.84,
  w: 0.74,
  M: 0.84,
  W: 0.94,
  G: 0.76,
  O: 0.76,
  Q: 0.76,
  D: 0.72,
  H: 0.72,
  N: 0.72,
  R: 0.72,
  B: 0.68,
  C: 0.7,
  A: 0.68,
  K: 0.68,
  P: 0.66,
  S: 0.66,
  U: 0.72,
  V: 0.66,
  X: 0.66,
  Y: 0.66,
  Z: 0.62,
};

function approxWidthPt(text: string, fontSize: number, bold: boolean): number {
  let sum = 0;
  for (const ch of text) {
    sum += CHAR_WIDTH_FACTORS[ch] ?? (ch >= 'A' && ch <= 'Z' ? 0.65 : 0.52);
  }
  return sum * fontSize * (bold ? 1.07 : 1.0);
}

function wrapLines(
  text: string,
  maxWidthPt: number,
  fontSize: number,
  bold: boolean
): string[] {
  const words = text.split(' ').filter(Boolean);
  if (words.length === 0) return [''];

  const result: string[] = [];
  let current = words[0];

  for (let i = 1; i < words.length; i++) {
    const candidate = `${current} ${words[i]}`;
    if (approxWidthPt(candidate, fontSize, bold) <= maxWidthPt) {
      current = candidate;
    } else {
      result.push(current);
      current = words[i];
    }
  }
  result.push(current);
  return result;
}

function escapePdfString(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

/**
 * Generates a real, single-column, selectable vector-text PDF 1.4 binary
 * strictly following ATS-parseable reading order without multi-column tables or images.
 */
export function buildAtsResumePdf(): Uint8Array {
  const data = buildAtsResumeData();

  const pageWidth = 612; // US Letter 8.5in
  const pageHeight = 792; // US Letter 11in
  const marginX = 44;
  const topY = pageHeight - 44;
  const bottomY = 44;
  const contentWidth = pageWidth - marginX * 2;

  const pages: string[][] = [[]];
  let currentPage = pages[0];
  let cursorY = topY;

  const newPage = () => {
    currentPage = [];
    pages.push(currentPage);
    cursorY = topY;
  };

  const ensureSpace = (neededPt: number) => {
    if (cursorY - neededPt < bottomY) {
      newPage();
    }
  };

  const drawTextLine = (
    text: string,
    x: number,
    y: number,
    fontSize: number,
    bold: boolean,
    rgb: [number, number, number] = [0.08, 0.1, 0.15]
  ) => {
    const fontRef = bold ? '/F2' : '/F1';
    currentPage.push(
      `BT ${fontRef} ${fontSize} Tf ${rgb[0]} ${rgb[1]} ${rgb[2]} rg 1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm (${escapePdfString(text)}) Tj ET`
    );
  };

  const drawRule = (y: number, lineWidth = 0.6, gray = 0.78) => {
    currentPage.push(
      `q ${gray} G ${lineWidth} w ${marginX} ${y.toFixed(2)} m ${(pageWidth - marginX).toFixed(2)} ${y.toFixed(2)} l S Q`
    );
  };

  const writeWrapped = (
    text: string,
    options: {
      fontSize?: number;
      lineHeight?: number;
      bold?: boolean;
      indent?: number;
      rgb?: [number, number, number];
      bulletPrefix?: string;
    } = {}
  ) => {
    const fontSize = options.fontSize ?? 9.5;
    const lineHeight = options.lineHeight ?? 13;
    const bold = options.bold ?? false;
    const indent = options.indent ?? 0;
    const rgb = options.rgb ?? [0.12, 0.15, 0.2];
    const prefix = options.bulletPrefix ?? '';

    const fullIndent = indent + (prefix ? 10 : 0);
    const wrapped = wrapLines(text, contentWidth - fullIndent, fontSize, bold);

    for (let idx = 0; idx < wrapped.length; idx++) {
      ensureSpace(lineHeight);
      if (idx === 0 && prefix) {
        drawTextLine(prefix, marginX + indent, cursorY, fontSize, false, rgb);
      }
      drawTextLine(wrapped[idx], marginX + fullIndent, cursorY, fontSize, bold, rgb);
      cursorY -= lineHeight;
    }
  };

  const writeSectionHeading = (heading: string) => {
    ensureSpace(28);
    cursorY -= 6;
    drawTextLine(heading.toUpperCase(), marginX, cursorY, 10.5, true, [0.07, 0.09, 0.14]);
    cursorY -= 4;
    drawRule(cursorY, 0.75, 0.65);
    cursorY -= 12;
  };

  // Document Header (Single-column centered/top-aligned for universal ATS extraction)
  drawTextLine(data.fullName.toUpperCase(), marginX, cursorY, 19, true, [0.05, 0.07, 0.12]);
  cursorY -= 16;
  writeWrapped(data.headline, {
    fontSize: 10,
    lineHeight: 13.5,
    bold: true,
    rgb: [0.22, 0.25, 0.32],
  });
  writeWrapped(data.contactLine, {
    fontSize: 8.8,
    lineHeight: 12,
    rgb: [0.28, 0.32, 0.39],
  });
  writeWrapped(data.linksLine, {
    fontSize: 8.8,
    lineHeight: 12,
    rgb: [0.28, 0.32, 0.39],
  });
  cursorY -= 2;
  drawRule(cursorY, 1.0, 0.2);
  cursorY -= 6;

  // Summary
  writeSectionHeading('Professional Summary');
  for (const para of data.summary) {
    writeWrapped(para, { fontSize: 9.2, lineHeight: 12.6 });
    cursorY -= 3;
  }

  // Technical Skills
  writeSectionHeading('Technical Skills');
  for (const cat of data.skillCategories) {
    writeWrapped(`${cat.category}: ${cat.skills}`, {
      fontSize: 9.1,
      lineHeight: 12.4,
      bulletPrefix: '-',
    });
  }

  // Work Experience
  writeSectionHeading('Work Experience');
  for (const exp of data.experience) {
    ensureSpace(34);
    writeWrapped(`${exp.role} | ${exp.company}`, {
      fontSize: 9.8,
      lineHeight: 13,
      bold: true,
      rgb: [0.06, 0.08, 0.13],
    });
    writeWrapped(`${exp.location} | ${exp.period}`, {
      fontSize: 8.6,
      lineHeight: 11.5,
      rgb: [0.35, 0.39, 0.46],
    });
    for (const bullet of exp.bullets) {
      writeWrapped(bullet, {
        fontSize: 9,
        lineHeight: 12.2,
        indent: 4,
        bulletPrefix: '-',
      });
    }
    writeWrapped(`Stack: ${exp.stack}`, {
      fontSize: 8.6,
      lineHeight: 11.5,
      indent: 14,
      rgb: [0.32, 0.36, 0.43],
    });
    cursorY -= 5;
  }

  // Key Projects
  writeSectionHeading('Selected Software & Mobile Projects');
  for (const proj of data.projects) {
    ensureSpace(28);
    writeWrapped(`${proj.title} (${proj.category}, ${proj.year})`, {
      fontSize: 9.5,
      lineHeight: 12.6,
      bold: true,
      rgb: [0.06, 0.08, 0.13],
    });
    writeWrapped(`${proj.summary} Stack: ${proj.stack}. URL: ${proj.url}`, {
      fontSize: 8.9,
      lineHeight: 12,
      indent: 4,
      bulletPrefix: '-',
    });
    cursorY -= 3;
  }

  // Education
  writeSectionHeading('Education & Honors');
  for (const edu of data.education) {
    ensureSpace(28);
    writeWrapped(`${edu.degree} | ${edu.institution} | ${edu.period}`, {
      fontSize: 9.5,
      lineHeight: 12.6,
      bold: true,
      rgb: [0.06, 0.08, 0.13],
    });
    for (const item of edu.highlights) {
      writeWrapped(item, {
        fontSize: 8.9,
        lineHeight: 12,
        indent: 4,
        bulletPrefix: '-',
      });
    }
    cursorY -= 4;
  }

  // Assemble PDF Objects & Exact Byte XRef Table
  const objects: string[] = [];
  const pageObjectIds: number[] = [];

  // Fixed object IDs: 1=Catalog, 2=Pages, 3=Helvetica, 4=Helvetica-Bold
  objects.push(''); // placeholder 1
  objects.push(''); // placeholder 2
  objects.push(
    '3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n'
  );
  objects.push(
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n'
  );

  for (const pageOps of pages) {
    const streamContent = `${pageOps.join('\n')}\n`;
    const streamByteLen = new TextEncoder().encode(streamContent).length;
    const contentObjId = objects.length + 1;
    const pageObjId = objects.length + 2;
    pageObjectIds.push(pageObjId);

    objects.push(
      `${contentObjId} 0 obj\n<< /Length ${streamByteLen} >>\nstream\n${streamContent}endstream\nendobj\n`
    );
    objects.push(
      `${pageObjId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentObjId} 0 R >>\nendobj\n`
    );
  }

  objects[0] = '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n';
  objects[1] = `2 0 obj\n<< /Type /Pages /Kids [${pageObjectIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageObjectIds.length} >>\nendobj\n`;

  const encoder = new TextEncoder();
  const chunks: Uint8Array[] = [];
  let offset = 0;

  const pushBytes = (bytes: Uint8Array) => {
    chunks.push(bytes);
    offset += bytes.length;
  };

  const pushStr = (s: string) => {
    pushBytes(encoder.encode(s));
  };

  // Standard PDF 1.4 binary header comment bytes
  pushBytes(
    new Uint8Array([
      0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34, 0x0a, 0x25, 0xe2, 0xe3,
      0xcf, 0xd3, 0x0a,
    ])
  );

  const offsets: number[] = [];
  for (const obj of objects) {
    offsets.push(offset);
    pushStr(obj);
  }

  const xrefOffset = offset;
  const xrefLines = [
    `xref\n0 ${objects.length + 1}\n`,
    '0000000000 65535 f \n',
    ...offsets.map((off) => `${String(off).padStart(10, '0')} 00000 n \n`),
    `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`,
  ];
  pushStr(xrefLines.join(''));

  const finalBytes = new Uint8Array(offset);
  let pos = 0;
  for (const chunk of chunks) {
    finalBytes.set(chunk, pos);
    pos += chunk.length;
  }

  return finalBytes;
}
