'use client';

import React from 'react';
import { useAppContext } from '@/lib/context/AppContext';
import styles from './TopBar.module.css';

export default function TopBar() {
  const { settings, setTheme } = useAppContext();

  return (
    <header className={styles.topbar} id="topbar">
      <div className={styles.left}>
        <button className={styles.mobileMenu} id="mobile-menu-trigger" aria-label="Menu">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
            <line x1="3" y1="5" x2="17" y2="5" />
            <line x1="3" y1="10" x2="17" y2="10" />
            <line x1="3" y1="15" x2="17" y2="15" />
          </svg>
        </button>
        <div className={styles.breadcrumb}>
          <span className={styles.breadcrumbLabel}>Ticket Market Intelligence</span>
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.freshness} id="data-freshness">
          <span className={styles.freshnessIcon}>●</span>
          <span className={styles.freshnessText}>Seed data</span>
        </div>

        <button
          className={styles.themeToggle}
          onClick={() => setTheme(settings.theme === 'light' ? 'dark' : 'light')}
          id="theme-toggle"
          aria-label={`Switch to ${settings.theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {settings.theme === 'light' ? (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M13.5 8.5a5.5 5.5 0 1 1-6-6 4.5 4.5 0 0 0 6 6z" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="8" cy="8" r="3" />
              <line x1="8" y1="1" x2="8" y2="3" />
              <line x1="8" y1="13" x2="8" y2="15" />
              <line x1="1" y1="8" x2="3" y2="8" />
              <line x1="13" y1="8" x2="15" y2="8" />
              <line x1="3.05" y1="3.05" x2="4.46" y2="4.46" />
              <line x1="11.54" y1="11.54" x2="12.95" y2="12.95" />
              <line x1="3.05" y1="12.95" x2="4.46" y2="11.54" />
              <line x1="11.54" y1="4.46" x2="12.95" y2="3.05" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}
