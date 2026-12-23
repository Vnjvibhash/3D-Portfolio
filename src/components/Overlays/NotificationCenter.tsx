'use client';

import React, { useState } from 'react';
import { Bell, Calendar, CheckCircle2, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { useOS } from '@/context/OSContext';
import styles from './NotificationCenter.module.css';

function getTodayInfo() {
  const d = new Date();
  return {
    weekday: d.toLocaleDateString('en-US', { weekday: 'long' }).toUpperCase(),
    day: String(d.getDate()),
    monthYear: d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
  };
}

export function NotificationCenter() {
  const { notificationsOpen, setNotificationsOpen, openApp } = useOS();
  const [dismissedIds, setDismissedIds] = useState<string[]>([]);

  if (!notificationsOpen) return null;

  const dateInfo = getTodayInfo();

  const visibleNotifs = PORTFOLIO_DATA.notifications.filter(
    (n) => !dismissedIds.includes(n.id)
  );

  return (
    <div
      className={styles.overlay}
      onClick={() => setNotificationsOpen(false)}
    >
      <aside
        className={`${styles.drawer} liquid-popover mac-scroll`}
        onClick={(e) => e.stopPropagation()}
        aria-label="Notification Center"
      >
        {/* Today Calendar Widget */}
        <div className={`${styles.widgetCard} liquid-card`}>
          <div className={styles.calTop}>
            <span className={styles.calWeekday}>{dateInfo.weekday}</span>
            <Calendar size={14} className={styles.calIcon} />
          </div>
          <div className={styles.calDayNum}>{dateInfo.day}</div>
          <div className={styles.calMonth}>{dateInfo.monthYear}</div>
        </div>

        {/* Availability Quick Widget */}
        <button
          type="button"
          className={`${styles.statusCard} liquid-card`}
          onClick={() => openApp('mail')}
        >
          <CheckCircle2 size={18} className={styles.availIcon} />
          <div className={styles.availText}>
            <strong>{PORTFOLIO_DATA.identity.availability}</strong>
            <span>Click to send a direct inquiry</span>
          </div>
        </button>

        {/* Notifications Header */}
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTitle}>
            <Bell size={12} />
            Notifications
          </span>
          {visibleNotifs.length > 0 && (
            <button
              type="button"
              className={styles.clearBtn}
              onClick={() =>
                setDismissedIds(PORTFOLIO_DATA.notifications.map((n) => n.id))
              }
            >
              Clear All
            </button>
          )}
        </div>

        {visibleNotifs.length === 0 ? (
          <div className={styles.emptyNotifs}>
            All caught up! Try opening Finder, Safari, or Terminal from the Dock.
          </div>
        ) : (
          visibleNotifs.map((n) => (
            <div key={n.id} className={`${styles.notifCard} liquid-card`}>
              <div className={styles.notifTop}>
                <span className={styles.notifApp}>{n.app}</span>
                <div className={styles.notifMeta}>
                  <span className={styles.notifTime}>{n.time}</span>
                  <button
                    type="button"
                    className={styles.dismissBtn}
                    onClick={() => setDismissedIds((prev) => [...prev, n.id])}
                    aria-label="Dismiss notification"
                  >
                    <X size={12} />
                  </button>
                </div>
              </div>
              <strong className={styles.notifTitle}>{n.title}</strong>
              <p className={styles.notifBody}>{n.body}</p>
            </div>
          ))
        )}
      </aside>
    </div>
  );
}
