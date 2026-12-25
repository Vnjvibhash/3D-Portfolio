'use client';

import React from 'react';
import { useOS } from '@/context/OSContext';
import styles from './WallpaperLayer.module.css';

export function WallpaperLayer() {
  const { wallpaper, brightness, theme } = useOS();

  const dimOpacity = Math.max(0, Math.min(0.65, (100 - brightness) / 100));

  return (
    <div
      className={`${styles.wallpaperRoot} ${styles[wallpaper]} ${
        theme === 'dark' ? styles.darkMode : styles.lightMode
      } no-print`}
      aria-hidden="true"
    >
      {/* Animated fluid liquid ribbons & caustic blobs */}
      <div className={styles.liquidOrbOne} />
      <div className={styles.liquidOrbTwo} />
      <div className={styles.liquidOrbThree} />

      {/* Organic Apple-style curved liquid glass horizon sweep */}
      <svg
        className={styles.horizonWaves}
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="waveGrad1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.04)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.16)" />
          </linearGradient>
          <linearGradient id="waveGrad2" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
          </linearGradient>
        </defs>
        <path
          d="M-120,620 C240,460 540,760 880,520 C1140,340 1320,440 1560,260 L1560,960 L-120,960 Z"
          fill="url(#waveGrad1)"
        />
        <path
          d="M-120,760 C280,620 620,860 980,650 C1240,500 1380,580 1560,440 L1560,960 L-120,960 Z"
          fill="url(#waveGrad2)"
        />
      </svg>

      {/* Brightness dimmer controlled from Control Center */}
      {dimOpacity > 0 && (
        <div
          className={styles.brightnessDimmer}
          style={{ opacity: dimOpacity }}
        />
      )}
    </div>
  );
}
