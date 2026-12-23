'use client';

import React, { useRef, useState } from 'react';
import {
  Maximize2,
  Minus,
  PanelLeft,
  PanelRight,
  Square,
  X,
} from 'lucide-react';
import { MacAppIcon } from '@/components/Icons/MacIcons';
import { useOS } from '@/context/OSContext';
import type { AppWindowState } from '@/types/os';
import styles from './Window.module.css';

interface WindowProps {
  win: AppWindowState;
  children: React.ReactNode;
}

type ResizeDirection = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';

export function Window({ win, children }: WindowProps) {
  const {
    activeWindowId,
    focusWindow,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    updateWindowPosition,
    updateWindowSize,
    tileWindow,
  } = useOS();

  const isFocused = activeWindowId === win.id && !win.isMinimized;
  const [tileMenuOpen, setTileMenuOpen] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const tileTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  if (!win.isOpen) return null;

  const handleDragStart = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if ((e.target as HTMLElement).closest('button')) return;
    if (win.isMaximized) return;

    focusWindow(win.id);
    setIsInteracting(true);
    const startX = e.clientX;
    const startY = e.clientY;
    const originX = win.position.x;
    const originY = win.position.y;

    const onMove = (ev: PointerEvent) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const nextX = Math.max(
        -win.size.width + 120,
        Math.min(vw - 120, originX + (ev.clientX - startX))
      );
      const nextY = Math.max(30, Math.min(vh - 96, originY + (ev.clientY - startY)));
      updateWindowPosition(win.id, { x: nextX, y: nextY });
    };

    const onUp = () => {
      setIsInteracting(false);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const handleResizeStart = (
    dir: ResizeDirection,
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    if (win.isMaximized) return;
    focusWindow(win.id);
    setIsInteracting(true);

    const startX = e.clientX;
    const startY = e.clientY;
    const startW = win.size.width;
    const startH = win.size.height;
    const startPosX = win.position.x;
    const startPosY = win.position.y;

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      let nextW = startW;
      let nextH = startH;
      let nextX = startPosX;
      let nextY = startPosY;

      if (dir.includes('e')) {
        nextW = Math.max(win.minSize.width, startW + dx);
      }
      if (dir.includes('s')) {
        nextH = Math.max(win.minSize.height, startH + dy);
      }
      if (dir.includes('w')) {
        const candidateW = Math.max(win.minSize.width, startW - dx);
        nextX = startPosX + (startW - candidateW);
        nextW = candidateW;
      }
      if (dir.includes('n')) {
        const candidateH = Math.max(win.minSize.height, startH - dy);
        const candidateY = Math.max(30, startPosY + (startH - candidateH));
        nextH = startH - (candidateY - startPosY);
        nextY = candidateY;
      }

      updateWindowSize(win.id, { width: nextW, height: nextH }, { x: nextX, y: nextY });
    };

    const onUp = () => {
      setIsInteracting(false);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const windowStyle: React.CSSProperties = win.isMaximized
    ? {
        top: 38,
        left: 10,
        width: 'calc(100vw - 20px)',
        height: 'calc(100dvh - 134px)',
        zIndex: win.zIndex,
      }
    : {
        top: win.position.y,
        left: win.position.x,
        width: win.size.width,
        height: win.size.height,
        zIndex: win.zIndex,
      };

  const openTilePopover = () => {
    if (tileTimerRef.current) clearTimeout(tileTimerRef.current);
    tileTimerRef.current = setTimeout(() => setTileMenuOpen(true), 220);
  };

  const closeTilePopover = () => {
    if (tileTimerRef.current) clearTimeout(tileTimerRef.current);
    tileTimerRef.current = setTimeout(() => setTileMenuOpen(false), 180);
  };

  return (
    <section
      className={`${styles.windowFrame} liquid-glass ${
        isFocused ? styles.focused : styles.unfocused
      } ${!isInteracting ? styles.smoothGeometry : ''} ${
        win.isMinimized ? styles.minimizedWindow : ''
      }`}
      style={windowStyle}
      onMouseDown={(e) => {
        if ((e.target as HTMLElement).closest('[data-traffic-controls]')) return;
        if (!win.isMinimized) focusWindow(win.id);
      }}
      aria-label={win.title}
      aria-hidden={win.isMinimized}
    >
      {/* Unified macOS Title Bar */}
      <header
        className={styles.titleBar}
        onPointerDown={handleDragStart}
        onDoubleClick={(e) => {
          if ((e.target as HTMLElement).closest('button')) return;
          maximizeWindow(win.id);
        }}
      >
        <div
          data-traffic-controls="true"
          className={`${styles.trafficLights} ${
            !isFocused ? styles.trafficMuted : ''
          }`}
          onDoubleClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            className={`${styles.trafficBtn} ${styles.closeBtn}`}
            onClick={(e) => {
              e.stopPropagation();
              setTileMenuOpen(false);
              closeWindow(win.id);
            }}
            aria-label={`Close ${win.title}`}
            title="Close"
          >
            <X size={8} strokeWidth={3} className={styles.trafficGlyph} />
          </button>

          <button
            type="button"
            className={`${styles.trafficBtn} ${styles.minBtn}`}
            onClick={(e) => {
              e.stopPropagation();
              setTileMenuOpen(false);
              minimizeWindow(win.id);
            }}
            aria-label={`Minimize ${win.title}`}
            title="Minimize"
          >
            <Minus size={8} strokeWidth={3} className={styles.trafficGlyph} />
          </button>

          <div
            className={styles.zoomWrapper}
            onMouseEnter={openTilePopover}
            onMouseLeave={closeTilePopover}
          >
            <button
              type="button"
              className={`${styles.trafficBtn} ${styles.maxBtn}`}
              onClick={(e) => {
                e.stopPropagation();
                setTileMenuOpen(false);
                maximizeWindow(win.id);
              }}
              aria-label={win.isMaximized ? `Restore ${win.title}` : `Maximize ${win.title}`}
              title={win.isMaximized ? 'Restore Window' : 'Maximize / Hover for Tiling'}
            >
              <Maximize2 size={7} strokeWidth={2.8} className={styles.trafficGlyph} />
            </button>

            {tileMenuOpen && !win.isMinimized && (
              <div
                className={`${styles.tilePopover} liquid-popover`}
                onMouseEnter={() => {
                  if (tileTimerRef.current) clearTimeout(tileTimerRef.current);
                }}
                onMouseLeave={closeTilePopover}
              >
                <span className={styles.tileHeading}>Move & Resize</span>
                <div className={styles.tileGrid}>
                  <button
                    type="button"
                    className={styles.tileOption}
                    onClick={(e) => {
                      e.stopPropagation();
                      setTileMenuOpen(false);
                      tileWindow(win.id, 'left');
                    }}
                    title="Tile Left"
                  >
                    <PanelLeft size={16} />
                    <span>Left</span>
                  </button>
                  <button
                    type="button"
                    className={styles.tileOption}
                    onClick={(e) => {
                      e.stopPropagation();
                      setTileMenuOpen(false);
                      tileWindow(win.id, 'right');
                    }}
                    title="Tile Right"
                  >
                    <PanelRight size={16} />
                    <span>Right</span>
                  </button>
                  <button
                    type="button"
                    className={styles.tileOption}
                    onClick={(e) => {
                      e.stopPropagation();
                      setTileMenuOpen(false);
                      tileWindow(win.id, 'center');
                    }}
                    title="Center"
                  >
                    <Square size={15} />
                    <span>Center</span>
                  </button>
                  <button
                    type="button"
                    className={styles.tileOption}
                    onClick={(e) => {
                      e.stopPropagation();
                      setTileMenuOpen(false);
                      maximizeWindow(win.id);
                    }}
                    title={win.isMaximized ? 'Restore' : 'Fill Screen'}
                  >
                    <Maximize2 size={15} />
                    <span>{win.isMaximized ? 'Restore' : 'Fill'}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className={styles.titleCluster}>
          <MacAppIcon appId={win.appId} size={16} />
          <span className={styles.windowTitle}>{win.title}</span>
        </div>

        <div className={styles.titleSpacer} />
      </header>

      {/* App Content Body */}
      <div className={styles.windowBody}>{children}</div>

      {/* 8-Way Resize Handles */}
      {!win.isMaximized && !win.isMinimized && (
        <>
          <div className={styles.resizeN} onPointerDown={(e) => handleResizeStart('n', e)} />
          <div className={styles.resizeS} onPointerDown={(e) => handleResizeStart('s', e)} />
          <div className={styles.resizeE} onPointerDown={(e) => handleResizeStart('e', e)} />
          <div className={styles.resizeW} onPointerDown={(e) => handleResizeStart('w', e)} />
          <div className={styles.resizeNW} onPointerDown={(e) => handleResizeStart('nw', e)} />
          <div className={styles.resizeNE} onPointerDown={(e) => handleResizeStart('ne', e)} />
          <div className={styles.resizeSW} onPointerDown={(e) => handleResizeStart('sw', e)} />
          <div className={styles.resizeSE} onPointerDown={(e) => handleResizeStart('se', e)} />
        </>
      )}
    </section>
  );
}
