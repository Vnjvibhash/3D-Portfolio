'use client';

import React, { useState } from 'react';
import { FileText, Mail, Printer, ZoomIn, ZoomOut } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { useOS } from '@/context/OSContext';
import shared from './AppsShared.module.css';
import styles from './PreviewApp.module.css';

export function PreviewApp() {
  const { openApp } = useOS();
  const [zoom, setZoom] = useState(1);
  const { identity, experience, projects, skills, education } = PORTFOLIO_DATA;

  return (
    <div className={styles.previewRoot}>
      <div className={`${shared.toolbar} no-print`}>
        <div className={shared.toolbarGroup}>
          <FileText size={15} />
          <strong>Resume_{identity.fullName}.pdf</strong>
        </div>

        <div className={shared.toolbarGroup}>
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

          <button
            type="button"
            className="liquid-btn"
            onClick={() => openApp('mail')}
          >
            <Mail size={13} />
            <span>Contact</span>
          </button>

          <button
            type="button"
            className="liquid-btn liquid-btn-primary"
            onClick={() => window.print()}
          >
            <Printer size={13} />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      <div className={`${styles.canvasScroll} mac-scroll`}>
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
            <p>{identity.bio[0]} {identity.bio[1]}</p>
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
      </div>
    </div>
  );
}
