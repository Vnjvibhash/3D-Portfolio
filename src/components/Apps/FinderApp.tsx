'use client';

import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Compass,
  Cpu,
  ExternalLink,
  FileText,
  Folder,
  FolderGit2,
  Globe,
  GraduationCap,
  LayoutGrid,
  Link2,
  List,
  Mail,
  Palette,
  Search,
  Sparkles,
  Terminal,
  User,
  X,
} from 'lucide-react';
import { APP_REGISTRY } from '@/data/apps';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { MacAppIcon } from '@/components/Icons/MacIcons';
import { useOS } from '@/context/OSContext';
import type { AppId, FinderFilter } from '@/types/os';
import shared from './AppsShared.module.css';
import styles from './FinderApp.module.css';

type EntryKind =
  | 'section'
  | 'project'
  | 'experience'
  | 'education'
  | 'skill'
  | 'link'
  | 'action';

interface FinderEntry {
  id: string;
  kind: EntryKind;
  title: string;
  subtitle: string;
  badge: string;
  meta: string;
  description: string;
  highlights: string[];
  tags: string[];
  searchCorpus: string;
  gradient: string;
  appIconId?: AppId;
  projectCategory?: string;
  featured?: boolean;
  actionLabel: string;
  externalUrl?: string;
  onNavigate: () => void;
}

const FOLDER_LABELS: Record<FinderFilter, string> = {
  'all-site': 'Entire Website',
  apps: 'Website Sections & Apps',
  all: `All Projects (${PORTFOLIO_DATA.projects.length})`,
  featured: 'Featured Projects',
  experience: `Work Experience (${PORTFOLIO_DATA.experience.length})`,
  education: 'Education & Honors',
  skills: 'Tech Stack & Skills',
  links: 'Contact & Social Links',
  'Flutter & Mobile': 'Flutter & Mobile',
  'Web & Full-Stack': 'Web & Full-Stack',
  'Backend & APIs': 'Backend & APIs',
  'Android Native': 'Android Native',
};

