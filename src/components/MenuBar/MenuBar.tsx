'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  BatteryCharging,
  Bell,
  Search,
  SlidersHorizontal,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { APP_REGISTRY } from '@/data/apps';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { useOS } from '@/context/OSContext';
import styles from './MenuBar.module.css';

export function MenuBar() {
  const {
    activeAppId,
    openApp,
    runMenuAction,
    spotlightOpen,
    setSpotlightOpen,
    controlCenterOpen,
    setControlCenterOpen,
    notificationsOpen,
    setNotificationsOpen,
    wifiEnabled,
    dndEnabled,
    closeAllWindows,
  } = useOS();

  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [clockText, setClockText] = useState<string>('');
  const barRef = useRef<HTMLDivElement>(null);

  const activeDef = APP_REGISTRY[activeAppId];

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const weekday = now.toLocaleDateString('en-US', { weekday: 'short' });
      const month = now.toLocaleDateString('en-US', { month: 'short' });
      const day = now.getDate();
      const time = now.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      });
      setClockText(`${weekday} ${month} ${day}  ${time}`);
    };
    updateClock();
    const timer = setInterval(updateClock, 10000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener('mousedown', handleOutside);
    return () => window.removeEventListener('mousedown', handleOutside);
  }, []);

  const appleMenuItems = [
    { label: 'About This Portfolio', actionId: 'open:about' },
    { label: 'Show Welcome Message', actionId: 'ui:welcome' },
    { label: 'System Settings...', actionId: 'open:settings', dividerBefore: true },
    { label: 'Launchpad', actionId: 'ui:launchpad' },
    { label: 'Mission Control', actionId: 'ui:mission' },
    { label: 'Cycle Wallpaper', actionId: 'wallpaper:cycle', dividerBefore: true },
    { label: 'Close All Windows', actionId: 'close-all' },
    { label: 'Lock Screen', shortcut: '⌃⌘Q', actionId: 'os:lock', dividerBefore: true },
  ];

  const handleSelectAction = (actionId: string) => {
    setOpenMenu(null);
    if (actionId === 'close-all') {
      closeAllWindows();
      return;
    }
    runMenuAction(actionId);
  };

  return (
    <header ref={barRef} className={`${styles.menuBar} no-print`} role="menubar">
      <div className={styles.leftGroup}>
        {/* Brand / Apple Menu */}
        <div className={styles.menuWrapper}>
          <button
            type="button"
            className={`${styles.menuTrigger} ${styles.appleTrigger} ${
              openMenu === '__apple__' ? styles.activeTrigger : ''
            }`}
            onClick={() =>
              setOpenMenu((prev) => (prev === '__apple__' ? null : '__apple__'))
            }
            onMouseEnter={() => {
              if (openMenu) setOpenMenu('__apple__');
            }}
            aria-label="System Menu"
          >
            <img
              src={PORTFOLIO_DATA.identity.avatarPath}
              alt="Brand"
              className={styles.brandMiniLogo}
            />
          </button>

          {openMenu === '__apple__' && (
            <div className={`${styles.dropdown} liquid-popover`} role="menu">
              {appleMenuItems.map((item) => (
                <React.Fragment key={item.label}>
                  {item.dividerBefore && <div className={styles.menuDivider} />}
                  <button
                    type="button"
                    className={styles.dropdownItem}
                    onClick={() => handleSelectAction(item.actionId)}
                    role="menuitem"
                  >
                    <span>{item.label}</span>
                    {item.shortcut && (
                      <span className={styles.shortcut}>{item.shortcut}</span>
                    )}
                  </button>
                </React.Fragment>
              ))}
            </div>
          )}
        </div>

        {/* Active App Name */}
        <span className={styles.activeAppName}>{activeDef.name}</span>

        {/* Dynamic App Menus */}
        {activeDef.menus.map((menu) => (
          <div key={menu.label} className={styles.menuWrapper}>
            <button
              type="button"
              className={`${styles.menuTrigger} ${
                openMenu === menu.label ? styles.activeTrigger : ''
              }`}
              onClick={() =>
                setOpenMenu((prev) => (prev === menu.label ? null : menu.label))
              }
              onMouseEnter={() => {
                if (openMenu) setOpenMenu(menu.label);
              }}
              role="menuitem"
            >
              {menu.label}
            </button>

            {openMenu === menu.label && (
              <div className={`${styles.dropdown} liquid-popover`} role="menu">
                {menu.items.map((item) => (
                  <React.Fragment key={item.label}>
                    {item.dividerBefore && <div className={styles.menuDivider} />}
                    <button
                      type="button"
                      className={styles.dropdownItem}
                      onClick={() => handleSelectAction(item.actionId)}
                      role="menuitem"
                    >
                      <span>{item.label}</span>
                      {item.shortcut && (
                        <span className={styles.shortcut}>{item.shortcut}</span>
                      )}
                    </button>
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Right Status Tray */}
      <div className={styles.rightGroup}>
        {PORTFOLIO_DATA.identity.availableForHire && (
          <button
            type="button"
            className={styles.statusPill}
            onClick={() => openApp('mail')}
            title="Available for new opportunities — click to open Mail"
          >
            <span className={styles.availableDot} />
            <span>Open to Work</span>
          </button>
        )}

        <button
          type="button"
          className={styles.trayBtn}
          onClick={() => {
            setOpenMenu(null);
            setControlCenterOpen((p) => !p);
            setNotificationsOpen(false);
            setSpotlightOpen(false);
          }}
          title={wifiEnabled ? 'Wi-Fi Connected' : 'Wi-Fi Off'}
          aria-label="Wi-Fi Status"
        >
          {wifiEnabled ? <Wifi size={14} /> : <WifiOff size={14} />}
        </button>

        <div className={styles.batteryChip} title="100% — Power Adapter">
          <span className={styles.batteryPercent}>100%</span>
          <BatteryCharging size={15} />
        </div>

        <button
          type="button"
          className={`${styles.trayBtn} ${spotlightOpen ? styles.trayActive : ''}`}
          onClick={() => {
            setOpenMenu(null);
            setControlCenterOpen(false);
            setNotificationsOpen(false);
            setSpotlightOpen((p) => !p);
          }}
          title="Spotlight Search (⌘K)"
          aria-label="Spotlight Search"
        >
          <Search size={14} />
        </button>

        <button
          type="button"
          className={`${styles.trayBtn} ${controlCenterOpen ? styles.trayActive : ''}`}
          onClick={() => {
            setOpenMenu(null);
            setSpotlightOpen(false);
            setNotificationsOpen(false);
            setControlCenterOpen((p) => !p);
          }}
          title="Control Center"
          aria-label="Control Center"
        >
          <SlidersHorizontal size={14} />
        </button>

        <button
          type="button"
          className={`${styles.clockBtn} ${notificationsOpen ? styles.trayActive : ''}`}
          onClick={() => {
            setOpenMenu(null);
            setSpotlightOpen(false);
            setControlCenterOpen(false);
            setNotificationsOpen((p) => !p);
          }}
          title="Notification Center"
        >
          {dndEnabled && <Bell size={12} className={styles.dndIcon} />}
          <span>{clockText || 'PortfolioOS'}</span>
        </button>
      </div>
    </header>
  );
}
