'use client';

import React from 'react';
import { Plus, X } from 'lucide-react';
import { APP_REGISTRY } from '@/data/apps';
import { MacAppIcon } from '@/components/Icons/MacIcons';
import { useOS } from '@/context/OSContext';
import styles from './MissionControl.module.css';

export function MissionControl() {
  const {
    missionControlOpen,
    setMissionControlOpen,
    windows,
    focusWindow,
    closeWindow,
    openApp,
  } = useOS();

  if (!missionControlOpen) return null;

  const openWins = windows.filter((w) => w.isOpen);

  return (
    <div
      className={styles.backdrop}
      onClick={() => setMissionControlOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Mission Control"
    >
      <div className={styles.topStrip}>
        <span className={styles.spacePill}>Desktop 1 · PortfolioOS</span>
      </div>

      {openWins.length === 0 ? (
        <div className={styles.emptyBox} onClick={(e) => e.stopPropagation()}>
          <p>No open windows right now.</p>
          <button
            type="button"
            className="liquid-btn liquid-btn-primary"
            onClick={() => openApp('finder')}
          >
            <Plus size={14} />
            <span>Open Finder</span>
          </button>
        </div>
      ) : (
        <div className={styles.windowsGrid} onClick={(e) => e.stopPropagation()}>
          {openWins.map((win) => {
            const def = APP_REGISTRY[win.appId];
            return (
              <div
                key={win.id}
                className={`${styles.winCard} liquid-glass`}
                onClick={() => {
                  focusWindow(win.id);
                  setMissionControlOpen(false);
                }}
              >
                <div className={styles.winTop}>
                  <div className={styles.winIdentity}>
                    <MacAppIcon appId={win.appId} size={22} />
                    <strong>{win.title}</strong>
                  </div>
                  <button
                    type="button"
                    className={styles.closeMini}
                    onClick={(e) => {
                      e.stopPropagation();
                      closeWindow(win.id);
                    }}
                    aria-label={`Close ${win.title}`}
                  >
                    <X size={12} />
                  </button>
                </div>
                <div className={styles.winBodyPreview}>
                  <MacAppIcon appId={win.appId} size={52} />
                  <span>{def.tagline}</span>
                  {win.isMinimized && (
                    <span className={styles.minTag}>Minimized in Dock</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
