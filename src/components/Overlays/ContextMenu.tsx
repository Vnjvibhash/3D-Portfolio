'use client';

import React from 'react';
import {
  FolderOpen,
  Image as ImageIcon,
  Lock,
  Mail,
  Moon,
  Search,
  Settings,
  Sparkles,
} from 'lucide-react';
import { useOS } from '@/context/OSContext';
import styles from './ContextMenu.module.css';

export function ContextMenu() {
  const {
    contextMenu,
    closeOverlays,
    openApp,
    cycleWallpaper,
    toggleTheme,
    toggleGlassStyle,
    setSpotlightOpen,
    lockOS,
  } = useOS();

  if (!contextMenu.isOpen) return null;

  return (
    <div
      className={styles.overlay}
      onClick={closeOverlays}
      onContextMenu={(e) => {
        e.preventDefault();
        closeOverlays();
      }}
    >
      <div
        className={`${styles.menuCard} liquid-popover`}
        style={{ top: contextMenu.y, left: contextMenu.x }}
        onClick={(e) => e.stopPropagation()}
        role="menu"
      >
        <button
          type="button"
          className={styles.item}
          onClick={() => openApp('finder', { finderFolder: 'projects' })}
        >
          <FolderOpen size={14} />
          <span>Browse Projects in Finder</span>
        </button>
        <button
          type="button"
          className={styles.item}
          onClick={() => openApp('about')}
        >
          <Sparkles size={14} />
          <span>About This Portfolio</span>
        </button>
        <button
          type="button"
          className={styles.item}
          onClick={() => openApp('mail')}
        >
          <Mail size={14} />
          <span>Send Inquiry / Hire Me</span>
        </button>

        <div className={styles.divider} />

        <button
          type="button"
          className={styles.item}
          onClick={() => {
            closeOverlays();
            cycleWallpaper();
          }}
        >
          <ImageIcon size={14} />
          <span>Change Wallpaper</span>
        </button>
        <button
          type="button"
          className={styles.item}
          onClick={() => {
            closeOverlays();
            toggleTheme();
          }}
        >
          <Moon size={14} />
          <span>Toggle Dark / Light Glass</span>
        </button>
        <button
          type="button"
          className={styles.item}
          onClick={() => {
            closeOverlays();
            toggleGlassStyle();
          }}
        >
          <Sparkles size={14} />
          <span>Switch Clear / Tinted Glass</span>
        </button>

        <div className={styles.divider} />

        <button
          type="button"
          className={styles.item}
          onClick={() => {
            closeOverlays();
            setSpotlightOpen(true);
          }}
        >
          <Search size={14} />
          <span>Spotlight Search (⌘K)</span>
        </button>
        <button
          type="button"
          className={styles.item}
          onClick={() => openApp('settings')}
        >
          <Settings size={14} />
          <span>System Settings...</span>
        </button>
        <button
          type="button"
          className={styles.item}
          onClick={lockOS}
        >
          <Lock size={14} />
          <span>Lock Screen</span>
        </button>
      </div>
    </div>
  );
}
