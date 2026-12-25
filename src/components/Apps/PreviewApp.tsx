'use client';

import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Download,
  FileCode2,
  FileText,
  Mail,
  Printer,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { buildAtsResumeData } from '@/lib/ats-resume';
import { useOS } from '@/context/OSContext';
import shared from './AppsShared.module.css';
import styles from './PreviewApp.module.css';

type ResumeFormatView = 'ats' | 'classic';

export function PreviewApp() {
  const { openApp, showToast } = useOS();
  const [zoom, setZoom] = useState(1);
  const [formatView, setFormatView] = useState<ResumeFormatView>('ats');
  const { identity, experience, projects, skills, education } = PORTFOLIO_DATA;

  const atsData = useMemo(() => buildAtsResumeData(), []);

  return (
    <div className={styles.previewRoot}>
      <div className={`${shared.toolbar} ${styles.previewToolbar} no-print`}>
        <div className={shared.toolbarGroup}>
          <FileText size={15} />
          <strong>
            {formatView === 'ats' ? 'ATS_Resume.pdf' : `Resume_${identity.firstName}.pdf`}
          </strong>
          <span className={styles.atsBadge}>
            <CheckCircle2 size={11} />
            <span>ATS</span>
          </span>
        </div>

        <div className={`${shared.toolbarGroup} ${styles.actionsWrap}`}>
          <div className={shared.segmented} role="tablist" aria-label="Resume layout">
            <button
              type="button"
              role="tab"
              aria-selected={formatView === 'ats'}
              className={`${shared.segBtn} ${formatView === 'ats' ? shared.segBtnActive : ''}`}
              onClick={() => setFormatView('ats')}
            >
              ATS Single-Col
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={formatView === 'classic'}
              className={`${shared.segBtn} ${formatView === 'classic' ? shared.segBtnActive : ''}`}
              onClick={() => setFormatView('classic')}
            >
              Styled
            </button>
          </div>

          <div className={shared.segmented}>
            <button
              type="button"
              className={shared.segBtn}
              onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.1).toFixed(2)))}
              aria-label="Zoom out"
            >
              <ZoomOut size={13} />
            </button>
            <span className={styles.zoomLabel}>{Math.round(zoom * 100)}%</span>
            <button
              type="button"
              className={shared.segBtn}
              onClick={() => setZoom((z) => Math.min(1.25, +(z + 0.1).toFixed(2)))}
              aria-label="Zoom in"
            >
              <ZoomIn size={13} />
            </button>
          </div>

          <a
            href="/Vivek_Kumar_ATS_Resume.pdf"
            download="Vivek_Kumar_ATS_Resume.pdf"
            className="liquid-btn liquid-btn-primary"
            onClick={() => showToast('Downloading Vivek_Kumar_ATS_Resume.pdf')}
          >
            <Download size={13} />
            <span>ATS PDF</span>
          </a>

          <a
            href="/Vivek_Kumar_ATS_Resume.txt"
            download="Vivek_Kumar_ATS_Resume.txt"
            className="liquid-btn"
            onClick={() => showToast('Downloading Vivek_Kumar_ATS_Resume.txt')}
            title="Download Plain-Text ATS Resume"
          >
            <FileCode2 size={13} />
            <span>TXT</span>
          </a>

          <button
            type="button"
            className="liquid-btn"
            onClick={() => window.print()}
            title="Print Resume"
          >
            <Printer size={13} />
            <span>Print</span>
          </button>

          <button
            type="button"
            className="liquid-btn"
            onClick={() => openApp('mail')}
          >
            <Mail size={13} />
            <span>Contact</span>
          </button>
        </div>
      </div>

      <div className={`${styles.canvasScroll} mac-scroll`}>
        {formatView === 'ats' ? (
          <article
            className={`${styles.paperSheet} ${styles.atsSheet} print-only-resume`}
            style={{ transform: `scale(${zoom})`, transformOrigin: 'top center' }}
          >
            <header className={styles.atsHeader}>
              <h1>{atsData.fullName.toUpperCase()}</h1>
              <p className={styles.atsHeadline}>{atsData.headline}</p>
              <p className={styles.atsMeta}>{atsData.contactLine}</p>
              <p className={styles.atsMeta}>{atsData.linksLine}</p>
            </header>

            <section className={styles.atsSec}>
              <h2>Professional Summary</h2>
              {atsData.summary.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </section>

            <section className={styles.atsSec}>
              <h2>Technical Skills</h2>
              <div className={styles.skillsGrid}>
                {atsData.skillCategories.map((cat) => (
                  <div key={cat.category}>
                    <strong>{cat.category}:</strong> <span>{cat.skills}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className={styles.atsSec}>
              <h2>Work Experience</h2>
              {atsData.experience.map((exp) => (
                <div key={exp.id} className={styles.atsBlock}>
                  <div className={styles.atsRow}>
                    <strong>
                      {exp.role} | {exp.company}
                    </strong>
                    <span>{exp.period}</span>
                  </div>
                  <p className={styles.atsSubMeta}>{exp.location}</p>
                  <ul>
                    {exp.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                  <p className={styles.atsStack}>Stack: {exp.stack}</p>
                </div>
              ))}
            </section>

            <section className={styles.atsSec}>
              <h2>Selected Software &amp; Mobile Projects</h2>
              {atsData.projects.map((proj) => (
                <div key={proj.id} className={styles.atsBlock}>
                  <div className={styles.atsRow}>
                    <strong>
                      {proj.title} ({proj.category}, {proj.year})
                    </strong>
                    <a href={proj.url} target="_blank" rel="noreferrer">
                      Link
                    </a>
                  </div>
                  <p>
                    {proj.summary} Stack: {proj.stack}.
                  </p>
                </div>
              ))}
            </section>

            <section className={styles.atsSec}>
              <h2>Education &amp; Honors</h2>
              {atsData.education.map((edu) => (
                <div key={edu.degree} className={styles.atsBlock}>
                  <div className={styles.atsRow}>
                    <strong>
                      {edu.degree} | {edu.institution}
                    </strong>
                    <span>{edu.period}</span>
                  </div>
                  <ul>
                    {edu.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          </article>
        ) : (
          <article
            className={`${styles.paperSheet} print-only-resume`}
            style={{ transform: `scale(${zoom})`, transformOrigin: 'top center' }}
          >
            <header className={styles.resumeHeader}>
              <div>
                <h1>{identity.fullName}</h1>
                <p className={styles.role}>{identity.role}</p>
              </div>
              <div className={styles.contactRight}>
                <span>{identity.location}</span>
                <span>{identity.email}</span>
                <span>{identity.website}</span>
              </div>
            </header>

            <section className={styles.resumeSec}>
              <h2>Profile</h2>
              <p>
                {identity.bio[0]} {identity.bio[1]}
              </p>
            </section>

            <section className={styles.resumeSec}>
              <h2>Experience</h2>
              {experience.map((exp) => (
                <div key={exp.id} className={styles.expBlock}>
                  <div className={styles.expRow}>
                    <strong>
                      {exp.role} — {exp.company}
                    </strong>
                    <span>{exp.period}</span>
                  </div>
                  <ul>
                    {exp.achievements.map((a, idx) => (
                      <li key={idx}>{a}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            <section className={styles.resumeSec}>
              <h2>Selected Projects</h2>
              <div className={styles.projGrid}>
                {projects.slice(0, 6).map((p) => (
                  <div key={p.id} className={styles.projItem}>
                    <strong>{p.title}</strong>
                    <span>{p.summary}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className={styles.resumeSec}>
              <h2>Core Capabilities</h2>
              <div className={styles.skillsGrid}>
                {skills.map((grp) => (
                  <div key={grp.id}>
                    <strong>{grp.category}:</strong>{' '}
                    <span>{grp.items.map((i) => i.name).join(', ')}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className={styles.resumeSec}>
              <h2>Education</h2>
              {education.map((edu) => (
                <div key={edu.degree} className={styles.expBlock}>
                  <div className={styles.expRow}>
                    <strong>
                      {edu.degree} · {edu.institution}
                    </strong>
                    <span>{edu.period}</span>
                  </div>
                  <ul>
                    {edu.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          </article>
        )}
      </div>
    </div>
  );
}
