'use client';

import React, { useEffect, useState } from 'react';
import { ArrowRight, Fingerprint, Lock } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { useOS } from '@/context/OSContext';
import styles from './LockScreen.module.css';

export function LockScreen() {
  const { isLocked, unlockOS } = useOS();
  const [password, setPassword] = useState('');
  const [clock, setClock] = useState({ time: '02:30', date: 'Tuesday, December 23' });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const time = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });
      const date = now.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      });
      setClock({ time, date });
    };
    update();
    const id = setInterval(update, 5000);
    return () => clearInterval(id);
  }, []);

  if (!isLocked) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPassword('');
    unlockOS();
  };

  return (
    <div className={styles.lockOverlay} role="dialog" aria-modal="true" aria-label="Lock Screen">
      <div className={styles.topClockBlock}>
        <div className={styles.lockDate}>{clock.date}</div>
        <div className={styles.lockTime}>{clock.time}</div>
      </div>

      <form className={styles.authBox} onSubmit={handleSubmit}>
        <div className={styles.avatarCircle}>
          <img
            src={PORTFOLIO_DATA.identity.avatarPath}
            alt={PORTFOLIO_DATA.identity.fullName}
            className={styles.avatarImg}
          />
        </div>
        <h2 className={styles.userName}>{PORTFOLIO_DATA.identity.fullName}</h2>
        <p className={styles.userRole}>{PORTFOLIO_DATA.identity.role}</p>

        <div className={styles.inputRow}>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter any key or click Touch ID"
            className={styles.passwordInput}
            autoFocus
          />
          <button
            type="submit"
            className={styles.unlockArrow}
            aria-label="Unlock Desktop"
          >
            <ArrowRight size={15} />
          </button>
        </div>

        <button
          type="button"
          className={styles.touchIdBtn}
          onClick={unlockOS}
        >
          <Fingerprint size={17} />
          <span>Touch ID or Enter to Unlock Portfolio</span>
        </button>
      </form>

      <div className={styles.bottomHint}>
        <Lock size={12} />
        <span>PortfolioOS 26 · Liquid Glass Edition</span>
      </div>
    </div>
  );
}
