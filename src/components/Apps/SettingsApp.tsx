'use client';

import React, { useState } from 'react';
import {
  Dock as DockIcon,
  Image as ImageIcon,
  Info,
  Moon,
  Palette,
  Sun,
  Volume2,
} from 'lucide-react';
import { PORTFOLIO_DATA, WALLPAPERS } from '@/data/portfolio';
import { useOS } from '@/context/OSContext';
import type { AccentColor } from '@/types/os';
import shared from './AppsShared.module.css';
import styles from './SettingsApp.module.css';

const ACCENTS: { id: AccentColor; label: string; color: string }[] = [
  { id: 'crimson', label: 'Brand Crimson', color: '#e11d48' },
  { id: 'blue', label: 'macOS Blue', color: '#007aff' },
  { id: 'purple', label: 'Vibrant Purple', color: '#af52de' },
  { id: 'emerald', label: 'Emerald Mint', color: '#10b981' },
  { id: 'amber', label: 'Solar Amber', color: '#f59e0b' },
  { id: 'graphite', label: 'Studio Graphite', color: '#64748b' },
];

type Pane = 'appearance' | 'wallpaper' | 'dock' | 'about';

export function SettingsApp() {
  const {
    theme,
    setTheme,
    glassStyle,
    setGlassStyle,
    reduceTransparency,
    setReduceTransparency,
    multipleTabsOpen,
    isTransparencyOff,
    accent,
    setAccent,
    wallpaper,
    setWallpaper,
    dockSize,
    setDockSize,
    dockMagnification,
    setDockMagnification,
    soundEnabled,
    setSoundEnabled,
    brightness,
    setBrightness,
  } = useOS();

  const [pane, setPane] = useState<Pane>('appearance');

  return (
    <div className={shared.splitApp}>
      <aside className={shared.sidebar}>
        <div className={styles.userTile}>
          <img
            src={PORTFOLIO_DATA.identity.avatarPath}
            alt={PORTFOLIO_DATA.identity.fullName}
            className={styles.userAvatar}
          />
          <div>
            <strong>{PORTFOLIO_DATA.identity.fullName}</strong>
            <span>Portfolio Account</span>
          </div>
        </div>

        <div className={shared.sidebarGroup}>
          <button
            type="button"
            className={`${shared.sidebarItem} ${
              pane === 'appearance' ? shared.sidebarItemActive : ''
            }`}
            onClick={() => setPane('appearance')}
          >
            <Palette size={15} />
            <span>Appearance</span>
          </button>
          <button
            type="button"
            className={`${shared.sidebarItem} ${
              pane === 'wallpaper' ? shared.sidebarItemActive : ''
            }`}
            onClick={() => setPane('wallpaper')}
          >
            <ImageIcon size={15} />
            <span>Wallpaper</span>
          </button>
          <button
            type="button"
            className={`${shared.sidebarItem} ${
              pane === 'dock' ? shared.sidebarItemActive : ''
            }`}
            onClick={() => setPane('dock')}
          >
            <DockIcon size={15} />
            <span>Desktop & Dock</span>
          </button>
          <button
            type="button"
            className={`${shared.sidebarItem} ${
              pane === 'about' ? shared.sidebarItemActive : ''
            }`}
            onClick={() => setPane('about')}
          >
            <Info size={15} />
            <span>General & Sound</span>
          </button>
        </div>
      </aside>

      <div className={shared.mainPane}>
        <div className={`${shared.scrollBody} mac-scroll`}>
          {pane === 'appearance' && (
            <div className={styles.paneStack}>
              <h2 className={styles.paneHeading}>Appearance & Liquid Glass</h2>

              <div className={`${styles.settingCard} liquid-card`}>
                <div className={styles.settingRow}>
                  <div>
                    <strong>Theme Mode</strong>
                    <p>Switch between Dark and Light Liquid Glass surfaces</p>
                  </div>
                  <div className={shared.segmented}>
                    <button
                      type="button"
                      className={`${shared.segBtn} ${
                        theme === 'light' ? shared.segBtnActive : ''
                      }`}
                      onClick={() => setTheme('light')}
                    >
                      <Sun size={13} />
                      <span>Light</span>
                    </button>
                    <button
                      type="button"
                      className={`${shared.segBtn} ${
                        theme === 'dark' ? shared.segBtnActive : ''
                      }`}
                      onClick={() => setTheme('dark')}
                    >
                      <Moon size={13} />
                      <span>Dark</span>
                    </button>
                  </div>
                </div>

                <div className={styles.divider} />

                <div className={styles.settingRow}>
                  <div>
                    <strong>Liquid Glass Style (macOS Tahoe)</strong>
                    <p>Clear increases refraction transparency; Tinted boosts contrast</p>
                  </div>
                  <div className={shared.segmented}>
                    <button
                      type="button"
                      className={`${shared.segBtn} ${
                        glassStyle === 'clear' ? shared.segBtnActive : ''
                      }`}
                      onClick={() => setGlassStyle('clear')}
                    >
                      Clear
                    </button>
                    <button
                      type="button"
                      className={`${shared.segBtn} ${
                        glassStyle === 'tinted' ? shared.segBtnActive : ''
                      }`}
                      onClick={() => setGlassStyle('tinted')}
                    >
                      Tinted
                    </button>
                  </div>
                </div>

                <div className={styles.divider} />

                <div className={styles.settingRow}>
                  <div>
                    <strong>Transparency Mode</strong>
                    <p>
                      {multipleTabsOpen
                        ? 'Automatically Off while multiple windows are open'
                        : isTransparencyOff
                        ? 'Off (Solid high-contrast surfaces)'
                        : 'On (Auto-disables when 2+ windows are open)'}
                    </p>
                  </div>
                  <div className={shared.segmented}>
                    <button
                      type="button"
                      className={`${shared.segBtn} ${
                        !reduceTransparency ? shared.segBtnActive : ''
                      }`}
                      onClick={() => setReduceTransparency(false)}
                    >
                      Auto
                    </button>
                    <button
                      type="button"
                      className={`${shared.segBtn} ${
                        reduceTransparency ? shared.segBtnActive : ''
                      }`}
                      onClick={() => setReduceTransparency(true)}
                    >
                      Always Off
                    </button>
                  </div>
                </div>
              </div>

              <div className={`${styles.settingCard} liquid-card`}>
                <strong>Accent Color</strong>
                <div className={styles.accentGrid}>
                  {ACCENTS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`${styles.accentChoice} ${
                        accent === item.id ? styles.accentActive : ''
                      }`}
                      onClick={() => setAccent(item.id)}
                    >
                      <span
                        className={styles.accentSwatch}
                        style={{ backgroundColor: item.color }}
                      />
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {pane === 'wallpaper' && (
            <div className={styles.paneStack}>
              <h2 className={styles.paneHeading}>Dynamic Liquid Wallpapers</h2>
              <div className={styles.wallpaperGrid}>
                {WALLPAPERS.map((wp) => (
                  <button
                    key={wp.id}
                    type="button"
                    className={`${styles.wpCard} liquid-card ${
                      wallpaper === wp.id ? styles.wpCardActive : ''
                    }`}
                    onClick={() => setWallpaper(wp.id)}
                  >
                    <div
                      className={styles.wpPreview}
                      style={{ background: wp.previewGradient }}
                    />
                    <strong>{wp.name}</strong>
                    <span>{wp.subtitle}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {pane === 'dock' && (
            <div className={styles.paneStack}>
              <h2 className={styles.paneHeading}>Desktop & Dock</h2>
              <div className={`${styles.settingCard} liquid-card`}>
                <div className={styles.settingRow}>
                  <div>
                    <strong>Dock Icon Size</strong>
                    <p>Current size: {dockSize}px</p>
                  </div>
                  <input
                    type="range"
                    min={40}
                    max={64}
                    value={dockSize}
                    onChange={(e) => setDockSize(Number(e.target.value))}
                    className={styles.slider}
                  />
                </div>

                <div className={styles.divider} />

                <div className={styles.settingRow}>
                  <div>
                    <strong>Dock Magnification</strong>
                    <p>Smoothly scale icons when hovering over the Dock</p>
                  </div>
                  <button
                    type="button"
                    className={`liquid-btn ${
                      dockMagnification ? 'liquid-btn-primary' : ''
                    }`}
                    onClick={() => setDockMagnification(!dockMagnification)}
                  >
                    {dockMagnification ? 'Enabled' : 'Disabled'}
                  </button>
                </div>

                <div className={styles.divider} />

                <div className={styles.settingRow}>
                  <div>
                    <strong>Display Brightness</strong>
                    <p>{brightness}% luminance</p>
                  </div>
                  <input
                    type="range"
                    min={45}
                    max={100}
                    value={brightness}
                    onChange={(e) => setBrightness(Number(e.target.value))}
                    className={styles.slider}
                  />
                </div>
              </div>
            </div>
          )}

          {pane === 'about' && (
            <div className={styles.paneStack}>
              <h2 className={styles.paneHeading}>General & Sound</h2>
              <div className={`${styles.settingCard} liquid-card`}>
                <div className={styles.settingRow}>
                  <div>
                    <strong>System Sound Effects</strong>
                    <p>Subtle Web Audio feedback on window & dock actions</p>
                  </div>
                  <button
                    type="button"
                    className={`liquid-btn ${
                      soundEnabled ? 'liquid-btn-primary' : ''
                    }`}
                    onClick={() => setSoundEnabled(!soundEnabled)}
                  >
                    <Volume2 size={14} />
                    <span>{soundEnabled ? 'On' : 'Muted'}</span>
                  </button>
                </div>

                <div className={styles.divider} />

                <div className={styles.settingRow}>
                  <div>
                    <strong>Architecture</strong>
                    <p>Next.js App Router + TypeScript + CSS Modules + Lightning CSS (No Tailwind)</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
