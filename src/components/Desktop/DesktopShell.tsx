'use client';

import React, { useRef } from 'react';
import { DesktopIcons } from '@/components/Desktop/DesktopIcons';
import { DesktopWidgets } from '@/components/Desktop/DesktopWidgets';
import { WallpaperLayer } from '@/components/Desktop/WallpaperLayer';
import { Dock } from '@/components/Dock/Dock';
import { MenuBar } from '@/components/MenuBar/MenuBar';
import { MobileOS } from '@/components/Mobile/MobileOS';
import { ContextMenu } from '@/components/Overlays/ContextMenu';
import { ControlCenter } from '@/components/Overlays/ControlCenter';
import { Launchpad } from '@/components/Overlays/Launchpad';
import { LockScreen } from '@/components/Overlays/LockScreen';
import { MissionControl } from '@/components/Overlays/MissionControl';
import { NotificationCenter } from '@/components/Overlays/NotificationCenter';
import { Spotlight } from '@/components/Overlays/Spotlight';
import { WelcomeBanner } from '@/components/Overlays/WelcomeBanner';
import { WindowManager } from '@/components/Window/WindowManager';
import { useOS } from '@/context/OSContext';
import styles from './DesktopShell.module.css';

export function DesktopShell() {
  const { openContextMenu, setSelectedDesktopIcon, toastMessage } = useOS();
  const rootRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = rootRef.current;
    if (!el) return;
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = (e.clientY / window.innerHeight) * 2 - 1;
    el.style.setProperty('--ptr-x', x.toFixed(3));
    el.style.setProperty('--ptr-y', y.toFixed(3));
  };

  return (
    <div
      ref={rootRef}
      className={styles.osRoot}
      onPointerMove={handlePointerMove}
      onClick={() => setSelectedDesktopIcon(null)}
      onContextMenu={(e) => {
        e.preventDefault();
        openContextMenu(e.clientX, e.clientY);
      }}
    >
      {/* Dynamic Animated Liquid Glass Wallpaper */}
      <WallpaperLayer />

      {/* Desktop Mode (macOS Tahoe / Sequoia) */}
      <div className={styles.desktopLayer}>
        <MenuBar />
        <DesktopWidgets />
        <DesktopIcons />
        <WindowManager />
        <Dock />
      </div>

      {/* Mobile Responsive Liquid Glass Mode (<= 768px) */}
      <MobileOS />

      {/* System Overlays */}
      <ContextMenu />
      <ControlCenter />
      <NotificationCenter />
      <Spotlight />
      <Launchpad />
      <MissionControl />
      <WelcomeBanner />
      <LockScreen />

      {/* macOS HUD Toast Notification */}
      {toastMessage && (
        <div className={`${styles.toastPill} liquid-capsule no-print`} role="status">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
