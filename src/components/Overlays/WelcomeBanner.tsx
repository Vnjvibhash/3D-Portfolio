'use client';

import React from 'react';
import { Briefcase, FolderGit2, Sparkles, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { useOS } from '@/context/OSContext';
import styles from './WelcomeBanner.module.css';

export function WelcomeBanner() {
  const { welcomeOpen, setWelcomeOpen, openApp, isLocked } = useOS();

  if (!welcomeOpen || isLocked) return null;

  return (
    <aside
      className={`${styles.welcomeCard} liquid-popover no-print`}
      role="status"
      aria-label="Welcome Message"
    >
      <div className={styles.headerRow}>
        <div className={styles.brandGroup}>
          <div className={styles.avatarThumb}>
            <img
              src={PORTFOLIO_DATA.identity.avatarPath}
              alt={PORTFOLIO_DATA.identity.fullName}
            />
          </div>
          <div className={styles.titleMeta}>
            <span className={styles.appLabel}>
              <Sparkles size={11} />
              <span>PortfolioOS · Welcome</span>
            </span>
            <strong>Welcome to {PORTFOLIO_DATA.identity.fullName}&apos;s Portfolio</strong>
          </div>
        </div>

        <button
          type="button"
          className={styles.closeBtn}
          onClick={() => setWelcomeOpen(false)}
          aria-label="Close Welcome Message"
          title="Dismiss"
        >
          <X size={13} />
        </button>
      </div>

      <p className={styles.messageText}>
        Explore <strong>{PORTFOLIO_DATA.projects.length} projects</strong> in Finder &amp;
        Safari, <strong>{PORTFOLIO_DATA.experience.length} LinkedIn career roles</strong>,
        and interactive macOS apps—or press <kbd>⌘K</kbd> for Spotlight.
      </p>

      <div className={styles.actionsRow}>
        <button
          type="button"
          className="liquid-btn liquid-btn-primary"
          onClick={() => {
            setWelcomeOpen(false);
            openApp('finder', { finderFolder: 'all' });
          }}
        >
          <FolderGit2 size={13} />
          <span>Projects</span>
        </button>
        <button
          type="button"
          className="liquid-btn"
          onClick={() => {
            setWelcomeOpen(false);
            openApp('about', { aboutSection: 'experience' });
          }}
        >
          <Briefcase size={13} />
          <span>Experience</span>
        </button>
        <button
          type="button"
          className={styles.dismissLink}
          onClick={() => setWelcomeOpen(false)}
        >
          Dismiss
        </button>
      </div>
    </aside>
  );
}
