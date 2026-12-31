import Link from "next/link";
import styles from "./notebook-header.module.css";

export default function NotebookHeader() {
  return (
    <header className={styles.header}>
      <a className={styles.skip} href="#content">Skip to content</a>
      <nav aria-label="Portfolio" className={`notebook-inner ${styles.bar}`}>
        <Link prefetch={false} href="/" className={styles.signature} aria-label="Luke Brevoort home">
          L<span>uke </span>B.
        </Link>
        <Link prefetch={false} href="/projects">Work</Link>
        <Link prefetch={false} className={styles.extra} href="/about">About</Link>
        <Link prefetch={false} className={styles.extra} href="/blog/posts">Writing</Link>
        <Link prefetch={false} className={styles.extra} href="/explore">Explore</Link>
        <Link prefetch={false} href="/resume">Résumé</Link>
        <a href="https://github.com/lukebrevoort">GitHub</a>
        <a href="mailto:luke@brevoort.com">Contact</a>
        <button type="button" className={styles.more} popoverTarget="pages" aria-label="More pages">
          <svg width="19" height="16" viewBox="0 0 19 16" aria-hidden="true">
            <path d="M1 3L18 2M1 8H17M2 13L18 14" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>
        <div popover="auto" id="pages" className={styles.menu}>
          <Link prefetch={false} href="/about">About</Link>
          <Link prefetch={false} href="/blog/posts">Writing</Link>
          <Link prefetch={false} href="/explore">Explore</Link>
        </div>
      </nav>
    </header>
  );
}
