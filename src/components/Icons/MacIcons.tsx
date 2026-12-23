'use client';

import React from 'react';
import type { AppId, DesktopIconItem } from '@/types/os';

interface MacAppIconProps {
  appId: AppId;
  size?: number;
  trashFull?: boolean;
}

export function MacAppIcon({
  appId,
  size = 48,
  trashFull = true,
}: MacAppIconProps) {
  const commonStyle: React.CSSProperties = {
    width: size,
    height: size,
    display: 'block',
    filter:
      'drop-shadow(0 10px 16px rgba(0, 0, 0, 0.36)) drop-shadow(0 2px 4px rgba(0, 0, 0, 0.22))',
    flexShrink: 0,
  };

  switch (appId) {
    case 'finder':
      return (
        <svg viewBox="0 0 64 64" style={commonStyle} aria-hidden="true">
          <defs>
            <linearGradient id="finderLeft" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
            <linearGradient id="finderRight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="56" height="56" rx="15" fill="url(#finderRight)" />
          <path
            d="M19 4 H34 C30 22 29 36 33 43 H26 L26 60 H19 C10.7 60 4 53.3 4 45 V19 C4 10.7 10.7 4 19 4 Z"
            fill="url(#finderLeft)"
          />
          <rect x="4.5" y="4.5" width="55" height="55" rx="14.5" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1" />
          {/* Eyes */}
          <rect x="19" y="21" width="3.5" height="8" rx="1.75" fill="#0f172a" />
          <rect x="41.5" y="21" width="3.5" height="8" rx="1.75" fill="#0f172a" />
          {/* Smile */}
          <path
            d="M17 42 C24 49 40 49 47 42"
            fill="none"
            stroke="#0f172a"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'about':
      return (
        <svg viewBox="0 0 64 64" style={commonStyle} aria-hidden="true">
          <defs>
            <linearGradient id="notesTop" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
            <linearGradient id="notesBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f1f5f9" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="56" height="56" rx="15" fill="url(#notesBody)" />
          <path d="M4 19 C4 10.7 10.7 4 19 4 H45 C53.3 4 60 10.7 60 19 V21 H4 V19 Z" fill="url(#notesTop)" />
          <line x1="12" y1="30" x2="52" y2="30" stroke="#cbd5e1" strokeWidth="1.6" />
          <line x1="12" y1="39" x2="52" y2="39" stroke="#cbd5e1" strokeWidth="1.6" />
          <line x1="12" y1="48" x2="40" y2="48" stroke="#cbd5e1" strokeWidth="1.6" />
          <rect x="4.5" y="4.5" width="55" height="55" rx="14.5" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="1" />
        </svg>
      );

    case 'safari':
      return (
        <svg viewBox="0 0 64 64" style={commonStyle} aria-hidden="true">
          <defs>
            <linearGradient id="safariBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
            <radialGradient id="safariDial" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="65%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </radialGradient>
          </defs>
          <rect x="4" y="4" width="56" height="56" rx="15" fill="url(#safariBg)" />
          <circle cx="32" cy="32" r="23" fill="url(#safariDial)" />
          <circle cx="32" cy="32" r="20" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" strokeDasharray="2 3" />
          {/* Compass Needle */}
          <polygon points="32,32 45,19 36,36" fill="#ef4444" />
          <polygon points="32,32 19,45 28,28" fill="#ffffff" />
          <circle cx="32" cy="32" r="2.5" fill="#e2e8f0" />
          <rect x="4.5" y="4.5" width="55" height="55" rx="14.5" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="1" />
        </svg>
      );

    case 'skills':
      return (
        <svg viewBox="0 0 64 64" style={commonStyle} aria-hidden="true">
          <defs>
            <linearGradient id="actBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#090d16" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="56" height="56" rx="15" fill="url(#actBg)" />
          <rect x="10" y="13" width="44" height="38" rx="7" fill="rgba(16,185,129,0.1)" stroke="rgba(52,211,153,0.28)" strokeWidth="1" />
          <polyline
            points="12,35 21,35 26,20 32,45 38,26 43,35 52,35"
            fill="none"
            stroke="#34d399"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="43" cy="35" r="2.5" fill="#a7f3d0" />
          <rect x="4.5" y="4.5" width="55" height="55" rx="14.5" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
        </svg>
      );

    case 'terminal':
      return (
        <svg viewBox="0 0 64 64" style={commonStyle} aria-hidden="true">
          <defs>
            <linearGradient id="termBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#27272a" />
              <stop offset="100%" stopColor="#09090b" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="56" height="56" rx="15" fill="url(#termBg)" />
          <rect x="7" y="7" width="50" height="50" rx="12" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <polyline
            points="17,22 27,30 17,38"
            fill="none"
            stroke="#f8fafc"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="31"
            y1="40"
            x2="45"
            y2="40"
            stroke="#f43f5e"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <rect x="4.5" y="4.5" width="55" height="55" rx="14.5" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
        </svg>
      );

    case 'mail':
      return (
        <svg viewBox="0 0 64 64" style={commonStyle} aria-hidden="true">
          <defs>
            <linearGradient id="mailBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="56" height="56" rx="15" fill="url(#mailBg)" />
          <rect x="13" y="19" width="38" height="26" rx="5" fill="#ffffff" />
          <polyline
            points="14,21 32,35 50,21"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="4.5" y="4.5" width="55" height="55" rx="14.5" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
        </svg>
      );

    case 'preview':
      return (
        <svg viewBox="0 0 64 64" style={commonStyle} aria-hidden="true">
          <defs>
            <linearGradient id="prevBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fb7185" />
              <stop offset="100%" stopColor="#e11d48" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="56" height="56" rx="15" fill="url(#prevBg)" />
          <rect x="16" y="12" width="32" height="40" rx="5" fill="#ffffff" />
          <rect x="22" y="19" width="20" height="3.2" rx="1.6" fill="#e11d48" />
          <rect x="22" y="26" width="16" height="2.4" rx="1.2" fill="#94a3b8" />
          <rect x="22" y="32" width="20" height="2.4" rx="1.2" fill="#cbd5e1" />
          <rect x="22" y="38" width="14" height="2.4" rx="1.2" fill="#cbd5e1" />
          <circle cx="44" cy="44" r="9" fill="#0f172a" stroke="#ffffff" strokeWidth="2" />
          <circle cx="43" cy="43" r="3.5" fill="none" stroke="#ffffff" strokeWidth="1.8" />
          <line x1="45.8" y1="45.8" x2="48.5" y2="48.5" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="4.5" y="4.5" width="55" height="55" rx="14.5" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1" />
        </svg>
      );

    case 'settings':
      return (
        <svg viewBox="0 0 64 64" style={commonStyle} aria-hidden="true">
          <defs>
            <linearGradient id="setBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#64748b" />
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="56" height="56" rx="15" fill="url(#setBg)" />
          <circle cx="32" cy="32" r="16" fill="none" stroke="#1e293b" strokeWidth="6" strokeDasharray="6 4.5" />
          <circle cx="32" cy="32" r="11.5" fill="#334155" />
          <circle cx="32" cy="32" r="5" fill="#f8fafc" />
          <rect x="4.5" y="4.5" width="55" height="55" rx="14.5" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1" />
        </svg>
      );

    case 'trash':
      return (
        <svg viewBox="0 0 64 64" style={commonStyle} aria-hidden="true">
          <defs>
            <linearGradient id="trashGlass" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.82)" />
              <stop offset="100%" stopColor="rgba(148,163,184,0.7)" />
            </linearGradient>
          </defs>
          <rect x="13" y="14" width="38" height="42" rx="8" fill="url(#trashGlass)" stroke="rgba(255,255,255,0.85)" strokeWidth="1.5" />
          <ellipse cx="32" cy="14" rx="19" ry="5" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1" />
          {trashFull && (
            <>
              <path d="M21 15 L25 9 L31 13 L37 8 L43 15 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
              <circle cx="26" cy="36" r="5" fill="rgba(255,255,255,0.55)" />
              <circle cx="37" cy="40" r="6" fill="rgba(241,245,249,0.65)" />
            </>
          )}
          <line x1="24" y1="24" x2="24" y2="48" stroke="rgba(100,116,139,0.35)" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="32" y1="24" x2="32" y2="48" stroke="rgba(100,116,139,0.35)" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="40" y1="24" x2="40" y2="48" stroke="rgba(100,116,139,0.35)" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
  }
}

export function DesktopItemGlyph({
  kind,
  size = 54,
}: {
  kind: DesktopIconItem['kind'];
  size?: number;
}) {
  const commonStyle: React.CSSProperties = {
    width: size,
    height: size,
    filter:
      'drop-shadow(0 12px 18px rgba(0,0,0,0.42)) drop-shadow(0 3px 5px rgba(0,0,0,0.24))',
  };

  if (kind === 'folder') {
    return (
      <svg viewBox="0 0 64 64" style={commonStyle} aria-hidden="true">
        <defs>
          <linearGradient id="macFolderBack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
          <linearGradient id="macFolderFront" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#93c5fd" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
        <path d="M6 15 C6 11.7 8.7 9 12 9 H24 L29 14 H52 C55.3 14 58 16.7 58 20 V24 H6 V15 Z" fill="url(#macFolderBack)" />
        <rect x="6" y="18" width="52" height="36" rx="7" fill="url(#macFolderFront)" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
        <line x1="8" y1="22" x2="56" y2="22" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
      </svg>
    );
  }

  if (kind === 'drive') {
    return (
      <svg viewBox="0 0 64 64" style={commonStyle} aria-hidden="true">
        <defs>
          <linearGradient id="macDrive" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f1f5f9" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>
        </defs>
        <rect x="10" y="14" width="44" height="36" rx="9" fill="url(#macDrive)" stroke="rgba(255,255,255,0.8)" strokeWidth="1.2" />
        <rect x="14" y="38" width="36" height="7" rx="3.5" fill="#475569" />
        <circle cx="44" cy="41.5" r="1.8" fill="#34d399" />
      </svg>
    );
  }

  if (kind === 'document') {
    return (
      <svg viewBox="0 0 64 64" style={commonStyle} aria-hidden="true">
        <path d="M14 8 H41 L52 19 V52 C52 54.8 49.8 57 47 57 H14 C11.2 57 9 54.8 9 52 V13 C9 10.2 11.2 8 14 8 Z" fill="#f8fafc" stroke="rgba(255,255,255,0.8)" strokeWidth="1" />
        <path d="M41 8 V19 H52 Z" fill="#cbd5e1" />
        <rect x="16" y="25" width="24" height="3.2" rx="1.6" fill="#e11d48" />
        <rect x="16" y="33" width="28" height="2.4" rx="1.2" fill="#94a3b8" />
        <rect x="16" y="39" width="22" height="2.4" rx="1.2" fill="#cbd5e1" />
        <rect x="16" y="45" width="26" height="2.4" rx="1.2" fill="#cbd5e1" />
      </svg>
    );
  }

  return <MacAppIcon appId="terminal" size={size} />;
}
