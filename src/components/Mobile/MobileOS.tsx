'use client';

import React, { useEffect, useState } from 'react';
import {
  BatteryCharging,
  ChevronLeft,
  Moon,
  Search,
  Sun,
  Wifi,
} from 'lucide-react';
import { APP_REGISTRY, DOCK_APPS } from '@/data/apps';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { MacAppIcon } from '@/components/Icons/MacIcons';
import { renderAppContent } from '@/components/Window/WindowManager';
import { useOS } from '@/context/OSContext';
import type { AppId, AppWindowState } from '@/types/os';
import styles from './MobileOS.module.css';

export function MobileOS() {
  const {
    theme,
    toggleTheme,
    setSpotlightOpen,
    openApp,
    windows,
    activeWindowId,
    closeWindow,
    mobileSheetOpen,
    setMobileSheetOpen,
  } = useOS();
  const [timeStr, setTimeStr] = useState('2:30');

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
          hour12: false,
        })
      );
    };
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);

  const handleOpenMobileApp = (appId: AppId) => {
    openApp(appId);
  };

  const activeWindow: AppWindowState | undefined = mobileSheetOpen
    ? windows.find((w) => w.id === activeWindowId && w.isOpen) ??
      [...windows].filter((w) => w.isOpen).sort((a, b) => b.zIndex - a.zIndex)[0]
    : undefined;

  return (
    <div className={styles.mobileShell}>
      {/* Mobile Status Bar */}
      <header className={`${styles.statusBar} no-print`}>
        <span className={styles.time}>{timeStr}</span>
        <div className={styles.dynamicIsland}>
          <img
            src={PORTFOLIO_DATA.identity.avatarPath}
            alt={PORTFOLIO_DATA.identity.fullName}
            className={styles.islandLogo}
          />
          <span>{PORTFOLIO_DATA.identity.firstName}OS</span>
        </div>
        <div className={styles.statusIcons}>
          <Wifi size={14} />
          <BatteryCharging size={15} />
        </div>
      </header>

      {/* Mobile Home Screen Grid */}
      <main className={`${styles.homeBody} mac-scroll no-print`}>
        {/* Hero Liquid Widget */}
        <section className={`${styles.mobileWidget} liquid-glass`}>
          <div className={styles.widgetTop}>
            <div className={styles.avatarRing}>
              <img
                src={PORTFOLIO_DATA.identity.avatarPath}
                alt={PORTFOLIO_DATA.identity.fullName}
                className={styles.avatarImg}
              />
            </div>
            <div className={styles.widgetIdentity}>
              <h1>{PORTFOLIO_DATA.identity.fullName}</h1>
              <p>{PORTFOLIO_DATA.identity.role}</p>
            </div>
            <button
              type="button"
              className={styles.themePill}
              onClick={toggleTheme}
              aria-label="Toggle Light or Dark theme"
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>
          <p className={styles.widgetBio}>{PORTFOLIO_DATA.identity.tagline}</p>
        </section>

        {/* Spotlight Quick Search Pill */}
        <button
          type="button"
          className={`${styles.spotlightBar} liquid-capsule`}
          onClick={() => setSpotlightOpen(true)}
        >
          <Search size={14} />
          <span>Search projects, skills & apps...</span>
        </button>

        {/* App Grid */}
        <div className={styles.appGrid}>
          {DOCK_APPS.map((appId) => {
            const def = APP_REGISTRY[appId];
            return (
              <button
                key={appId}
                type="button"
                className={styles.appCell}
                onClick={() => handleOpenMobileApp(appId)}
              >
                <MacAppIcon appId={appId} size={56} />
                <span>{def.name}</span>
              </button>
            );
          })}
        </div>

        {/* Bottom Dock */}
        <nav className={`${styles.mobileDock} liquid-capsule`} aria-label="Mobile Dock">
          {(['finder', 'safari', 'about', 'mail'] as AppId[]).map((appId) => (
            <button
              key={appId}
              type="button"
              className={styles.dockBtn}
              onClick={() => handleOpenMobileApp(appId)}
              aria-label={APP_REGISTRY[appId].name}
            >
              <MacAppIcon appId={appId} size={46} />
            </button>
          ))}
        </nav>
      </main>

      {/* Active App Full-Screen Sheet */}
      {mobileSheetOpen && activeWindow && (
        <section className={`${styles.appSheet} liquid-glass`}>
          <header className={`${styles.sheetHeader} no-print`}>
            <button
              type="button"
              className={styles.backHomeBtn}
              onClick={() => {
                closeWindow(activeWindow.id);
                setMobileSheetOpen(false);
              }}
            >
              <ChevronLeft size={16} />
              <span>Home</span>
            </button>
            <div className={styles.sheetTitle}>
              <MacAppIcon appId={activeWindow.appId} size={18} />
              <strong>{APP_REGISTRY[activeWindow.appId].name}</strong>
            </div>
            <div className={styles.sheetSpacer} />
          </header>
          <div className={styles.sheetBody}>{renderAppContent(activeWindow)}</div>
        </section>
      )}
    </div>
  );
}
