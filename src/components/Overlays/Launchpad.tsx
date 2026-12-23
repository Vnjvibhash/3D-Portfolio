'use client';

import React, { useMemo, useState } from 'react';
import { FolderGit2, Search } from 'lucide-react';
import { APP_REGISTRY, DOCK_APPS } from '@/data/apps';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { MacAppIcon } from '@/components/Icons/MacIcons';
import { useOS } from '@/context/OSContext';
import type { AppId } from '@/types/os';
import styles from './Launchpad.module.css';

export function Launchpad() {
  const { launchpadOpen, setLaunchpadOpen, openApp } = useOS();
  const [filter, setFilter] = useState('');

  const allApps: AppId[] = useMemo(() => [...DOCK_APPS, 'trash'], []);

  const filteredApps = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return allApps;
    return allApps.filter((id) => {
      const def = APP_REGISTRY[id];
      return (
        def.name.toLowerCase().includes(q) ||
        def.tagline.toLowerCase().includes(q)
      );
    });
  }, [allApps, filter]);

  const filteredProjects = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return PORTFOLIO_DATA.projects;
    return PORTFOLIO_DATA.projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q))
    );
  }, [filter]);

  if (!launchpadOpen) return null;

  return (
    <div
      className={styles.launchpadBackdrop}
      onClick={() => setLaunchpadOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Launchpad"
    >
      <div className={styles.searchPill} onClick={(e) => e.stopPropagation()}>
        <Search size={15} />
        <input
          type="text"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Search apps and projects..."
          className={styles.searchInput}
          autoFocus
        />
      </div>

      <div className={styles.gridWrap} onClick={(e) => e.stopPropagation()}>
        <div className={styles.sectionLabel}>Applications</div>
        <div className={styles.appsGrid}>
          {filteredApps.map((appId) => {
            const def = APP_REGISTRY[appId];
            return (
              <button
                key={appId}
                type="button"
                className={styles.appTile}
                onClick={() => openApp(appId)}
              >
                <div className={styles.iconScale}>
                  <MacAppIcon appId={appId} size={68} />
                </div>
                <span className={styles.tileName}>{def.name}</span>
              </button>
            );
          })}
        </div>

        <div className={styles.sectionLabel}>Case Studies</div>
        <div className={styles.projectsGrid}>
          {filteredProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              className={`${styles.projectTile} liquid-card`}
              onClick={() => openApp('safari', { projectId: project.id })}
            >
              <div
                className={styles.projBadge}
                style={{ background: project.gradient }}
              >
                <FolderGit2 size={18} color="#ffffff" />
              </div>
              <div className={styles.projMeta}>
                <strong>{project.title}</strong>
                <span>{project.category} · {project.year}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <p className={styles.dismissHint}>Click anywhere outside or press ESC to exit Launchpad</p>
    </div>
  );
}