export function FinderApp() {
  const {
    openApp,
    finderFilter: filter,
    setFinderFilter: setFilter,
    toggleTheme,
    toggleGlassStyle,
    cycleWallpaper,
    setSpotlightOpen,
    setLaunchpadOpen,
  } = useOS();

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string>('proj-shop-orbit');
  const [history, setHistory] = useState<FinderFilter[]>(['all-site']);
  const [historyIndex, setHistoryIndex] = useState(0);

  const navigateFolder = (nextFilter: FinderFilter) => {
    setFilter(nextFilter);
    setSearch('');
    const nextHistory = [...history.slice(0, historyIndex + 1), nextFilter];
    setHistory(nextHistory);
    setHistoryIndex(nextHistory.length - 1);
  };

  const canGoBack = historyIndex > 0;
  const canGoForward = historyIndex < history.length - 1;

  const goBack = () => {
    if (!canGoBack) return;
    const prevIdx = historyIndex - 1;
    setHistoryIndex(prevIdx);
    setFilter(history[prevIdx]);
    setSearch('');
  };

  const goForward = () => {
    if (!canGoForward) return;
    const nextIdx = historyIndex + 1;
    setHistoryIndex(nextIdx);
    setFilter(history[nextIdx]);
    setSearch('');
  };

  const siteEntries: FinderEntry[] = useMemo(() => {
    const sections: FinderEntry[] = [
      {
        id: 'sec-overview',
        kind: 'section',
        title: 'About Me & Overview',
        subtitle: `${PORTFOLIO_DATA.identity.fullName} · ${PORTFOLIO_DATA.identity.role}`,
        badge: 'Section',
        meta: 'Notes App',
        description: PORTFOLIO_DATA.identity.bio[0],
        highlights: PORTFOLIO_DATA.identity.bio,
        tags: ['Bio', 'Profile', 'Overview', 'About'],
        searchCorpus: `about me overview bio profile ${PORTFOLIO_DATA.identity.fullName} ${PORTFOLIO_DATA.identity.role} ${PORTFOLIO_DATA.identity.bio.join(' ')}`,
        gradient: 'linear-gradient(135deg, #f59e0b 0%, #e11d48 100%)',
        appIconId: 'about',
        actionLabel: 'Open About Overview',
        onNavigate: () => openApp('about', { aboutSection: 'overview' }),
      },
      {
        id: 'sec-experience',
        kind: 'section',
        title: 'Work Experience Timeline',
        subtitle: `${PORTFOLIO_DATA.experience.length} roles · Cogent, Innovateria, Connectwings`,
        badge: 'Section',
        meta: 'Notes App',
        description:
          'Complete LinkedIn work experience across Team Leadership, Finance Ops, Startup Founder, Freelance Mobile/Web, and Android Engineering.',
        highlights: PORTFOLIO_DATA.experience
          .slice(0, 4)
          .map((e) => `${e.role} @ ${e.company} (${e.period})`),
        tags: ['Work', 'Career', 'Jobs', 'LinkedIn', 'Timeline'],
        searchCorpus: 'work experience career jobs timeline linkedin history roles',
        gradient: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
        appIconId: 'about',
        actionLabel: 'Open Experience',
        onNavigate: () => openApp('about', { aboutSection: 'experience' }),
      },
      {
        id: 'sec-education',
        kind: 'section',
        title: 'Education & Achievements',
        subtitle: 'Chandigarh University (B.E. CSE) & Diploma in CSE',
        badge: 'Section',
        meta: 'Notes App',
        description:
          'Academic Gold Medalist, 1st Runner-Up at Rajasthan IT Day Hackathon (2023), and Computer Science Engineering degrees.',
        highlights: PORTFOLIO_DATA.education.map(
          (ed) => `${ed.degree} — ${ed.institution} (${ed.period})`
        ),
        tags: ['Education', 'College', 'Degree', 'Gold Medal', 'Hackathon'],
        searchCorpus: 'education degree university college gold medal hackathon chandigarh',
        gradient: 'linear-gradient(135deg, #059669 0%, #0ea5e9 100%)',
        appIconId: 'about',
        actionLabel: 'Open Education',
        onNavigate: () => openApp('about', { aboutSection: 'education' }),
      },
      {
        id: 'sec-safari',
        kind: 'section',
        title: 'Safari — Project Case Studies',
        subtitle: `Interactive browser view for all ${PORTFOLIO_DATA.projects.length} projects`,
        badge: 'App',
        meta: 'Safari',
        description: APP_REGISTRY.safari.tagline,
        highlights: PORTFOLIO_DATA.projects.slice(0, 4).map((p) => p.title),
        tags: ['Projects', 'Browser', 'Demos', 'Case Studies'],
        searchCorpus: 'safari browser case studies project demos portfolio work',
        gradient: 'linear-gradient(135deg, #0284c7 0%, #38bdf8 100%)',
        appIconId: 'safari',
        actionLabel: 'Launch Safari',
        onNavigate: () => openApp('safari'),
      },
      {
        id: 'sec-skills',
        kind: 'section',
        title: 'Activity Monitor — Tech Stack',
        subtitle: 'Flutter, React, Next.js, Node.js, Android, Firebase, SQL',
        badge: 'App',
        meta: 'Skills',
        description: APP_REGISTRY.skills.tagline,
        highlights: PORTFOLIO_DATA.skills.map((s) => `${s.category} (${s.cpuLoad}%)`),
        tags: ['Skills', 'Tech Stack', 'Activity Monitor', 'Languages'],
        searchCorpus: 'skills tech stack activity monitor frameworks languages tools',
        gradient: 'linear-gradient(135deg, #10b981 0%, #0f766e 100%)',
        appIconId: 'skills',
        actionLabel: 'Open Tech Stack',
        onNavigate: () => openApp('skills'),
      },
      {
        id: 'sec-resume',
        kind: 'section',
        title: 'Resume.pdf — Printable CV',
        subtitle: 'Zoomable & Print-Ready Curriculum Vitae',
        badge: 'Document',
        meta: 'Preview App',
        description: APP_REGISTRY.preview.tagline,
        highlights: [
          'Includes full experience, selected projects, skills, and education.',
          'Supports zoom controls and direct Print / Save as PDF.',
        ],
        tags: ['Resume', 'CV', 'PDF', 'Print', 'Download'],
        searchCorpus: 'resume cv pdf download print preview curriculum vitae',
        gradient: 'linear-gradient(135deg, #e11d48 0%, #fb7185 100%)',
        appIconId: 'preview',
        actionLabel: 'Open Resume PDF',
        onNavigate: () => openApp('preview'),
      },
      {
        id: 'sec-mail',
        kind: 'section',
        title: 'Mail — Contact & Hire Me',
        subtitle: `${PORTFOLIO_DATA.identity.email} · Direct inquiry composer`,
        badge: 'App',
        meta: 'Mail App',
        description: APP_REGISTRY.mail.tagline,
        highlights: [
          `Direct Email: ${PORTFOLIO_DATA.identity.email}`,
          `Availability: ${PORTFOLIO_DATA.identity.availability}`,
        ],
        tags: ['Contact', 'Mail', 'Hire', 'Email', 'Message'],
        searchCorpus: `contact mail hire email message inquiry ${PORTFOLIO_DATA.identity.email}`,
        gradient: 'linear-gradient(135deg, #2563eb 0%, #38bdf8 100%)',
        appIconId: 'mail',
        actionLabel: 'Open Mail',
        onNavigate: () => openApp('mail'),
      },
      {
        id: 'sec-terminal',
        kind: 'section',
        title: 'Terminal — Interactive CLI',
        subtitle: 'Run neofetch, projects, whoami, theme & open commands',
        badge: 'App',
        meta: 'Terminal',
        description: APP_REGISTRY.terminal.tagline,
        highlights: [
          'Supports Tab autocomplete, command history, and OS control commands.',
        ],
        tags: ['Terminal', 'CLI', 'Shell', 'zsh', 'neofetch'],
        searchCorpus: 'terminal cli zsh shell commands neofetch console',
        gradient: 'linear-gradient(135deg, #18181b 0%, #334155 100%)',
        appIconId: 'terminal',
        actionLabel: 'Open Terminal',
        onNavigate: () => openApp('terminal'),
      },
      {
        id: 'sec-settings',
        kind: 'section',
        title: 'System Settings — Liquid Glass & Wallpapers',
        subtitle: 'Appearance, Dark/Light mode, Accent colors & Dock options',
        badge: 'App',
        meta: 'Settings',
        description: APP_REGISTRY.settings.tagline,
        highlights: [
          'Switch Light/Dark theme, Clear/Tinted Liquid Glass, and 5 wallpapers.',
          'Configure Transparency Mode (Auto vs Always Off) and Dock magnification.',
        ],
        tags: ['Settings', 'Theme', 'Wallpaper', 'Dark Mode', 'Transparency'],
        searchCorpus: 'system settings theme appearance wallpaper dark light dock transparency',
        gradient: 'linear-gradient(135deg, #475569 0%, #1e293b 100%)',
        appIconId: 'settings',
        actionLabel: 'Open Settings',
        onNavigate: () => openApp('settings'),
      },
      {
        id: 'sec-specs',
        kind: 'section',
        title: 'About This Mac — Hardware Specs',
        subtitle: PORTFOLIO_DATA.identity.hardwareSpecs.os,
        badge: 'Section',
        meta: 'System Specs',
        description: `${PORTFOLIO_DATA.identity.hardwareSpecs.chip} · ${PORTFOLIO_DATA.identity.hardwareSpecs.memory}`,
        highlights: Object.values(PORTFOLIO_DATA.identity.hardwareSpecs),
        tags: ['Specs', 'About This Mac', 'System', 'OS 26'],
        searchCorpus: 'about this mac specs hardware system info',
        gradient: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)',
        appIconId: 'about',
        actionLabel: 'View System Specs',
        onNavigate: () => openApp('about', { aboutSection: 'specs' }),
      },
    ];

    const projectEntries: FinderEntry[] = PORTFOLIO_DATA.projects.map((p) => ({
      id: `proj-${p.id}`,
      kind: 'project',
      title: p.title,
      subtitle: p.subtitle,
      badge: p.status,
      meta: `${p.category} · ${p.year}`,
      description: p.description,
      highlights: p.highlights,
      tags: p.techStack,
      searchCorpus: `${p.title} ${p.subtitle} ${p.category} ${p.summary} ${p.description} ${p.architecture} ${p.techStack.join(' ')}`,
      gradient: p.gradient,
      projectCategory: p.category,
      featured: p.featured,
      actionLabel: 'Open in Safari',
      externalUrl: p.repoUrl,
      onNavigate: () => openApp('safari', { projectId: p.id }),
    }));

    const expEntries: FinderEntry[] = PORTFOLIO_DATA.experience.map((e) => ({
      id: `exp-${e.id}`,
      kind: 'experience',
      title: e.role,
      subtitle: `${e.company} · ${e.period}`,
      badge: e.type,
      meta: e.location,
      description: e.summary,
      highlights: e.achievements,
      tags: e.stack,
      searchCorpus: `experience work job ${e.role} ${e.company} ${e.period} ${e.location} ${e.type} ${e.summary} ${e.achievements.join(' ')} ${e.stack.join(' ')}`,
      gradient: 'linear-gradient(135deg, #1d4ed8 0%, #0ea5e9 100%)',
      actionLabel: 'View in Experience',
      onNavigate: () => openApp('about', { aboutSection: 'experience' }),
    }));

    const eduEntries: FinderEntry[] = PORTFOLIO_DATA.education.map((ed, idx) => ({
      id: `edu-${idx}`,
      kind: 'education',
      title: ed.degree,
      subtitle: `${ed.institution} · ${ed.period}`,
      badge: 'Education',
      meta: ed.period,
      description: `${ed.degree} completed at ${ed.institution} (${ed.period}).`,
      highlights: ed.highlights,
      tags: ['Education', 'CSE', ed.period],
      searchCorpus: `education degree college university ${ed.degree} ${ed.institution} ${ed.period} ${ed.highlights.join(' ')}`,
      gradient: 'linear-gradient(135deg, #059669 0%, #14b8a6 100%)',
      actionLabel: 'View Education',
      onNavigate: () => openApp('about', { aboutSection: 'education' }),
    }));

    const skillEntries: FinderEntry[] = PORTFOLIO_DATA.skills.map((grp) => ({
      id: `skill-${grp.id}`,
      kind: 'skill',
      title: grp.category,
      subtitle: grp.description,
      badge: `${grp.cpuLoad}% Focus`,
      meta: `${grp.items.length} core skills`,
      description: grp.description,
      highlights: grp.items.map((i) => `${i.name} (${i.years}) — ${i.detail}`),
      tags: grp.items.map((i) => i.name),
      searchCorpus: `skill tech stack ${grp.category} ${grp.description} ${grp.items
        .map((i) => `${i.name} ${i.detail}`)
        .join(' ')}`,
      gradient: 'linear-gradient(135deg, #0f766e 0%, #3b82f6 100%)',
      appIconId: 'skills',
      actionLabel: 'Open Activity Monitor',
      onNavigate: () => openApp('skills'),
    }));

    const linkEntries: FinderEntry[] = PORTFOLIO_DATA.socials.map((soc) => ({
      id: `link-${soc.label.toLowerCase()}`,
      kind: 'link',
      title: soc.label,
      subtitle: soc.handle,
      badge: 'Link',
      meta: 'External / Contact',
      description: `Connect via ${soc.label}: ${soc.handle}`,
      highlights: [soc.url],
      tags: [soc.label, 'Social', 'Link'],
      searchCorpus: `social link contact connect ${soc.label} ${soc.handle} ${soc.url}`,
      gradient: 'linear-gradient(135deg, #e11d48 0%, #7c3aed 100%)',
      actionLabel: soc.kind === 'email' ? 'Open Mail' : `Open ${soc.label}`,
      externalUrl: soc.url,
      onNavigate: () => {
        if (soc.kind === 'email') {
          openApp('mail');
        } else {
          window.open(soc.url, '_blank', 'noopener,noreferrer');
        }
      },
    }));

    const quickActions: FinderEntry[] = [
      {
        id: 'act-theme',
        kind: 'action',
        title: 'Switch Dark / Light Mode',
        subtitle: 'Toggle Liquid Glass appearance instantly',
        badge: 'Action',
        meta: 'System Control',
        description: 'Switches the entire PortfolioOS between Dark and Light Liquid Glass.',
        highlights: ['Available anytime from Control Center, Terminal, or Finder.'],
        tags: ['Dark', 'Light', 'Theme', 'Mode'],
        searchCorpus: 'toggle dark light theme mode appearance switch',
        gradient: 'linear-gradient(135deg, #334155 0%, #0f172a 100%)',
        actionLabel: 'Toggle Theme',
        onNavigate: () => toggleTheme(),
      },
      {
        id: 'act-glass',
        kind: 'action',
        title: 'Toggle Clear / Tinted Liquid Glass',
        subtitle: 'Adjust window optical glass translucency',
        badge: 'Action',
        meta: 'System Control',
        description: 'Switches between Clear and Tinted macOS Tahoe Liquid Glass surfaces.',
        highlights: ['Auto-turns off transparency whenever 2+ windows are open.'],
        tags: ['Glass', 'Clear', 'Tinted', 'Transparency'],
        searchCorpus: 'liquid glass clear tinted transparency toggle',
        gradient: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
        actionLabel: 'Switch Glass Style',
        onNavigate: () => toggleGlassStyle(),
      },
      {
        id: 'act-wallpaper',
        kind: 'action',
        title: 'Cycle Desktop Wallpaper',
        subtitle: 'Switch between 5 animated Tahoe liquid backdrops',
        badge: 'Action',
        meta: 'System Control',
        description: 'Cycles through Tahoe Liquid Blue, Crimson Silk, Sequoia Sunrise, Sonoma Aurora, and Obsidian Pro.',
        highlights: ['Click to switch wallpaper immediately.'],
        tags: ['Wallpaper', 'Background', 'Theme'],
        searchCorpus: 'wallpaper background cycle change tahoe crimson sequoia sonoma',
        gradient: 'linear-gradient(135deg, #be123c 0%, #9333ea 100%)',
        actionLabel: 'Cycle Wallpaper',
        onNavigate: () => cycleWallpaper(),
      },
      {
        id: 'act-spotlight',
        kind: 'action',
        title: 'Open Spotlight Search (⌘K)',
        subtitle: 'Floating keyboard search across the OS',
        badge: 'Shortcut',
        meta: '⌘K',
        description: 'Opens macOS Spotlight search overlay.',
        highlights: ['Press Cmd+K or Ctrl+K anywhere on desktop.'],
        tags: ['Spotlight', 'Search', 'Shortcut'],
        searchCorpus: 'spotlight search shortcut cmd k',
        gradient: 'linear-gradient(135deg, #6366f1 0%, #0ea5e9 100%)',
        actionLabel: 'Open Spotlight',
        onNavigate: () => setSpotlightOpen(true),
      },
      {
        id: 'act-launchpad',
        kind: 'action',
        title: 'Open Launchpad Grid',
        subtitle: 'Full-screen view of all apps and projects',
        badge: 'Overlay',
        meta: 'Apps Grid',
        description: 'Displays all installed portfolio applications and case studies in a full-screen launcher.',
        highlights: ['Click any icon in Launchpad to open immediately.'],
        tags: ['Launchpad', 'All Apps', 'Grid'],
        searchCorpus: 'launchpad grid all apps overview',
        gradient: 'linear-gradient(135deg, #ec4899 0%, #6366f1 100%)',
        actionLabel: 'Open Launchpad',
        onNavigate: () => setLaunchpadOpen(true),
      },
    ];

    return [
      ...sections,
      ...projectEntries,
      ...expEntries,
      ...eduEntries,
      ...skillEntries,
      ...linkEntries,
      ...quickActions,
    ];
  }, [cycleWallpaper, openApp, setLaunchpadOpen, setSpotlightOpen, toggleGlassStyle, toggleTheme]);

  const isGlobalSearch = search.trim().length > 0;

  const visibleEntries = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (q) {
      const terms = q.split(/\s+/).filter(Boolean);
      return siteEntries.filter((entry) =>
        terms.every((t) => entry.searchCorpus.toLowerCase().includes(t))
      );
    }

    switch (filter) {
      case 'all-site':
        return siteEntries;
      case 'apps':
        return siteEntries.filter((e) => e.kind === 'section' || e.kind === 'action');
      case 'all':
        return siteEntries.filter((e) => e.kind === 'project');
      case 'featured':
        return siteEntries.filter((e) => e.kind === 'project' && e.featured);
      case 'experience':
        return siteEntries.filter((e) => e.kind === 'experience');
      case 'education':
        return siteEntries.filter((e) => e.kind === 'education');
      case 'skills':
        return siteEntries.filter((e) => e.kind === 'skill');
      case 'links':
        return siteEntries.filter((e) => e.kind === 'link');
      default:
        return siteEntries.filter(
          (e) => e.kind === 'project' && e.projectCategory === filter
        );
    }
  }, [filter, search, siteEntries]);

  const selectedEntry = useMemo(
    () =>
      visibleEntries.find((e) => e.id === selectedId) ??
      visibleEntries[0] ??
      siteEntries[0],
    [selectedId, siteEntries, visibleEntries]
  );

  const renderKindGlyph = (entry: FinderEntry) => {
    if (entry.appIconId) {
      return <MacAppIcon appId={entry.appIconId} size={22} />;
    }
    switch (entry.kind) {
      case 'project':
        return <FolderGit2 size={18} color="#ffffff" />;
      case 'experience':
        return <Briefcase size={18} color="#ffffff" />;
      case 'education':
        return <GraduationCap size={18} color="#ffffff" />;
      case 'skill':
        return <Cpu size={18} color="#ffffff" />;
      case 'link':
        return <Globe size={18} color="#ffffff" />;
      case 'action':
        return <Palette size={18} color="#ffffff" />;
      default:
        return <Compass size={18} color="#ffffff" />;
    }
  };

  return (
    <div className={shared.splitApp}>
      {/* Finder Translucent Sidebar */}
      <aside className={`${shared.sidebar} mac-scroll`}>
        <div>
          <div className={shared.sidebarSectionTitle}>Explore Website</div>
          <div className={shared.sidebarGroup}>
            <button
              type="button"
              className={`${shared.sidebarItem} ${
                !isGlobalSearch && filter === 'all-site' ? shared.sidebarItemActive : ''
              }`}
              onClick={() => navigateFolder('all-site')}
            >
              <Compass size={15} />
              <span>Entire Website</span>
            </button>
            <button
              type="button"
              className={`${shared.sidebarItem} ${
                !isGlobalSearch && filter === 'apps' ? shared.sidebarItemActive : ''
              }`}
              onClick={() => navigateFolder('apps')}
            >
              <Sparkles size={15} />
              <span>Pages &amp; Apps</span>
            </button>
            <button
              type="button"
              className={`${shared.sidebarItem} ${
                !isGlobalSearch && filter === 'experience' ? shared.sidebarItemActive : ''
              }`}
              onClick={() => navigateFolder('experience')}
            >
              <Briefcase size={15} />
              <span>Experience</span>
            </button>
            <button
              type="button"
              className={`${shared.sidebarItem} ${
                !isGlobalSearch && filter === 'education' ? shared.sidebarItemActive : ''
              }`}
              onClick={() => navigateFolder('education')}
            >
              <GraduationCap size={15} />
              <span>Education</span>
            </button>
            <button
              type="button"
              className={`${shared.sidebarItem} ${
                !isGlobalSearch && filter === 'skills' ? shared.sidebarItemActive : ''
              }`}
              onClick={() => navigateFolder('skills')}
            >
              <Cpu size={15} />
              <span>Tech Stack</span>
            </button>
            <button
              type="button"
              className={`${shared.sidebarItem} ${
                !isGlobalSearch && filter === 'links' ? shared.sidebarItemActive : ''
              }`}
              onClick={() => navigateFolder('links')}
            >
              <Link2 size={15} />
              <span>Contact &amp; Links</span>
            </button>
          </div>
        </div>

        <div>
          <div className={shared.sidebarSectionTitle}>Projects</div>
          <div className={shared.sidebarGroup}>
            <button
              type="button"
              className={`${shared.sidebarItem} ${
                !isGlobalSearch && filter === 'all' ? shared.sidebarItemActive : ''
              }`}
              onClick={() => navigateFolder('all')}
            >
              <FolderGit2 size={15} />
              <span>All Projects</span>
            </button>
            <button
              type="button"
              className={`${shared.sidebarItem} ${
                !isGlobalSearch && filter === 'featured' ? shared.sidebarItemActive : ''
              }`}
              onClick={() => navigateFolder('featured')}
            >
              <Sparkles size={15} />
              <span>Featured</span>
            </button>
            {(
              ['Flutter & Mobile', 'Web & Full-Stack', 'Backend & APIs', 'Android Native'] as const
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                className={`${shared.sidebarItem} ${
                  !isGlobalSearch && filter === cat ? shared.sidebarItemActive : ''
                }`}
                onClick={() => navigateFolder(cat)}
              >
                <Folder size={15} />
                <span>{cat}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className={shared.sidebarSectionTitle}>Quick Launch</div>
          <div className={shared.sidebarGroup}>
            <button
              type="button"
              className={shared.sidebarItem}
              onClick={() => openApp('about', { aboutSection: 'overview' })}
            >
              <User size={15} />
              <span>About Me</span>
            </button>
            <button
              type="button"
              className={shared.sidebarItem}
              onClick={() => openApp('preview')}
            >
              <FileText size={15} />
              <span>Resume.pdf</span>
            </button>
            <button
              type="button"
              className={shared.sidebarItem}
              onClick={() => openApp('mail')}
            >
              <Mail size={15} />
              <span>Mail / Hire</span>
            </button>
            <button
              type="button"
              className={shared.sidebarItem}
              onClick={() => openApp('terminal')}
            >
              <Terminal size={15} />
              <span>Terminal</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content + Quick Look Inspector */}
      <div className={shared.mainPane}>
        <div className={shared.toolbar}>
          <div className={shared.toolbarGroup}>
            <div className={styles.navArrows}>
              <button
                type="button"
                className={styles.navArrowBtn}
                onClick={goBack}
                disabled={!canGoBack}
                aria-label="Back"
                title="Back"
              >
                <ChevronLeft size={14} />
              </button>
              <button
                type="button"
                className={styles.navArrowBtn}
                onClick={goForward}
                disabled={!canGoForward}
                aria-label="Forward"
                title="Forward"
              >
                <ChevronRight size={14} />
              </button>
            </div>
            <span className={styles.folderHeading}>
              {isGlobalSearch ? `Search: "${search.trim()}"` : FOLDER_LABELS[filter]}
            </span>
          </div>

          <div className={shared.toolbarGroup}>
            <div className={shared.segmented}>
              <button
                type="button"
                className={`${shared.segBtn} ${
                  viewMode === 'grid' ? shared.segBtnActive : ''
                }`}
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
              >
                <LayoutGrid size={13} />
              </button>
              <button
                type="button"
                className={`${shared.segBtn} ${
                  viewMode === 'list' ? shared.segBtnActive : ''
                }`}
                onClick={() => setViewMode('list')}
                aria-label="List view"
              >
                <List size={13} />
              </button>
            </div>

            <div className={`${shared.searchField} ${styles.finderSearchBox}`}>
              <Search size={13} />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && selectedEntry) {
                    selectedEntry.onNavigate();
                  }
                }}
                placeholder="Search entire website..."
                aria-label="Search entire website"
              />
              {search && (
                <button
                  type="button"
                  className={styles.clearSearchBtn}
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                >
                  <X size={12} />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className={styles.finderWorkspace}>
          <div className={`${styles.filesArea} mac-scroll`}>
            {visibleEntries.length === 0 ? (
              <div className={styles.emptyMsg}>
                <p>No results across the website for &ldquo;{search}&rdquo;.</p>
                <button
                  type="button"
                  className="liquid-btn"
                  onClick={() => setSearch('')}
                >
                  Clear Search
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className={styles.grid}>
                {visibleEntries.map((entry) => {
                  const isSelected = selectedEntry?.id === entry.id;
                  return (
                    <article
                      key={entry.id}
                      className={`${styles.projectCard} liquid-card ${
                        isSelected ? styles.cardSelected : ''
                      }`}
                      onClick={() => setSelectedId(entry.id)}
                      onDoubleClick={entry.onNavigate}
                    >
                      <div
                        className={styles.coverBanner}
                        style={{ background: entry.gradient }}
                      >
                        <div className={styles.bannerTopRow}>
                          <span className={styles.kindIconBadge}>
                            {renderKindGlyph(entry)}
                          </span>
                          <span className={styles.statusTag}>{entry.badge}</span>
                        </div>
                        <span className={styles.metaCaption}>{entry.meta}</span>
                      </div>
                      <div className={styles.cardBody}>
                        <strong>{entry.title}</strong>
                        <p>{entry.subtitle}</p>
                        <div className={styles.cardFooterRow}>
                          <div className={styles.cardTags}>
                            {entry.tags.slice(0, 2).map((t) => (
                              <span key={t} className={shared.tagChip}>
                                {t}
                              </span>
                            ))}
                          </div>
                          <button
                            type="button"
                            className={styles.cardOpenBtn}
                            onClick={(e) => {
                              e.stopPropagation();
                              entry.onNavigate();
                            }}
                          >
                            <span>Go</span>
                            <ArrowUpRight size={12} />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className={styles.listTable}>
                {visibleEntries.map((entry) => {
                  const isSelected = selectedEntry?.id === entry.id;
                  return (
                    <div
                      key={entry.id}
                      role="button"
                      tabIndex={0}
                      className={`${styles.listRow} ${
                        isSelected ? styles.listRowSelected : ''
                      }`}
                      onClick={() => setSelectedId(entry.id)}
                      onDoubleClick={entry.onNavigate}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') entry.onNavigate();
                      }}
                    >
                      <span
                        className={styles.listColorDot}
                        style={{ background: entry.gradient }}
                      />
                      <span className={styles.listTitle}>{entry.title}</span>
                      <span className={styles.listCat}>{entry.badge}</span>
                      <span className={styles.listYear}>{entry.meta}</span>
                      <button
                        type="button"
                        className={styles.cardOpenBtn}
                        onClick={(e) => {
                          e.stopPropagation();
                          entry.onNavigate();
                        }}
                      >
                        <span>Open</span>
                        <ArrowUpRight size={11} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Quick Look Inspector */}
          {selectedEntry && (
            <aside className={`${styles.inspector} mac-scroll`}>
              <div
                className={styles.inspectorThumb}
                style={{ background: selectedEntry.gradient }}
              >
                <span className={styles.inspectorCat}>
                  {selectedEntry.badge} · {selectedEntry.meta}
                </span>
                <h3>{selectedEntry.title}</h3>
              </div>

              <p className={styles.inspectorSummary}>{selectedEntry.description}</p>

              {selectedEntry.highlights.length > 0 && (
                <div className={styles.inspectorBlock}>
                  <h4>Highlights</h4>
                  <ul className={styles.inspectorList}>
                    {selectedEntry.highlights.slice(0, 3).map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className={styles.inspectorBlock}>
                <h4>Tags</h4>
                <div className={styles.stackWrap}>
                  {selectedEntry.tags.slice(0, 6).map((t) => (
                    <span key={t} className={shared.tagChip}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.inspectorActions}>
                <button
                  type="button"
                  className="liquid-btn liquid-btn-primary"
                  onClick={selectedEntry.onNavigate}
                >
                  <span>{selectedEntry.actionLabel}</span>
                  <ArrowUpRight size={14} />
                </button>
                {selectedEntry.externalUrl && (
                  <a
                    href={selectedEntry.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="liquid-btn"
                  >
                    <span>External Link</span>
                    <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </aside>
          )}
        </div>

        <div className={shared.statusBar}>
          <span>
            {visibleEntries.length} items{' '}
            {isGlobalSearch
              ? 'matching across entire website'
              : `in ${FOLDER_LABELS[filter]}`}{' '}
            · Click Go or double-click to navigate
          </span>
          <span>Portfolio HD</span>
        </div>
      </div>
    </div>
  );
}
