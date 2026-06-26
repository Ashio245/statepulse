'use client';

import React, { ReactNode } from 'react';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import MobileNav from './MobileNav';
import styles from './AppShell.module.css';

export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <Sidebar />
      <TopBar />
      <main className={styles.main} id="main-content">
        <div className={styles.content}>
          {children}
        </div>
      </main>
      <MobileNav />
    </div>
  );
}
