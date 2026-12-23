'use client';

import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Command,
  FileText,
  FolderGit2,
  Palette,
  Search,
  Sparkles,
} from 'lucide-react';
import { APP_REGISTRY } from '@/data/apps';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { MacAppIcon } from '@/components/Icons/MacIcons';
import { useOS } from '@/context/OSContext';
import type { AppId } from '@/types/os';
import styles from './Spotlight.module.css';

interface SearchResultItem {
  id: string;
  kind: 'app' | 'project' | 'skill' | 'action';
  title: string;
  subtitle: string;
  appId?: AppId;
  onSelect: () => void;
}

export function Spotlight() {
  const {
    spotlightOpen,
    setSpotlightOpen,
    openApp,
    toggleTheme,
    toggleGlassStyle,
    cycleWallpaper,
    lockOS,
  } = useOS();

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const items: SearchResultItem[] = useMemo(() => {
    const appEntries: SearchResultItem[] = (Object.keys(APP_REGISTRY) as AppId[]).map(
      (appId) => {
        const def = APP_REGISTRY[appId];
        return {
          id: `app-${appId}`,
          kind: 'app',
          title: def.name,
          subtitle: def.tagline,
          appId,
          onSelect: () => openApp(appId),
        };
      }
    );

    const projectEntries: SearchResultItem[] = PORTFOLIO_DATA.projects.map((p) => ({
      id: `proj-${p.id}`,
      kind: 'project',
      title: p.title,
      subtitle: `${p.category} · ${p.subtitle}`,
      onSelect: () => openApp('safari', { projectId: p.id }),
    }));

    const skillEntries: SearchResultItem[] = PORTFOLIO_DATA.skills.flatMap((g) =>
      g.items.map((sk) => ({
        id: `skill-${sk.name}`,
        kind: 'skill',
        title: sk.name,
        subtitle: `${g.category} · ${sk.years}`,
        onSelect: () => openApp('skills'),
      }))
    );

    const actionEntries: SearchResultItem[] = [
      {
        id: 'act-theme',
        kind: 'action',
        title: 'Toggle Dark / Light Appearance',
        subtitle: 'System Action · Switch Liquid Glass mode',
        onSelect: () => {
          toggleTheme();
          setSpotlightOpen(false);
        },
      },
      {
        id: 'act-glass',
        kind: 'action',
        title: 'Switch Clear / Tinted Liquid Glass',
        subtitle: 'System Action · Adjust window translucency',
        onSelect: () => {
          toggleGlassStyle();
          setSpotlightOpen(false);
        },
      },
      {
        id: 'act-wp',
        kind: 'action',
        title: 'Cycle Desktop Wallpaper',
        subtitle: 'System Action · Change Tahoe Liquid backdrop',
        onSelect: () => {
          cycleWallpaper();
          setSpotlightOpen(false);
        },
      },
      {
        id: 'act-lock',
        kind: 'action',
        title: 'Lock Screen',
        subtitle: 'System Action · Sleep portfolio session',
        onSelect: () => lockOS(),
      },
    ];

    return [...appEntries, ...projectEntries, ...actionEntries, ...skillEntries];
  }, [cycleWallpaper, lockOS, openApp, setSpotlightOpen, toggleGlassStyle, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 10);
    return items
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q)
      )
      .slice(0, 10);
  }, [items, query]);

  if (!spotlightOpen) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      e.preventDefault();
      filtered[selectedIndex].onSelect();
      setQuery('');
      setSelectedIndex(0);
    }
  };

  return (
    <div
      className={styles.backdrop}
      onClick={() => setSpotlightOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Spotlight Search"
    >
      <div
        className={`${styles.spotlightBox} liquid-popover`}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className={styles.searchHeader}>
          <Search size={19} className={styles.searchIcon} />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Spotlight Search — apps, projects, skills, or actions..."
            className={styles.searchInput}
            autoFocus
          />
          <span className={styles.escBadge}>ESC</span>
        </div>

        <div className={`${styles.resultsList} mac-scroll`}>
          {filtered.length === 0 ? (
            <div className={styles.emptyState}>
              No matches for &ldquo;{query}&rdquo; — try &ldquo;Safari&rdquo;, &ldquo;Next.js&rdquo;, or &ldquo;Dark&rdquo;.
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`${styles.resultRow} ${
                  idx === selectedIndex ? styles.resultSelected : ''
                }`}
                onMouseEnter={() => setSelectedIndex(idx)}
                onClick={() => {
                  item.onSelect();
                  setQuery('');
                  setSelectedIndex(0);
                }}
              >
                <div className={styles.resultGlyph}>
                  {item.appId ? (
                    <MacAppIcon appId={item.appId} size={28} />
                  ) : item.kind === 'project' ? (
                    <FolderGit2 size={18} />
                  ) : item.kind === 'skill' ? (
                    <Sparkles size={18} />
                  ) : item.kind === 'action' ? (
                    <Palette size={18} />
                  ) : (
                    <FileText size={18} />
                  )}
                </div>
                <div className={styles.resultText}>
                  <span className={styles.resultTitle}>{item.title}</span>
                  <span className={styles.resultSubtitle}>{item.subtitle}</span>
                </div>
                <ArrowRight size={14} className={styles.enterArrow} />
              </button>
            ))
          )}
        </div>

        <div className={styles.footerBar}>
          <span>
            <Command size={11} /> K to toggle
          </span>
          <span>↑↓ Navigate · ↵ Open</span>
        </div>
      </div>
    </div>
  );
}
