'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { APP_REGISTRY } from '@/data/apps';
import { PORTFOLIO_DATA, WALLPAPERS } from '@/data/portfolio';
import { playOSSound } from '@/lib/sound';
import type {
  AccentColor,
  AppId,
  AppWindowState,
  ContextMenuState,
  FinderFilter,
  GlassStyle,
  ThemeMode,
  WallpaperId,
  WindowPayload,
  WindowPosition,
  WindowSize,
} from '@/types/os';

export interface TrashFileItem {
  id: string;
  name: string;
  size: string;
  deletedAt: string;
  note: string;
}

const INITIAL_TRASH_ITEMS: TrashFileItem[] = [
  {
    id: 'trash-1',
    name: 'Portfolio_v1_Tailwind.zip',
    size: '42.8 MB',
    deletedAt: 'Yesterday, 11:42 PM',
    note: 'Replaced with native Lightning CSS Modules & Liquid Glass',
  },
  {
    id: 'trash-2',
    name: 'generic-template-hero.tsx',
    size: '14 KB',
    deletedAt: 'Dec 21, 4:15 PM',
    note: 'Scrapped in favor of full macOS Tahoe desktop architecture',
  },
  {
    id: 'trash-3',
    name: 'unused-blur-polyfill.js',
    size: '8.2 KB',
    deletedAt: 'Dec 19, 9:05 AM',
    note: 'Native backdrop-filter + specular rims made this obsolete',
  },
];

interface OSContextValue {
  isLocked: boolean;
  unlockOS: () => void;
  lockOS: () => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  glassStyle: GlassStyle;
  setGlassStyle: (style: GlassStyle) => void;
  toggleGlassStyle: () => void;
  reduceTransparency: boolean;
  setReduceTransparency: (val: boolean) => void;
  multipleTabsOpen: boolean;
  isTransparencyOff: boolean;
  accent: AccentColor;
  setAccent: (accent: AccentColor) => void;
  wallpaper: WallpaperId;
  setWallpaper: (wp: WallpaperId) => void;
  cycleWallpaper: () => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  dockMagnification: boolean;
  setDockMagnification: (enabled: boolean) => void;
  dockSize: number;
  setDockSize: (size: number) => void;
  brightness: number;
  setBrightness: (val: number) => void;
  wifiEnabled: boolean;
  setWifiEnabled: (val: boolean) => void;
  bluetoothEnabled: boolean;
  setBluetoothEnabled: (val: boolean) => void;
  dndEnabled: boolean;
  setDndEnabled: (val: boolean) => void;

  windows: AppWindowState[];
  activeWindowId: string | null;
  activeAppId: AppId;
  safariProjectId: string;
  setSafariProjectId: (id: string) => void;
  finderFilter: FinderFilter;
  setFinderFilter: (filter: FinderFilter) => void;
  aboutSection: 'overview' | 'experience' | 'education' | 'specs';
  setAboutSection: (section: 'overview' | 'experience' | 'education' | 'specs') => void;
  mobileSheetOpen: boolean;
  setMobileSheetOpen: (open: boolean) => void;
  openApp: (appId: AppId, payload?: WindowPayload) => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  maximizeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  updateWindowPosition: (id: string, position: WindowPosition) => void;
  updateWindowSize: (id: string, size: WindowSize, position?: WindowPosition) => void;
  tileWindow: (id: string, side: 'left' | 'right' | 'center') => void;
  closeAllWindows: () => void;

  spotlightOpen: boolean;
  setSpotlightOpen: React.Dispatch<React.SetStateAction<boolean>>;
  controlCenterOpen: boolean;
  setControlCenterOpen: React.Dispatch<React.SetStateAction<boolean>>;
  notificationsOpen: boolean;
  setNotificationsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  launchpadOpen: boolean;
  setLaunchpadOpen: React.Dispatch<React.SetStateAction<boolean>>;
  missionControlOpen: boolean;
  setMissionControlOpen: React.Dispatch<React.SetStateAction<boolean>>;
  welcomeOpen: boolean;
  setWelcomeOpen: React.Dispatch<React.SetStateAction<boolean>>;
  contextMenu: ContextMenuState;
  openContextMenu: (x: number, y: number) => void;
  closeOverlays: () => void;

  selectedDesktopIcon: string | null;
  setSelectedDesktopIcon: (id: string | null) => void;
  bouncingApp: AppId | null;

