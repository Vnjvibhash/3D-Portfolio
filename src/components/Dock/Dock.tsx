'use client';

import React, { useRef, useState } from 'react';
import { LayoutGrid } from 'lucide-react';
import { APP_REGISTRY, DOCK_APPS } from '@/data/apps';
import { MacAppIcon } from '@/components/Icons/MacIcons';
import { useOS } from '@/context/OSContext';
import type { AppId } from '@/types/os';
import styles from './Dock.module.css';

export function Dock() {
  const {
    windows,
    activeWindowId,
    openApp,
    focusWindow,
    minimizeWindow,
    dockMagnification,
    dockSize,
    bouncingApp,
    trashItems,
    setLaunchpadOpen,
    launchpadOpen,
    controlCenterOpen,
    notificationsOpen,
    missionControlOpen,
  } = useOS();

  const [scales, setScales] = useState<Record<string, number>>({});
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const handleDockMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!dockMagnification) {
      if (Object.keys(scales).length > 0) setScales({});
      return;
    }
    const mouseX = e.clientX;
    const maxRadius = 110;
    const nextScales: Record<string, number> = {};
    for (const [key, el] of Object.entries(itemRefs.current)) {
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      const center = rect.left + rect.width / 2;
      const dist = Math.abs(mouseX - center);
      if (dist <= maxRadius) {
        const ratio = Math.cos((dist / maxRadius) * (Math.PI / 2));
        nextScales[key] = 1 + ratio * 0.42;
      } else {
        nextScales[key] = 1;
      }
    }
    setScales(nextScales);
  };

  const handleDockMouseLeave = () => {
    setScales({});
    setHoveredId(null);
  };

  const getScale = (key: string): number => scales[key] ?? 1;

  const minimizedWindows = windows.filter((w) => w.isOpen && w.isMinimized);

  const handleDockClick = (appId: AppId) => {
    const hasOverlay =
      launchpadOpen || controlCenterOpen || notificationsOpen || missionControlOpen;
    const win = windows.find((w) => w.appId === appId);
    if (win && win.isOpen) {
      if (win.isMinimized) {
        focusWindow(win.id);
        return;
      }
      if (!hasOverlay && activeWindowId === win.id) {
        minimizeWindow(win.id);
        return;
      }
      focusWindow(win.id);
      return;
    }
    openApp(appId);
  };

  return (
    <div className={`${styles.dockContainer} no-print`}>
      <nav
        className={`${styles.dockCapsule} liquid-capsule`}
        aria-label="Application Dock"
        onMouseMove={handleDockMouseMove}
        onMouseLeave={handleDockMouseLeave}
      >
        {/* Launchpad Trigger */}
        <div className={styles.dockSlot}>
          {hoveredId === 'launchpad' && (
            <span className={`${styles.tooltip} liquid-popover`}>Launchpad</span>
          )}
          <button
            ref={(el) => {
              itemRefs.current['launchpad'] = el;
            }}
            type="button"
            className={styles.dockItemBtn}
            style={{
              width: dockSize,
              height: dockSize,
              transform: `scale(${getScale('launchpad')}) translateY(${
                (1 - getScale('launchpad')) * 14
              }px)`,
            }}
            onMouseEnter={() => setHoveredId('launchpad')}
            onClick={() => setLaunchpadOpen((p) => !p)}
            aria-label="Launchpad"
          >
            <div className={styles.launchpadIcon}>
              <LayoutGrid size={Math.round(dockSize * 0.5)} color="#ffffff" />
            </div>
          </button>
          {launchpadOpen && <span className={styles.activeDot} />}
        </div>

        <div className={styles.divider} />

        {/* Pinned Portfolio Apps */}
        {DOCK_APPS.map((appId) => {
          const def = APP_REGISTRY[appId];
          const win = windows.find((w) => w.appId === appId);
          const isRunning = Boolean(win?.isOpen);
          const isBouncing = bouncingApp === appId;
          const scale = getScale(appId);

          return (
            <div key={appId} className={styles.dockSlot}>
              {hoveredId === appId && (
                <span className={`${styles.tooltip} liquid-popover`}>
                  {def.dockTitle}
                </span>
              )}
              <button
                ref={(el) => {
                  itemRefs.current[appId] = el;
                }}
                type="button"
                className={`${styles.dockItemBtn} ${
                  isBouncing ? styles.bouncing : ''
                }`}
                style={{
                  width: dockSize,
                  height: dockSize,
                  transform: `scale(${scale}) translateY(${(1 - scale) * 14}px)`,
                }}
                onMouseEnter={() => setHoveredId(appId)}
                onClick={() => handleDockClick(appId)}
                aria-label={def.dockTitle}
              >
                <MacAppIcon appId={appId} size={dockSize} />
              </button>
              {isRunning && <span className={styles.activeDot} />}
            </div>
          );
        })}

        {/* Minimized Windows Shelf */}
        {minimizedWindows.length > 0 && <div className={styles.divider} />}
        {minimizedWindows.map((win) => {
          const key = `min-${win.id}`;
          const scale = getScale(key);
          return (
            <div key={key} className={styles.dockSlot}>
              {hoveredId === key && (
                <span className={`${styles.tooltip} liquid-popover`}>
                  Restore {win.title}
                </span>
              )}
              <button
                ref={(el) => {
                  itemRefs.current[key] = el;
                }}
                type="button"
                className={`${styles.dockItemBtn} ${styles.minimizedTile}`}
                style={{
                  width: dockSize,
                  height: dockSize,
                  transform: `scale(${scale}) translateY(${(1 - scale) * 14}px)`,
                }}
                onMouseEnter={() => setHoveredId(key)}
                onClick={() => focusWindow(win.id)}
                aria-label={`Restore ${win.title}`}
              >
                <MacAppIcon appId={win.appId} size={Math.round(dockSize * 0.78)} />
              </button>
              <span className={styles.activeDot} />
            </div>
          );
        })}

        <div className={styles.divider} />

        {/* Trash */}
        <div className={styles.dockSlot}>
          {hoveredId === 'trash' && (
            <span className={`${styles.tooltip} liquid-popover`}>
              Trash ({trashItems.length})
            </span>
          )}
          <button
            ref={(el) => {
              itemRefs.current['trash'] = el;
            }}
            type="button"
            className={styles.dockItemBtn}
            style={{
              width: dockSize,
              height: dockSize,
              transform: `scale(${getScale('trash')}) translateY(${
                (1 - getScale('trash')) * 14
              }px)`,
            }}
            onMouseEnter={() => setHoveredId('trash')}
            onClick={() => handleDockClick('trash')}
            aria-label="Trash"
          >
            <MacAppIcon
              appId="trash"
              size={dockSize}
              trashFull={trashItems.length > 0}
            />
          </button>
          {windows.some((w) => w.appId === 'trash' && w.isOpen) && (
            <span className={styles.activeDot} />
          )}
        </div>
      </nav>
    </div>
  );
}
