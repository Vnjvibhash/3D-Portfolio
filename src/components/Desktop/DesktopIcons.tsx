'use client';

import React from 'react';
import { DESKTOP_ICONS } from '@/data/apps';
import { DesktopItemGlyph } from '@/components/Icons/MacIcons';
import { useOS } from '@/context/OSContext';
import styles from './DesktopIcons.module.css';

export function DesktopIcons() {
  const { selectedDesktopIcon, setSelectedDesktopIcon, openApp } = useOS();

  return (
    <div className={`${styles.iconsGrid} no-print`} aria-label="Desktop Files">
      {DESKTOP_ICONS.map((item) => {
        const isSelected = selectedDesktopIcon === item.id;
        return (
          <button
            key={item.id}
            type="button"
            className={`${styles.iconTile} ${isSelected ? styles.selected : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedDesktopIcon(item.id);
              openApp(item.appId, item.payload);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                setSelectedDesktopIcon(item.id);
                openApp(item.appId, item.payload);
              }
            }}
            title={`Click to open ${item.label}`}
          >
            <div className={styles.glyphWrap}>
              <DesktopItemGlyph kind={item.kind} size={52} />
              {item.badge && <span className={styles.badge}>{item.badge}</span>}
            </div>
            <span className={styles.label}>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
