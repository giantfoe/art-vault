import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span className={styles.logoMark}>AV</span>
              <span className={styles.logoText}>Arts Vault</span>
            </div>
            <p className={styles.tagline}>
              Sierra Leone&rsquo;s premier art marketplace. Connecting local
              artists with global collectors since 2026.
            </p>
            <p className={styles.institutional}>
              Institutional Grade Digital Collections
            </p>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitle}>Marketplace</h4>
            <Link href="/marketplace">Browse All</Link>
            <Link href="/auctions">Live Auctions</Link>
            <Link href="/marketplace?category=paintings">Paintings</Link>
            <Link href="/marketplace?category=sculpture">Sculpture</Link>
            <Link href="/marketplace?category=photography">Photography</Link>
            <Link href="/marketplace?category=textiles">Textiles</Link>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitle}>For Artists</h4>
            <Link href="/auth/register">Become an Artist</Link>
            <Link href="/dashboard">Artist Dashboard</Link>
            <Link href="/about">How It Works</Link>
            <Link href="/about">Commission Structure</Link>
            <Link href="/about">Shipping Guide</Link>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitle}>Company</h4>
            <Link href="/about">About Arts Vault</Link>
            <Link href="/about">Provenance</Link>
            <Link href="/about">Press</Link>
            <Link href="/about">Contact</Link>
            <Link href="/about">Legal</Link>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>
            &copy; {new Date().getFullYear()} Arts Vault. Freetown, Sierra
            Leone. All rights reserved.
          </p>
          <div className={styles.bottomLinks}>
            <Link href="/about">Terms</Link>
            <Link href="/about">Privacy</Link>
            <Link href="/about">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
