export type AppId =
  | 'finder'
  | 'about'
  | 'safari'
  | 'skills'
  | 'terminal'
  | 'mail'
  | 'preview'
  | 'settings'
  | 'trash';

export type ThemeMode = 'light' | 'dark';
export type GlassStyle = 'clear' | 'tinted';
export type AccentColor =
  | 'crimson'
  | 'blue'
  | 'purple'
  | 'emerald'
  | 'amber'
  | 'graphite';

export type WallpaperId =
  | 'tahoe-liquid'
  | 'crimson-silk'
  | 'sequoia-sunrise'
  | 'sonoma-aurora'
  | 'obsidian-depth';

export interface WindowPosition {
  x: number;
  y: number;
}

export interface WindowSize {
  width: number;
  height: number;
}

export type FinderFilter =
  | 'all-site'
  | 'apps'
  | 'all'
  | 'featured'
  | 'experience'
  | 'education'
  | 'skills'
  | 'links'
  | 'Flutter & Mobile'
  | 'Web & Full-Stack'
  | 'Backend & APIs'
  | 'Android Native';

export interface WindowPayload {
  projectId?: string;
  finderFolder?: string;
  aboutSection?: 'overview' | 'experience' | 'education' | 'specs';
}

export interface AppWindowState {
  id: string;
  appId: AppId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: WindowPosition;
  size: WindowSize;
  minSize: WindowSize;
  payload?: WindowPayload;
}

export interface DesktopIconItem {
  id: string;
  label: string;
  kind: 'folder' | 'document' | 'app' | 'drive' | 'trash';
  appId: AppId;
  payload?: WindowPayload;
  badge?: string;
}

export interface ContextMenuState {
  isOpen: boolean;
  x: number;
  y: number;
}

export interface PortfolioProject {
  id: string;
  title: string;
  subtitle: string;
  category: 'Flutter & Mobile' | 'Web & Full-Stack' | 'Backend & APIs' | 'Android Native';
  year: string;
  status: 'Production' | 'Play Store' | 'Open Source';
  featured: boolean;
  summary: string;
  description: string;
  architecture: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  techStack: string[];
  gradient: string;
  accentHex: string;
  liveUrl: string;
  repoUrl: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  summary: string;
  achievements: string[];
  stack: string[];
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  cpuLoad: number;
  items: {
    name: string;
    level: number;
    years: string;
    detail: string;
  }[];
}

export interface PortfolioConfig {
  identity: {
    firstName: string;
    fullName: string;
    handle: string;
    username: string;
    machineName: string;
    role: string;
    tagline: string;
    location: string;
    timezone: string;
    availability: string;
    availableForHire: boolean;
    avatarPath: string;
    email: string;
    phone: string;
    website: string;
    bio: string[];
    hardwareSpecs: {
      chip: string;
      memory: string;
      graphics: string;
      os: string;
      serial: string;
    };
  };
  stats: {
    label: string;
    value: string;
    hint: string;
  }[];
  socials: {
    label: string;
    handle: string;
    url: string;
    kind: 'github' | 'linkedin' | 'instagram' | 'whatsapp' | 'website' | 'email';
  }[];
  projects: PortfolioProject[];
  experience: ExperienceItem[];
  education: {
    degree: string;
    institution: string;
    period: string;
    highlights: string[];
  }[];
  skills: SkillGroup[];
  notifications: {
    id: string;
    app: string;
    title: string;
    body: string;
    time: string;
  }[];
}
