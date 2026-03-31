"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoMark}>AV</span>
          <span className={styles.logoText}>Arts Vault</span>
        </Link>

        <div className={`${styles.links} ${mobileOpen ? styles.open : ""}`}>
          <Link href="/marketplace" className={styles.link} onClick={() => setMobileOpen(false)}>
            Marketplace
          </Link>
          <Link href="/auctions" className={styles.link} onClick={() => setMobileOpen(false)}>
            Auctions
          </Link>
          <Link href="/artists" className={styles.link} onClick={() => setMobileOpen(false)}>
            Artists
          </Link>
          <Link href="/about" className={styles.link} onClick={() => setMobileOpen(false)}>
            About
          </Link>
        </div>

        <div className={styles.actions}>
          <Link href="/cart" className={styles.cartBtn} aria-label="Shopping cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
          </Link>
          <Link href="/auth/login" className={`btn btn-primary ${styles.signInBtn}`}>
            Sign In
          </Link>
        </div>

        <button
          className={`${styles.burger} ${mobileOpen ? styles.burgerOpen : ""}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {mobileOpen && <div className={styles.overlay} onClick={() => setMobileOpen(false)} />}
    </header>
  );
}
