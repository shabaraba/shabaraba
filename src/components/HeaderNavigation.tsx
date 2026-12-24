'use client';

import React from 'react';
import Link from 'next/link';
import styles from './HeaderNavigation.module.css';

const navItems = [
  { label: '製品', href: '/#products' },
  { label: 'ご相談', href: '/#services' },
  { label: 'ブログ', href: '/blog' },
];

const HeaderNavigation: React.FC = () => (
  <header className={styles.header}>
    <div className={styles.headerContent}>
      <Link href="/" className={styles.logo}>
        <span className={styles.logoText}>ShabaDev</span>
      </Link>

      <nav className={styles.navigation}>
        {navItems.map((item) => (
          <Link key={item.href} href={item.href} className={styles.navItem}>
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  </header>
);

export default HeaderNavigation;
