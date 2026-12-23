import type { AppId, DesktopIconItem, WindowSize } from '@/types/os';

export interface AppDefinition {
  id: AppId;
  name: string;
  dockTitle: string;
  tagline: string;
  defaultSize: WindowSize;
  minSize: WindowSize;
  defaultOffset: { x: number; y: number };
  pinnedInDock: boolean;
  menus: {
    label: string;
    items: {
      label: string;
      shortcut?: string;
      actionId: string;
      dividerBefore?: boolean;
    }[];
  }[];
}

export const APP_REGISTRY: Record<AppId, AppDefinition> = {
  finder: {
    id: 'finder',
    name: 'Finder',
    dockTitle: 'Finder — Projects & Files',
    tagline: 'Browse projects, experience, and portfolio files',
    defaultSize: { width: 920, height: 590 },
    minSize: { width: 640, height: 420 },
    defaultOffset: { x: 96, y: 64 },
    pinnedInDock: true,
    menus: [
      {
        label: 'File',
        items: [
          { label: 'New Finder Window', shortcut: '⌘N', actionId: 'open:finder' },
          { label: 'Open Project Showcase', shortcut: '⌘O', actionId: 'open:safari' },
          { label: 'Close Window', shortcut: '⌘W', actionId: 'window:close', dividerBefore: true },
        ],
      },
      {
        label: 'View',
        items: [
          { label: 'Toggle Dark / Light Mode', shortcut: '⌘⇧L', actionId: 'theme:toggle' },
          { label: 'Toggle Clear / Tinted Glass', actionId: 'glass:toggle' },
          { label: 'Enter Mission Control', shortcut: '⌃↑', actionId: 'ui:mission' },
        ],
      },
      {
        label: 'Go',
        items: [
          { label: 'About Me', shortcut: '⌘1', actionId: 'open:about' },
          { label: 'Projects Showcase', shortcut: '⌘2', actionId: 'open:safari' },
          { label: 'Activity Monitor (Skills)', shortcut: '⌘3', actionId: 'open:skills' },
          { label: 'Resume (Preview)', shortcut: '⌘4', actionId: 'open:preview' },
        ],
      },
      {
        label: 'Window',
        items: [
          { label: 'Tile Window to Left of Screen', actionId: 'window:tile-left' },
          { label: 'Tile Window to Right of Screen', actionId: 'window:tile-right' },
          { label: 'Zoom / Maximize', actionId: 'window:maximize' },
          { label: 'Minimize', shortcut: '⌘M', actionId: 'window:minimize', dividerBefore: true },
        ],
      },
    ],
  },
  about: {
    id: 'about',
    name: 'Notes',
    dockTitle: 'About & Experience',
    tagline: 'Biography, work timeline, and developer hardware specs',
    defaultSize: { width: 840, height: 570 },
    minSize: { width: 580, height: 400 },
    defaultOffset: { x: 148, y: 82 },
    pinnedInDock: true,
    menus: [
      {
        label: 'File',
        items: [
          { label: 'Open Printable Resume', shortcut: '⌘P', actionId: 'open:preview' },
          { label: 'Close Window', shortcut: '⌘W', actionId: 'window:close', dividerBefore: true },
        ],
      },
      {
        label: 'Navigate',
        items: [
          { label: 'All Projects in Finder', actionId: 'open:finder' },
          { label: 'Contact via Mail', actionId: 'open:mail' },
        ],
      },
      {
        label: 'Window',
        items: [
          { label: 'Tile Window Left', actionId: 'window:tile-left' },
          { label: 'Tile Window Right', actionId: 'window:tile-right' },
          { label: 'Minimize', shortcut: '⌘M', actionId: 'window:minimize' },
        ],
      },
    ],
  },
  safari: {
    id: 'safari',
    name: 'Safari',
    dockTitle: 'Safari — Case Studies',
    tagline: 'Interactive live project demos & case studies',
    defaultSize: { width: 960, height: 620 },
    minSize: { width: 660, height: 440 },
    defaultOffset: { x: 120, y: 54 },
    pinnedInDock: true,
    menus: [
      {
        label: 'File',
        items: [
          { label: 'Browse All Projects in Finder', actionId: 'open:finder' },
          { label: 'Close Window', shortcut: '⌘W', actionId: 'window:close', dividerBefore: true },
        ],
      },
      {
        label: 'View',
        items: [
          { label: 'Toggle Appearance', actionId: 'theme:toggle' },
          { label: 'Zoom Window', actionId: 'window:maximize' },
        ],
      },
      {
        label: 'Bookmarks',
        items: [
          { label: 'Shop-Orbit', actionId: 'project:shop-orbit' },
          { label: 'Innovateria Shop – Admin Panel', actionId: 'project:innovateria-admin' },
          { label: 'Innovateria Shop – Server APIs', actionId: 'project:innovateria-server' },
        ],
      },
      {
        label: 'Window',
        items: [
          { label: 'Tile Window Left', actionId: 'window:tile-left' },
          { label: 'Tile Window Right', actionId: 'window:tile-right' },
          { label: 'Zoom / Maximize', actionId: 'window:maximize' },
          { label: 'Minimize', shortcut: '⌘M', actionId: 'window:minimize', dividerBefore: true },
        ],
      },
    ],
  },
  skills: {
    id: 'skills',
    name: 'Activity Monitor',
    dockTitle: 'Activity Monitor — Tech Stack',
    tagline: 'Technical capabilities, metrics, and engineering load',
    defaultSize: { width: 820, height: 550 },
    minSize: { width: 580, height: 400 },
    defaultOffset: { x: 185, y: 94 },
    pinnedInDock: true,
    menus: [
      {
        label: 'View',
        items: [
          { label: 'Toggle Dark / Light Mode', actionId: 'theme:toggle' },
          { label: 'Zoom Window', actionId: 'window:maximize' },
          { label: 'Close Window', shortcut: '⌘W', actionId: 'window:close', dividerBefore: true },
        ],
      },
      {
        label: 'Window',
        items: [
          { label: 'Tile Left', actionId: 'window:tile-left' },
          { label: 'Tile Right', actionId: 'window:tile-right' },
          { label: 'Minimize', shortcut: '⌘M', actionId: 'window:minimize' },
        ],
      },
    ],
  },
  terminal: {
    id: 'terminal',
    name: 'Terminal',
    dockTitle: 'Terminal — Portfolio CLI',
    tagline: 'Interactive zsh shell with portfolio commands',
    defaultSize: { width: 760, height: 490 },
    minSize: { width: 520, height: 340 },
    defaultOffset: { x: 215, y: 112 },
    pinnedInDock: true,
    menus: [
      {
        label: 'Shell',
        items: [
          { label: 'Run neofetch', actionId: 'terminal:neofetch' },
          { label: 'Open Finder', actionId: 'open:finder' },
          { label: 'Close Window', shortcut: '⌘W', actionId: 'window:close', dividerBefore: true },
        ],
      },
      {
        label: 'Window',
        items: [
          { label: 'Tile Left', actionId: 'window:tile-left' },
          { label: 'Tile Right', actionId: 'window:tile-right' },
          { label: 'Minimize', shortcut: '⌘M', actionId: 'window:minimize' },
        ],
      },
    ],
  },
  mail: {
    id: 'mail',
    name: 'Mail',
    dockTitle: 'Mail — Contact & Hire',
    tagline: 'Send a direct message, inquiry, or connect online',
    defaultSize: { width: 830, height: 560 },
    minSize: { width: 580, height: 400 },
    defaultOffset: { x: 168, y: 78 },
    pinnedInDock: true,
    menus: [
      {
        label: 'Message',
        items: [
          { label: 'Open Resume PDF View', actionId: 'open:preview' },
          { label: 'Close Window', shortcut: '⌘W', actionId: 'window:close', dividerBefore: true },
        ],
      },
      {
        label: 'Window',
        items: [
          { label: 'Tile Left', actionId: 'window:tile-left' },
          { label: 'Tile Right', actionId: 'window:tile-right' },
          { label: 'Minimize', shortcut: '⌘M', actionId: 'window:minimize' },
        ],
      },
    ],
  },
  preview: {
    id: 'preview',
    name: 'Preview',
    dockTitle: 'Preview — Resume.pdf',
    tagline: 'Interactive printable Resume & Curriculum Vitae',
    defaultSize: { width: 790, height: 610 },
    minSize: { width: 540, height: 420 },
    defaultOffset: { x: 205, y: 58 },
    pinnedInDock: true,
    menus: [
      {
        label: 'File',
        items: [
          { label: 'Print / Save as PDF...', shortcut: '⌘P', actionId: 'ui:print' },
          { label: 'Close Window', shortcut: '⌘W', actionId: 'window:close', dividerBefore: true },
        ],
      },
      {
        label: 'Window',
        items: [
          { label: 'Zoom Window', actionId: 'window:maximize' },
          { label: 'Minimize', shortcut: '⌘M', actionId: 'window:minimize' },
        ],
      },
    ],
  },
  settings: {
    id: 'settings',
    name: 'System Settings',
    dockTitle: 'System Settings — Glass & Wallpaper',
    tagline: 'Customize Liquid Glass, theme, accent colors & wallpapers',
    defaultSize: { width: 760, height: 530 },
    minSize: { width: 560, height: 400 },
    defaultOffset: { x: 230, y: 88 },
    pinnedInDock: true,
    menus: [
      {
        label: 'View',
        items: [
          { label: 'Toggle Light / Dark', actionId: 'theme:toggle' },
          { label: 'Toggle Clear / Tinted Glass', actionId: 'glass:toggle' },
          { label: 'Close Window', shortcut: '⌘W', actionId: 'window:close', dividerBefore: true },
        ],
      },
      {
        label: 'Window',
        items: [
          { label: 'Tile Window Left', actionId: 'window:tile-left' },
          { label: 'Tile Window Right', actionId: 'window:tile-right' },
          { label: 'Zoom / Maximize', actionId: 'window:maximize' },
          { label: 'Minimize', shortcut: '⌘M', actionId: 'window:minimize', dividerBefore: true },
        ],
      },
    ],
  },
  trash: {
    id: 'trash',
    name: 'Trash',
    dockTitle: 'Trash',
    tagline: 'Archived prototypes & scrapped experiments',
    defaultSize: { width: 620, height: 420 },
    minSize: { width: 460, height: 320 },
    defaultOffset: { x: 260, y: 120 },
    pinnedInDock: false,
    menus: [
      {
        label: 'Finder',
        items: [
          { label: 'Empty Trash...', actionId: 'trash:empty' },
          { label: 'Close Window', shortcut: '⌘W', actionId: 'window:close', dividerBefore: true },
        ],
      },
      {
        label: 'Window',
        items: [
          { label: 'Zoom / Maximize', actionId: 'window:maximize' },
          { label: 'Minimize', shortcut: '⌘M', actionId: 'window:minimize' },
        ],
      },
    ],
  },
};

export const DESKTOP_ICONS: DesktopIconItem[] = [
  {
    id: 'icon-hd',
    label: 'Portfolio HD',
    kind: 'drive',
    appId: 'finder',
    payload: { finderFolder: 'all-site' },
  },
  {
    id: 'icon-projects',
    label: 'Projects',
    kind: 'folder',
    appId: 'finder',
    payload: { finderFolder: 'projects' },
    badge: '12',
  },
  {
    id: 'icon-about',
    label: 'About_Me.md',
    kind: 'document',
    appId: 'about',
    payload: { aboutSection: 'overview' },
  },
  {
    id: 'icon-resume',
    label: 'Resume.pdf',
    kind: 'document',
    appId: 'preview',
  },
  {
    id: 'icon-terminal',
    label: 'Terminal.zsh',
    kind: 'app',
    appId: 'terminal',
  },
];

export const DOCK_APPS: AppId[] = [
  'finder',
  'about',
  'safari',
  'skills',
  'terminal',
  'mail',
  'preview',
  'settings',
];
