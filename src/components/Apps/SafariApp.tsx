'use client';

import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  GitBranch,
  Globe,
  Layers,
  Lock,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { useOS } from '@/context/OSContext';
import styles from './SafariApp.module.css';
import shared from './AppsShared.module.css';

export function SafariApp() {
  const { safariProjectId, setSafariProjectId } = useOS();
  const { projects } = PORTFOLIO_DATA;
  const [readerMode, setReaderMode] = useState(false);

  const currentIdx = Math.max(
    0,
    projects.findIndex((p) => p.id === safariProjectId)
  );
  const project = projects[currentIdx] ?? projects[0];

  const prevProject = () => {
    const nextIdx = (currentIdx - 1 + projects.length) % projects.length;
    setSafariProjectId(projects[nextIdx].id);
  };

  const nextProject = () => {
    const nextIdx = (currentIdx + 1) % projects.length;
    setSafariProjectId(projects[nextIdx].id);
  };

  return (
    <div className={styles.safariRoot}>
      {/* Safari Liquid Glass Unified Address & Tab Toolbar */}
      <div className={styles.browserTop}>
        <div className={styles.addressRow}>
          <div className={styles.navButtons}>
            <button
              type="button"
              className={styles.iconBtn}
              onClick={prevProject}
              title="Previous Case Study"
              aria-label="Previous Case Study"
            >
              <ChevronLeft size={15} />
            </button>
            <button
              type="button"
              className={styles.iconBtn}
              onClick={nextProject}
              title="Next Case Study"
              aria-label="Next Case Study"
            >
              <ChevronRight size={15} />
            </button>
          </div>

          <div className={styles.urlCapsule}>
            <Lock size={12} className={styles.lockIcon} />
            <span className={styles.urlText}>
              vivekajee.com/projects/<strong>{project.id}</strong>
            </span>
          </div>

          <button
            type="button"
            className={`${styles.readerBtn} ${
              readerMode ? styles.readerActive : ''
            }`}
            onClick={() => setReaderMode((r) => !r)}
            title="Toggle Reader View"
          >
            <BookOpen size={13} />
            <span>Reader</span>
          </button>
        </div>

        {/* Safari Floating Liquid Tabs */}
        <div className={`${styles.tabStrip} mac-scroll`}>
          {projects.map((p) => {
            const active = p.id === project.id;
            return (
              <button
                key={p.id}
                type="button"
                className={`${styles.tabPill} ${active ? styles.tabActive : ''}`}
                onClick={() => setSafariProjectId(p.id)}
              >
                <span
                  className={styles.tabDot}
                  style={{ background: p.accentHex }}
                />
                <span>{p.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Rendered Case Study Webpage */}
      <div className={`${styles.pageScroll} mac-scroll`}>
        <article
          className={`${styles.caseStudySheet} ${
            readerMode ? styles.readerContainer : ''
          }`}
        >
          {/* Visual Hero */}
          <div
            className={styles.caseHero}
            style={{ background: project.gradient }}
          >
            <div className={styles.heroBadges}>
              <span className={styles.glassPill}>{project.category}</span>
              <span className={styles.glassPill}>{project.status}</span>
              <span className={styles.glassPill}>{project.year}</span>
            </div>
            <h1>{project.title}</h1>
            <p>{project.subtitle}</p>
            <div className={styles.heroLinks}>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className={styles.whiteAction}
              >
                <Globe size={14} />
                <span>Live Preview</span>
                <ExternalLink size={12} />
              </a>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className={styles.darkGlassAction}
              >
                <GitBranch size={14} />
                <span>View Repository</span>
              </a>
            </div>
          </div>

          {/* Key Performance Metrics */}
          <div className={styles.metricsStrip}>
            {project.metrics.map((m) => (
              <div key={m.label} className={`${styles.metricCard} liquid-card`}>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>

          {/* Overview & Architecture */}
          <div className={styles.contentGrid}>
            <section className={`${styles.detailPanel} liquid-card`}>
              <h3>
                <Sparkles size={15} />
                <span>Overview & Engineering Story</span>
              </h3>
              <p className={styles.bodyCopy}>{project.description}</p>

              <h4>Key Outcomes</h4>
              <ul className={styles.outcomesList}>
                {project.highlights.map((h, i) => (
                  <li key={i}>
                    <CheckCircle2 size={14} className={styles.checkIcon} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </section>

            <aside className={styles.sideCol}>
              <div className={`${styles.detailPanel} liquid-card`}>
                <h3>
                  <Layers size={15} />
                  <span>System Architecture</span>
                </h3>
                <p className={styles.archText}>{project.architecture}</p>
              </div>

              <div className={`${styles.detailPanel} liquid-card`}>
                <h3>Technologies</h3>
                <div className={styles.techWrap}>
                  {project.techStack.map((t) => (
                    <span key={t} className={shared.tagChip}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </article>
      </div>
    </div>
  );
}
