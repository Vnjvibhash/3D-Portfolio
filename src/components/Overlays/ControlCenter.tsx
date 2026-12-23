'use client';

import React from 'react';
import {
  Bluetooth,
  Droplets,
  Lock,
  Moon,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
  Wifi,
} from 'lucide-react';
import { WALLPAPERS } from '@/data/portfolio';
import { useOS } from '@/context/OSContext';
import type { AccentColor } from '@/types/os';
import styles from './ControlCenter.module.css';

const ACCENT_OPTIONS: { id: AccentColor; color: string; label: string }[] = [
  { id: 'crimson', color: '#e11d48', label: 'Brand Crimson' },
  { id: 'blue', color: '#007aff', label: 'macOS Blue' },
  { id: 'purple', color: '#af52de', label: 'Purple' },
  { id: 'emerald', color: '#10b981', label: 'Emerald' },
  { id: 'amber', color: '#f59e0b', label: 'Amber' },
  { id: 'graphite', color: '#64748b', label: 'Graphite' },
];

export function ControlCenter() {
  const {
    controlCenterOpen,
    setControlCenterOpen,
    theme,
    toggleTheme,
    glassStyle,
    toggleGlassStyle,
    setReduceTransparency,
    multipleTabsOpen,
    isTransparencyOff,
    accent,
    setAccent,
    wallpaper,
    setWallpaper,
    brightness,
    setBrightness,
    soundEnabled,
    setSoundEnabled,
    wifiEnabled,
    setWifiEnabled,
    bluetoothEnabled,
    setBluetoothEnabled,
    dndEnabled,
    setDndEnabled,
    lockOS,
    showToast,
  } = useOS();

  if (!controlCenterOpen) return null;

  return (
    <div
      className={styles.overlayWrap}
      onClick={() => setControlCenterOpen(false)}
    >
      <aside
        className={`${styles.panel} liquid-popover`}
        onClick={(e) => e.stopPropagation()}
        aria-label="Control Center"
      >
        <div className={styles.topGrid}>
          {/* Connectivity Block */}
          <div className={`${styles.blockCard} liquid-card`}>
            <button
              type="button"
              className={styles.toggleRow}
              onClick={() => setWifiEnabled(!wifiEnabled)}
            >
              <span
                className={`${styles.circleIcon} ${
                  wifiEnabled ? styles.iconOn : ''
                }`}
              >
                <Wifi size={14} />
              </span>
              <span className={styles.rowLabels}>
                <strong>Wi-Fi</strong>
                <small>{wifiEnabled ? 'Home Fiber' : 'Off'}</small>
              </span>
            </button>

            <button
              type="button"
              className={styles.toggleRow}
              onClick={() => setBluetoothEnabled(!bluetoothEnabled)}
            >
              <span
                className={`${styles.circleIcon} ${
                  bluetoothEnabled ? styles.iconOn : ''
                }`}
              >
                <Bluetooth size={14} />
              </span>
              <span className={styles.rowLabels}>
                <strong>Bluetooth</strong>
                <small>{bluetoothEnabled ? 'On' : 'Off'}</small>
              </span>
            </button>

            <button
              type="button"
              className={styles.toggleRow}
              onClick={() => setDndEnabled(!dndEnabled)}
            >
              <span
                className={`${styles.circleIcon} ${
                  dndEnabled ? styles.iconOnPurple : ''
                }`}
              >
                <Moon size={14} />
              </span>
              <span className={styles.rowLabels}>
                <strong>Focus</strong>
                <small>{dndEnabled ? 'Do Not Disturb' : 'Off'}</small>
              </span>
            </button>
          </div>

          {/* Appearance & Glass Mode Block */}
          <div className={styles.rightStack}>
            <button
              type="button"
              className={`${styles.wideTile} liquid-card`}
              onClick={toggleTheme}
            >
              <span className={`${styles.circleIcon} ${styles.iconOn}`}>
                {theme === 'dark' ? <Moon size={14} /> : <Sun size={14} />}
              </span>
              <span className={styles.rowLabels}>
                <strong>{theme === 'dark' ? 'Dark Glass' : 'Light Glass'}</strong>
                <small>Tap to switch</small>
              </span>
            </button>

            <div className={styles.splitTiles}>
              <button
                type="button"
                className={`${styles.miniTile} liquid-card`}
                onClick={() => {
                  if (multipleTabsOpen) {
                    showToast('Transparency Mode is Off while multiple windows are open');
                    return;
                  }
                  if (isTransparencyOff) {
                    setReduceTransparency(false);
                  } else {
                    toggleGlassStyle();
                  }
                }}
                title={
                  multipleTabsOpen
                    ? 'Transparency automatically turned off while multiple windows are open'
                    : 'Switch Liquid Glass Clear vs Tinted'
                }
              >
                <Droplets size={15} />
                <span>
                  {isTransparencyOff
                    ? 'Solid'
                    : glassStyle === 'clear'
                    ? 'Clear'
                    : 'Tinted'}
                </span>
              </button>

              <button
                type="button"
                className={`${styles.miniTile} liquid-card`}
                onClick={() => setSoundEnabled(!soundEnabled)}
                title="Toggle OS Sound Effects"
              >
                {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
                <span>{soundEnabled ? 'Sound On' : 'Muted'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Display Brightness Slider */}
        <div className={`${styles.sliderCard} liquid-card`}>
          <div className={styles.sliderHead}>
            <Sun size={13} />
            <span>Display Brightness</span>
            <span className={styles.sliderVal}>{brightness}%</span>
          </div>
          <input
            type="range"
            min={45}
            max={100}
            value={brightness}
            onChange={(e) => setBrightness(Number(e.target.value))}
            className={styles.rangeInput}
            aria-label="Display Brightness"
          />
        </div>

        {/* Accent Color Swatches */}
        <div className={`${styles.sliderCard} liquid-card`}>
          <div className={styles.sliderHead}>
            <Sparkles size={13} />
            <span>System Accent</span>
          </div>
          <div className={styles.swatchRow}>
            {ACCENT_OPTIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`${styles.swatchBtn} ${
                  accent === item.id ? styles.swatchSelected : ''
                }`}
                style={{ backgroundColor: item.color }}
                onClick={() => setAccent(item.id)}
                title={item.label}
                aria-label={item.label}
              />
            ))}
          </div>
        </div>

        {/* Quick Wallpaper Picker */}
        <div className={`${styles.sliderCard} liquid-card`}>
          <div className={styles.sliderHead}>
            <span>Liquid Wallpaper</span>
          </div>
          <div className={styles.wpStrip}>
            {WALLPAPERS.map((wp) => (
              <button
                key={wp.id}
                type="button"
                className={`${styles.wpDot} ${
                  wallpaper === wp.id ? styles.wpSelected : ''
                }`}
                style={{ background: wp.previewGradient }}
                onClick={() => setWallpaper(wp.id)}
                title={wp.name}
                aria-label={wp.name}
              />
            ))}
          </div>
        </div>

        <button type="button" className={styles.lockFooterBtn} onClick={lockOS}>
          <Lock size={13} />
          <span>Lock Screen</span>
        </button>
      </aside>
    </div>
  );
}
