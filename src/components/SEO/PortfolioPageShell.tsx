import React from 'react';
import Link from 'next/link';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import styles from '@/app/seo-pages.module.css';

interface BreadcrumbLink {
  name: string;
  href?: string;
}

interface PortfolioPageShellProps {
  activeRoute: 'projects' | 'experience';
  breadcrumbs: BreadcrumbLink[];
  desktopLaunchHref: string;
  desktopLaunchLabel: string;
  children: React.ReactNode;
}

/**
 * Shared server-rendered shell providing crawlable navigation, breadcrumbs,
 * and a launch button back into the interactive PortfolioOS desktop.
 */
export function PortfolioPageShell({
  activeRoute,
  breadcrumbs,
  desktopLaunchHref,
  desktopLaunchLabel,
  children,
}: PortfolioPageShellProps) {
  return (
    <div className={styles.pageViewport}>
      <div className={styles.container}>
        <header className={styles.topBar}>
          <nav className={styles.navLinks} aria-label="Portfolio sections">
            <Link href="/" className={styles.navLink}>
              {PORTFOLIO_DATA.identity.fullName}
            </Link>
            <Link
              href="/projects"
              className={`${styles.navLink} ${activeRoute === 'projects' ? styles.navLinkActive : ''}`}
            >
              Projects ({PORTFOLIO_DATA.projects.length})
            </Link>
            <Link
              href="/experience"
              className={`${styles.navLink} ${activeRoute === 'experience' ? styles.navLinkActive : ''}`}
            >
              Experience &amp; Skills
            </Link>
          </nav>

          <Link href={desktopLaunchHref} className={styles.ctaButton}>
            {desktopLaunchLabel}
          </Link>
        </header>

        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          {breadcrumbs.map((crumb, index) => (
            <React.Fragment key={crumb.name}>
              {index > 0 && <span aria-hidden="true">/</span>}
              {crumb.href ? (
                <Link href={crumb.href}>{crumb.name}</Link>
              ) : (
                <span aria-current="page">{crumb.name}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <main>{children}</main>
      </div>
    </div>
  );
}
