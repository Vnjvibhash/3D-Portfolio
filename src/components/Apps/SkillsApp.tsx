'use client';

import React, { useState } from 'react';
import { Activity, Cpu, Layers, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import shared from './AppsShared.module.css';
import styles from './SkillsApp.module.css';

export function SkillsApp() {
  const { skills } = PORTFOLIO_DATA;
  const [selectedId, setSelectedId] = useState(skills[0].id);

  const activeGroup = skills.find((s) => s.id === selectedId) ?? skills[0];

  return (
    <div className={styles.root}>
      {/* Activity Monitor Top Segmented Strip */}
      <div className={shared.toolbar}>
        <div className={shared.toolbarGroup}>
          <Activity size={15} />
          <strong>Engineering Stack Telemetry</strong>
        </div>

        <div className={shared.segmented}>
          {skills.map((grp) => (
            <button
              key={grp.id}
              type="button"
              className={`${shared.segBtn} ${
                grp.id === activeGroup.id ? shared.segBtnActive : ''
              }`}
              onClick={() => setSelectedId(grp.id)}
            >
              <span>{grp.category.split(' ')[0]}</span>
            </button>
          ))}
        </div>
      </div>

      <div className={`${styles.bodyScroll} mac-scroll`}>
        {/* Overview Meters */}
        <div className={styles.telemetryGrid}>
          {skills.map((grp) => (
            <button
              key={grp.id}
              type="button"
              className={`${styles.meterCard} liquid-card ${
                grp.id === activeGroup.id ? styles.meterActive : ''
              }`}
              onClick={() => setSelectedId(grp.id)}
            >
              <div className={styles.meterHead}>
                <span>{grp.category}</span>
                <strong>{grp.cpuLoad}%</strong>
              </div>
              <div className={styles.meterTrack}>
                <div
                  className={styles.meterFill}
                  style={{ width: `${grp.cpuLoad}%` }}
                />
              </div>
              <p>{grp.description}</p>
            </button>
          ))}
        </div>

        {/* Detailed Skill Breakdown */}
        <section className={`${styles.detailCard} liquid-card`}>
          <div className={styles.detailHeader}>
            <div>
              <h3>
                <Cpu size={16} />
                <span>{activeGroup.category}</span>
              </h3>
              <p>{activeGroup.description}</p>
            </div>
            <span className={styles.loadBadge}>
              <Sparkles size={12} />
              Focus Index {activeGroup.cpuLoad}%
            </span>
          </div>

          <div className={styles.skillsList}>
            {activeGroup.items.map((item) => (
              <div key={item.name} className={styles.skillRow}>
                <div className={styles.skillTop}>
                  <div>
                    <strong>{item.name}</strong>
                    <span className={styles.skillDetail}>{item.detail}</span>
                  </div>
                  <div className={styles.skillRight}>
                    <span className={styles.yearsPill}>{item.years}</span>
                    <span className={styles.pctText}>{item.level}%</span>
                  </div>
                </div>
                <div className={styles.barTrack}>
                  <div
                    className={styles.barFill}
                    style={{ width: `${item.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Architecture Highlight Footnote */}
        <div className={`${styles.noteBar} liquid-card`}>
          <Layers size={15} />
          <span>
            Built with native <strong>Next.js App Router</strong>,{' '}
            <strong>CSS Modules</strong>, and <strong>Lightning CSS</strong> — zero Tailwind CSS dependencies.
          </span>
        </div>
      </div>
    </div>
  );
}
