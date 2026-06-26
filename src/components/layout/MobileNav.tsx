'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './MobileNav.module.css';

const MOBILE_TABS = [
  { href: '/', label: 'Dashboard', icon: '◫' },
  { href: '/states', label: 'Rankings', icon: '≡' },
  { href: '/compare', label: 'Compare', icon: '⇄' },
  { href: '/weather', label: 'Weather', icon: '☁' },
  { href: '/settings', label: 'Settings', icon: '⚙' },
];

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className={styles.mobileNav} id="mobile-nav">
      {MOBILE_TABS.map(({ href, label, icon }) => {
        const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className={`${styles.tab} ${isActive ? styles.active : ''}`}
          >
            <span className={styles.icon}>{icon}</span>
            <span className={styles.label}>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