  trashItems: TrashFileItem[];
  emptyTrash: () => void;
  restoreTrash: () => void;
  runMenuAction: (actionId: string) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const OSContext = createContext<OSContextValue | null>(null);

function computeCenteredBlankGeometry(
  def: (typeof APP_REGISTRY)[AppId],
  vw: number,
  vh: number,
  openCount: number
): { position: WindowPosition; size: WindowSize } {
  const widgetRight = vw > 1120 ? 364 : 320;
  const blankLeft = vw > 960 ? widgetRight + 18 : 24;
  const blankRight = vw - (vw > 860 ? 124 : 24);
  const blankWidth = Math.max(360, blankRight - blankLeft);

  const width = Math.min(def.defaultSize.width, Math.max(def.minSize.width, blankWidth));
  const topBound = 46;
  const bottomMargin = 98;
  const usableH = Math.max(340, vh - topBound - bottomMargin);
  const height = Math.min(def.defaultSize.height, usableH);

  const slackX = Math.max(0, blankWidth - width);
  const stagger = (openCount % 4) * 16;
  // Bias slightly left (28% of slack) so the window sits squarely inside the centered blank space
  const rawX = blankLeft + Math.round(slackX * 0.28) + stagger;
  const x = Math.max(20, Math.min(rawX, vw - width - 20));

  const slackY = Math.max(0, usableH - height);
  const rawY = topBound + Math.round(slackY * 0.35) + stagger;
  const y = Math.max(42, Math.min(rawY, vh - height - 96));

  return { position: { x, y }, size: { width, height } };
}

function createInitialWindows(): AppWindowState[] {
  const finderDef = APP_REGISTRY.finder;
  const aboutDef = APP_REGISTRY.about;
  return [
    {
      id: 'finder',
      appId: 'finder',
      title: 'Finder — Projects & Files',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 100,
      position: finderDef.defaultOffset,
      size: finderDef.defaultSize,
      minSize: finderDef.minSize,
      payload: { finderFolder: 'featured' },
    },
    {
      id: 'about',
      appId: 'about',
      title: 'Vivek Kumar — About & Experience',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 102,
      position: { x: 382, y: 54 },
      size: { width: 760, height: 540 },
      minSize: aboutDef.minSize,
      payload: { aboutSection: 'overview' },
    },
  ];
}

export function OSProvider({ children }: { children: React.ReactNode }) {
  const [isLocked, setIsLocked] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [glassStyle, setGlassStyle] = useState<GlassStyle>('clear');
  const [reduceTransparency, setReduceTransparency] = useState(false);
  const [accent, setAccent] = useState<AccentColor>('crimson');
  const [wallpaper, setWallpaper] = useState<WallpaperId>('tahoe-liquid');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [dockMagnification, setDockMagnification] = useState(true);
  const [dockSize, setDockSize] = useState(52);
  const [brightness, setBrightness] = useState(100);
  const [wifiEnabled, setWifiEnabled] = useState(true);
  const [bluetoothEnabled, setBluetoothEnabled] = useState(true);
  const [dndEnabled, setDndEnabled] = useState(false);

  const [windows, setWindows] = useState<AppWindowState[]>(createInitialWindows);
  const topZRef = useRef(105);
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);
  const [safariProjectId, setSafariProjectId] = useState<string>(
    PORTFOLIO_DATA.projects[0].id
  );
  const [finderFilter, setFinderFilter] = useState<FinderFilter>('all-site');
  const [aboutSection, setAboutSection] = useState<
    'overview' | 'experience' | 'education' | 'specs'
  >('overview');
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [controlCenterOpen, setControlCenterOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [launchpadOpen, setLaunchpadOpen] = useState(false);
  const [missionControlOpen, setMissionControlOpen] = useState(false);
  const [welcomeOpen, setWelcomeOpen] = useState(true);
  const [contextMenu, setContextMenu] = useState<ContextMenuState>({
    isOpen: false,
    x: 0,
    y: 0,
  });

  const [selectedDesktopIcon, setSelectedDesktopIcon] = useState<string | null>(null);
  const [bouncingApp, setBouncingApp] = useState<AppId | null>(null);
  const [trashItems, setTrashItems] = useState<TrashFileItem[]>(INITIAL_TRASH_ITEMS);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(t);
  }, [toastMessage]);

  const openVisibleCount = useMemo(
    () => windows.filter((w) => w.isOpen && !w.isMinimized).length,
    [windows]
  );
  const multipleTabsOpen = openVisibleCount > 1;
  const isTransparencyOff = reduceTransparency || multipleTabsOpen;

  // Sync theme, glass style, transparency, and accent attributes onto document root
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-glass', glassStyle);
    root.setAttribute('data-accent', accent);
    root.setAttribute('data-transparency', isTransparencyOff ? 'off' : 'on');
  }, [theme, glassStyle, accent, isTransparencyOff]);

  const closeOverlays = useCallback(() => {
    setSpotlightOpen(false);
    setControlCenterOpen(false);
    setNotificationsOpen(false);
    setLaunchpadOpen(false);
    setMissionControlOpen(false);
    setContextMenu({ isOpen: false, x: 0, y: 0 });
  }, []);

  const unlockOS = useCallback(() => {
    playOSSound('unlock', soundEnabled);
    setIsLocked(false);
  }, [soundEnabled]);

  const lockOS = useCallback(() => {
    closeOverlays();
    playOSSound('close', soundEnabled);
    setIsLocked(true);
  }, [closeOverlays, soundEnabled]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    playOSSound('click', soundEnabled);
  }, [soundEnabled]);

  const toggleGlassStyle = useCallback(() => {
    setGlassStyle((prev) => (prev === 'clear' ? 'tinted' : 'clear'));
    playOSSound('click', soundEnabled);
  }, [soundEnabled]);

  const cycleWallpaper = useCallback(() => {
    setWallpaper((prev) => {
      const idx = WALLPAPERS.findIndex((w) => w.id === prev);
      const next = WALLPAPERS[(idx + 1) % WALLPAPERS.length];
      showToast(`Wallpaper: ${next.name}`);
      return next.id;
    });
    playOSSound('click', soundEnabled);
  }, [showToast, soundEnabled]);

  const focusWindow = useCallback(
    (id: string) => {
      closeOverlays();
      const nextZ = ++topZRef.current;
      setWindows((prev) =>
        prev.map((w) =>
          w.id === id ? { ...w, zIndex: nextZ, isMinimized: false } : w
        )
      );
      setActiveWindowId(id);
      setMobileSheetOpen(true);
    },
    [closeOverlays]
  );

  const openApp = useCallback(
    (appId: AppId, payload?: WindowPayload) => {
      closeOverlays();
      if (appId === 'safari' && payload?.projectId) {
        setSafariProjectId(payload.projectId);
      }
      if (appId === 'finder' && payload?.finderFolder) {
        const folder = payload.finderFolder;
        setFinderFilter(
          folder === 'featured'
            ? 'featured'
            : folder === 'all-site'
            ? 'all-site'
            : 'all'
        );
      }
      if (appId === 'about' && payload?.aboutSection) {
        setAboutSection(payload.aboutSection);
      }
      const def = APP_REGISTRY[appId];
      setBouncingApp(appId);
      setTimeout(() => setBouncingApp((cur) => (cur === appId ? null : cur)), 650);

      const nextZ = ++topZRef.current;
      setWindows((prev) => {
        const existing = prev.find((w) => w.appId === appId);
        const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
        const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
        const openCount = prev.filter((w) => w.isOpen && !w.isMinimized).length;
        const freshGeom = computeCenteredBlankGeometry(def, vw, vh, openCount);

        if (existing) {
          if (!existing.isOpen) {
            playOSSound('open', soundEnabled);
          } else {
            playOSSound('click', soundEnabled);
          }
          return prev.map((w) =>
            w.appId === appId
              ? {
                  ...w,
                  isOpen: true,
                  isMinimized: false,
                  zIndex: nextZ,
                  position: w.isOpen ? w.position : freshGeom.position,
                  size: w.isOpen ? w.size : freshGeom.size,
                  payload: payload ? { ...w.payload, ...payload } : w.payload,
                }
              : w
          );
        }

        playOSSound('open', soundEnabled);
        const newWin: AppWindowState = {
          id: appId,
          appId,
          title: def.dockTitle,
          isOpen: true,
          isMinimized: false,
          isMaximized: false,
          zIndex: nextZ,
          position: freshGeom.position,
          size: freshGeom.size,
          minSize: def.minSize,
          payload,
        };
        return [...prev, newWin];
      });
      setActiveWindowId(appId);
      setMobileSheetOpen(true);
    },
    [closeOverlays, soundEnabled]
  );

  const closeWindow = useCallback(
    (id: string) => {
      playOSSound('close', soundEnabled);
      setWindows((prev) => {
        const updated = prev.map((w) =>
          w.id === id ? { ...w, isOpen: false, isMinimized: false, isMaximized: false } : w
        );
        const remaining = updated
          .filter((w) => w.isOpen && !w.isMinimized)
          .sort((a, b) => b.zIndex - a.zIndex);
        setActiveWindowId(remaining[0]?.id ?? null);
        return updated;
      });
    },
    [soundEnabled]
  );

  const minimizeWindow = useCallback(
    (id: string) => {
      playOSSound('minimize', soundEnabled);
      setWindows((prev) => {
        const updated = prev.map((w) =>
          w.id === id ? { ...w, isMinimized: true } : w
        );
        const remaining = updated
          .filter((w) => w.isOpen && !w.isMinimized)
          .sort((a, b) => b.zIndex - a.zIndex);
        setActiveWindowId(remaining[0]?.id ?? null);
        return updated;
      });
    },
    [soundEnabled]
  );

  const maximizeWindow = useCallback(
    (id: string) => {
      playOSSound('click', soundEnabled);
      const nextZ = ++topZRef.current;
      setWindows((prev) =>
        prev.map((w) =>
          w.id === id
            ? {
                ...w,
                isMaximized: !w.isMaximized,
                isMinimized: false,
                zIndex: nextZ,
              }
            : w
        )
      );
      setActiveWindowId(id);
    },
    [soundEnabled]
  );

  const updateWindowPosition = useCallback((id: string, position: WindowPosition) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, position, isMaximized: false } : w))
    );
  }, []);

  const updateWindowSize = useCallback(
    (id: string, size: WindowSize, position?: WindowPosition) => {
      setWindows((prev) =>
        prev.map((w) =>
          w.id === id
            ? {
                ...w,
                size,
                position: position ?? w.position,
                isMaximized: false,
              }
            : w
        )
      );
    },
    []
  );

  const tileWindow = useCallback(
    (id: string, side: 'left' | 'right' | 'center') => {
      if (typeof window === 'undefined') return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const topOffset = 40;
      const bottomMargin = 92;
      const usableH = Math.max(360, vh - topOffset - bottomMargin);
      const gap = 12;

      playOSSound('click', soundEnabled);
      setWindows((prev) =>
        prev.map((w) => {
          if (w.id !== id) return w;
          if (side === 'left') {
            return {
              ...w,
              isMaximized: false,
              position: { x: gap, y: topOffset },
              size: { width: Math.floor((vw - gap * 3) / 2), height: usableH },
            };
          }
          if (side === 'right') {
            const halfW = Math.floor((vw - gap * 3) / 2);
            return {
              ...w,
              isMaximized: false,
              position: { x: halfW + gap * 2, y: topOffset },
              size: { width: halfW, height: usableH },
            };
          }
          const def = APP_REGISTRY[w.appId];
          const cw = Math.min(def.defaultSize.width, vw - 48);
          const ch = Math.min(def.defaultSize.height, usableH);
          return {
            ...w,
            isMaximized: false,
            position: {
              x: Math.round((vw - cw) / 2),
              y: Math.round(topOffset + (usableH - ch) / 2),
            },
            size: { width: cw, height: ch },
          };
        })
      );
      focusWindow(id);
    },
    [focusWindow, soundEnabled]
  );

  const closeAllWindows = useCallback(() => {
    playOSSound('close', soundEnabled);
    setWindows((prev) =>
      prev.map((w) => ({ ...w, isOpen: false, isMinimized: false, isMaximized: false }))
    );
    setActiveWindowId(null);
  }, [soundEnabled]);

  const openContextMenu = useCallback((x: number, y: number) => {
    setSpotlightOpen(false);
    setControlCenterOpen(false);
    setNotificationsOpen(false);
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
    const menuW = 228;
    const menuH = 260;
    setContextMenu({
      isOpen: true,
      x: Math.min(x, vw - menuW - 12),
      y: Math.min(Math.max(36, y), vh - menuH - 12),
    });
  }, []);

  const emptyTrash = useCallback(() => {
    playOSSound('trash', soundEnabled);
    setTrashItems([]);
    showToast('Trash emptied');
  }, [showToast, soundEnabled]);

  const restoreTrash = useCallback(() => {
    playOSSound('open', soundEnabled);
    setTrashItems(INITIAL_TRASH_ITEMS);
    showToast('Trash items restored');
  }, [showToast, soundEnabled]);

  const activeAppId: AppId = useMemo(() => {
    const active = windows.find(
      (w) => w.id === activeWindowId && w.isOpen && !w.isMinimized
    );
    return active?.appId ?? 'finder';
  }, [activeWindowId, windows]);

  const runMenuAction = useCallback(
    (actionId: string) => {
      closeOverlays();
      if (actionId.startsWith('open:')) {
        const app = actionId.replace('open:', '') as AppId;
        openApp(app);
        return;
      }
      if (actionId.startsWith('project:')) {
        const projectId = actionId.replace('project:', '');
        openApp('safari', { projectId });
        return;
      }
      if (actionId === 'window:close' && activeWindowId) {
        closeWindow(activeWindowId);
        return;
      }
      if (actionId === 'window:minimize' && activeWindowId) {
        minimizeWindow(activeWindowId);
        return;
      }
      if (actionId === 'window:maximize' && activeWindowId) {
        maximizeWindow(activeWindowId);
        return;
      }
      if (actionId === 'window:tile-left' && activeWindowId) {
        tileWindow(activeWindowId, 'left');
        return;
      }
      if (actionId === 'window:tile-right' && activeWindowId) {
        tileWindow(activeWindowId, 'right');
        return;
      }
      if (actionId === 'theme:toggle') {
        toggleTheme();
        return;
      }
      if (actionId === 'glass:toggle') {
        toggleGlassStyle();
        return;
      }
      if (actionId === 'wallpaper:cycle') {
        cycleWallpaper();
        return;
      }
      if (actionId === 'ui:mission') {
        setMissionControlOpen((p) => !p);
        return;
      }
      if (actionId === 'ui:launchpad') {
        setLaunchpadOpen((p) => !p);
        return;
      }
      if (actionId === 'ui:welcome') {
        setWelcomeOpen(true);
        return;
      }
      if (actionId === 'ui:print') {
        window.print();
        return;
      }
      if (actionId === 'trash:empty') {
        emptyTrash();
        return;
      }
      if (actionId === 'os:lock') {
        lockOS();
        return;
      }
      if (actionId === 'terminal:neofetch') {
        openApp('terminal');
      }
    },
    [
      activeWindowId,
      closeOverlays,
      closeWindow,
      cycleWallpaper,
      emptyTrash,
      lockOS,
      maximizeWindow,
      minimizeWindow,
      openApp,
      tileWindow,
      toggleGlassStyle,
      toggleTheme,
    ]
  );

  // Global macOS keyboard shortcuts (Cmd+K for Spotlight, Esc to dismiss overlays, Cmd+W close)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isLocked) return;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setControlCenterOpen(false);
        setNotificationsOpen(false);
        setContextMenu({ isOpen: false, x: 0, y: 0 });
        setSpotlightOpen((prev) => !prev);
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'l') {
        e.preventDefault();
        toggleTheme();
        return;
      }

      if (e.key === 'Escape') {
        closeOverlays();
        setSelectedDesktopIcon(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeOverlays, isLocked, toggleTheme]);

  const value: OSContextValue = {
    isLocked,
    unlockOS,
    lockOS,
    theme,
    setTheme,
    toggleTheme,
    glassStyle,
    setGlassStyle,
    toggleGlassStyle,
    reduceTransparency,
    setReduceTransparency,
    multipleTabsOpen,
    isTransparencyOff,
    accent,
    setAccent,
    wallpaper,
    setWallpaper,
    cycleWallpaper,
    soundEnabled,
    setSoundEnabled,
    dockMagnification,
    setDockMagnification,
    dockSize,
    setDockSize,
    brightness,
    setBrightness,
    wifiEnabled,
    setWifiEnabled,
    bluetoothEnabled,
    setBluetoothEnabled,
    dndEnabled,
    setDndEnabled,
    windows,
    activeWindowId,
    activeAppId,
    safariProjectId,
    setSafariProjectId,
    finderFilter,
    setFinderFilter,
    aboutSection,
    setAboutSection,
    mobileSheetOpen,
    setMobileSheetOpen,
    openApp,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    focusWindow,
    updateWindowPosition,
    updateWindowSize,
    tileWindow,
    closeAllWindows,
    spotlightOpen,
    setSpotlightOpen,
    controlCenterOpen,
    setControlCenterOpen,
    notificationsOpen,
    setNotificationsOpen,
    launchpadOpen,
    setLaunchpadOpen,
    missionControlOpen,
    setMissionControlOpen,
    welcomeOpen,
    setWelcomeOpen,
    contextMenu,
    openContextMenu,
    closeOverlays,
    selectedDesktopIcon,
    setSelectedDesktopIcon,
    bouncingApp,
    trashItems,
    emptyTrash,
    restoreTrash,
    runMenuAction,
    toastMessage,
    showToast,
  };

  return <OSContext.Provider value={value}>{children}</OSContext.Provider>;
}

export function useOS(): OSContextValue {
  const ctx = useContext(OSContext);
  if (!ctx) {
    throw new Error('useOS must be used inside an OSProvider');
  }
  return ctx;
}
