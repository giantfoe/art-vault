"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export default function AboutPage() {
  return (
    <div className={styles.aboutContainer}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={`container ${styles.heroContent}`}>
          <div className={styles.heroText}>
            <h1 className="display-lg text-primary">Discover the Soul of Sierra Leone</h1>
            <p className="title-md text-muted">
              Arts Vault is more than a marketplace. We are a digital sanctuary dedicated to preserving, celebrating, and sharing the authentic creativity of Sierra Leone with the world.
            </p>
          </div>
          <div className={styles.heroImageWrapper}>
            <Image 
              src="https://images.unsplash.com/photo-1544465544-1b71aee9dfa3?auto=format&fit=crop&q=80"
              alt="Sierra Leone Artist at work"
              fill
              style={{ objectFit: 'cover' }}
              className={styles.heroImage}
              priority
            />
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className={`section ${styles.missionSection}`}>
        <div className="container">
          <div className={styles.missionGrid}>
            <div className={styles.missionCard}>
              <h2 className="display-sm text-primary">Our Mission</h2>
              <div className="curator-divider-horizontal"></div>
              <p className="body-lg text-muted">
                To democratize access to Sierra Leonean art by providing local artists with a globally reaching storefront, while ensuring collectors worldwide can acquire authentic, high-quality African art with complete trust.
              </p>
            </div>
            
            <div className={styles.missionCard}>
              <h2 className="display-sm text-primary">Our Vision</h2>
              <div className="curator-divider-horizontal"></div>
              <p className="body-lg text-muted">
                We envision a future where Sierra Leone's rich cultural heritage is globally recognized and valued, empowering artists economically and placing Freetown on the map as a major hub for contemporary African art.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="container">
        <div className={styles.valuesSection}>
          <div className={styles.valuesHeader}>
            <h2 className="display-md text-primary">Why Arts Vault?</h2>
            <p className="body-lg text-muted">Built on trust, quality, and cultural respect.</p>
          </div>
          <div className={styles.valuesGrid}>
            <div className={styles.valueItem}>
              <h3 className="title-lg text-gold">Authenticity Guaranteed</h3>
              <p className="body-md text-muted">Every piece is vetted and comes with a certificate of authenticity directly from the artist.</p>
            </div>
            <div className={styles.valueItem}>
              <h3 className="title-lg text-gold">Fair to Artists</h3>
              <p className="body-md text-muted">Our commission rates are the lowest in the industry, ensuring creators keep the vast majority of their sales.</p>
            </div>
            <div className={styles.valueItem}>
              <h3 className="title-lg text-gold">Global Shipping</h3>
              <p className="body-md text-muted">We partner with premium international couriers to deliver art safely to your doorstep anywhere in the world.</p>
            </div>
            <div className={styles.valueItem}>
              <h3 className="title-lg text-gold">Curatorial Excellence</h3>
              <p className="body-md text-muted">We don't accept everyone. Our marketplace features only high-quality contemporary and traditional art.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`section ${styles.ctaSection}`}>
        <div className={`container ${styles.ctaContent}`}>
          <h2 className="display-md text-on-primary">Join the Movement</h2>
          <p className="title-md text-on-primary-container">
            Whether you're looking to acquire a masterpiece or showcase your portfolio, there's a place for you in the Vault.
          </p>
          <div className={styles.ctaActions}>
            <Link href="/marketplace" className="btn btn-gold">
              Explore Collection
            </Link>
            <Link href="/auth/register" className="btn btn-secondary">
              Apply as Artist
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
