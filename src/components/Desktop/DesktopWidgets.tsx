'use client';

import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  FileText,
  FolderGit2,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { useOS } from '@/context/OSContext';
import styles from './DesktopWidgets.module.css';

export function DesktopWidgets() {
  const { openApp, windows, setLaunchpadOpen } = useOS();
  const [timeParts, setTimeParts] = useState({
    hourMin: '02:30',
    ampm: 'AM',
    weekday: 'Tuesday',
    monthDay: 'Dec 23',
    degHour: 75,
    degMin: 180,
    degSec: 0,
  });

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const h = d.getHours();
      const m = d.getMinutes();
      const s = d.getSeconds();
      const h12 = h % 12 || 12;
      setTimeParts({
        hourMin: `${h12}:${String(m).padStart(2, '0')}`,
        ampm: h >= 12 ? 'PM' : 'AM',
        weekday: d.toLocaleDateString('en-US', { weekday: 'long' }),
        monthDay: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        degHour: (h % 12) * 30 + m * 0.5,
        degMin: m * 6 + s * 0.1,
        degSec: s * 6,
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const hasOpenWindow = windows.some((w) => w.isOpen && !w.isMinimized);

  return (
    <aside
      className={`${styles.widgetsColumn} ${
        hasOpenWindow ? styles.receded : ''
      } no-print`}
      aria-label="Desktop Widgets"
    >
      {/* Profile Hero Liquid Glass Widget */}
      <section className={`${styles.heroWidget} liquid-glass`}>
        <div className={styles.heroHeader}>
          <div className={styles.avatarRing}>
            <img
              src={PORTFOLIO_DATA.identity.avatarPath}
              alt={PORTFOLIO_DATA.identity.fullName}
              className={styles.avatarImg}
            />
          </div>
          <div className={styles.heroMeta}>
            <div className={styles.nameRow}>
              <h1 className={styles.ownerName}>{PORTFOLIO_DATA.identity.fullName}</h1>
              <span className={styles.osBadge}>OS 26</span>
            </div>
            <p className={styles.ownerRole}>{PORTFOLIO_DATA.identity.role}</p>
            <p className={styles.locationLine}>
              <MapPin size={12} />
              <span>{PORTFOLIO_DATA.identity.location}</span>
            </p>
          </div>
        </div>

        <p className={styles.tagline}>{PORTFOLIO_DATA.identity.tagline}</p>

        <div className={styles.quickActions}>
          <button
            type="button"
            className="liquid-btn liquid-btn-primary"
            onClick={() => openApp('safari')}
          >
            <FolderGit2 size={14} />
            <span>Projects</span>
          </button>
          <button
            type="button"
            className="liquid-btn"
            onClick={() => openApp('preview')}
          >
            <FileText size={14} />
            <span>Resume</span>
          </button>
          <button
            type="button"
            className="liquid-btn"
            onClick={() => openApp('mail')}
          >
            <Briefcase size={14} />
            <span>Hire Me</span>
          </button>
        </div>
      </section>

      {/* Two-Column Companion Widgets: Stats & Analog Clock */}
      <div className={styles.miniGrid}>
        <section className={`${styles.statsWidget} liquid-glass`}>
          <div className={styles.widgetLabel}>
            <Sparkles size={12} />
            <span>Snapshot</span>
          </div>
          <div className={styles.statCells}>
            {PORTFOLIO_DATA.stats.map((s) => (
              <div key={s.label} className={styles.statCell}>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statName}>{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section
          className={`${styles.clockWidget} liquid-glass`}
          onClick={() => setLaunchpadOpen(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter') setLaunchpadOpen(true);
          }}
          title="Click to open Launchpad"
        >
          <div className={styles.analogFace}>
            <div
              className={`${styles.hand} ${styles.hourHand}`}
              style={{ transform: `rotate(${timeParts.degHour}deg)` }}
            />
            <div
              className={`${styles.hand} ${styles.minHand}`}
              style={{ transform: `rotate(${timeParts.degMin}deg)` }}
            />
            <div
              className={`${styles.hand} ${styles.secHand}`}
              style={{ transform: `rotate(${timeParts.degSec}deg)` }}
            />
            <div className={styles.centerPin} />
          </div>
          <div className={styles.clockMeta}>
            <span className={styles.clockDay}>{timeParts.weekday}</span>
            <span className={styles.clockDate}>{timeParts.monthDay}</span>
            <span className={styles.clockTime}>
              {timeParts.hourMin} <small>{timeParts.ampm}</small>
            </span>
          </div>
        </section>
      </div>

      {/* Featured Project Quick-Launch Widget */}
      <section className={`${styles.featuredWidget} liquid-glass`}>
        <div className={styles.featuredTop}>
          <span className={styles.widgetLabel}>Featured Case Study</span>
          <button
            type="button"
            className={styles.openLink}
            onClick={() => openApp('finder', { finderFolder: 'projects' })}
          >
            <span>All {PORTFOLIO_DATA.projects.length}</span>
            <ArrowUpRight size={13} />
          </button>
        </div>
        <button
          type="button"
          className={styles.featuredCardBtn}
          onClick={() =>
            openApp('safari', { projectId: PORTFOLIO_DATA.projects[0].id })
          }
        >
          <div
            className={styles.featuredThumb}
            style={{ background: PORTFOLIO_DATA.projects[0].gradient }}
          />
          <div className={styles.featuredText}>
            <strong>{PORTFOLIO_DATA.projects[0].title}</strong>
            <span>{PORTFOLIO_DATA.projects[0].subtitle}</span>
          </div>
        </button>
      </section>
    </aside>
  );
}
