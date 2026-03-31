import Image from "next/image";
import Link from "next/link";
import { artists, getArtworksByArtist, formatPrice } from "@/data/artworks";
import ArtworkCard from "@/components/ArtworkCard";
import styles from "./page.module.css";

export function generateStaticParams() {
  return artists.map((artist) => ({ id: artist.id }));
}

export default async function ArtistProfilePage({ params }) {
  const { id } = await params;
  const artist = artists.find((a) => a.id === id);

  if (!artist) {
    return (
      <div className={styles.notFound}>
        <h1>Artist not found</h1>
        <Link href="/artists" className="btn btn-primary">Browse Artists</Link>
      </div>
    );
  }

  const artworks = getArtworksByArtist(artist.id);

  return (
    <div className={styles.page}>
      {/* Hero */}
      <div className={styles.hero}>
        <Image
          src={artist.coverImage}
          alt={`${artist.name} studio`}
          width={1400}
          height={500}
          priority
          className={styles.coverImage}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <Image
            src={artist.photo}
            alt={artist.name}
            width={120}
            height={120}
            className={styles.avatar}
          />
          <div className={styles.heroInfo}>
            <div className={styles.heroMeta}>
              {artist.verified && <span className="chip chip-gold">Verified</span>}
              <span className="chip chip-primary">{artist.tier}</span>
            </div>
            <h1 className={styles.name}>{artist.name}</h1>
            <p className={styles.location}>{artist.location}</p>
          </div>
        </div>
      </div>

      <div className={`container ${styles.content}`}>
        <div className={styles.sidebar}>
          {/* Bio */}
          <div className={styles.bioSection}>
            <h2 className={styles.sectionTitle}>About</h2>
            <p className={styles.bio}>{artist.bio}</p>
          </div>

          {/* Quote */}
          <blockquote className={styles.quote}>
            &ldquo;{artist.quote}&rdquo;
          </blockquote>

          {/* Stats */}
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <span className={styles.statValue}>{artist.totalSales}</span>
              <span className={styles.statLabel}>Works Sold</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statValue}>{artist.rating}</span>
              <span className={styles.statLabel}>Rating</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statValue}>{artworks.length}</span>
              <span className={styles.statLabel}>Listed</span>
            </div>
          </div>

          {/* Medium */}
          <div className={styles.mediumSection}>
            <h3 className={styles.sectionTitle}>Medium</h3>
            <div className={styles.mediums}>
              {artist.medium.map((m) => (
                <span key={m} className="chip">{m}</span>
              ))}
            </div>
          </div>

          {/* Social */}
          {artist.socialMedia && (
            <div className={styles.social}>
              <h3 className={styles.sectionTitle}>Connect</h3>
              {artist.socialMedia.instagram && (
                <span className={styles.socialLink}>Instagram: {artist.socialMedia.instagram}</span>
              )}
              {artist.socialMedia.twitter && (
                <span className={styles.socialLink}>Twitter: {artist.socialMedia.twitter}</span>
              )}
            </div>
          )}
        </div>

        {/* Portfolio */}
        <div className={styles.portfolio}>
          <div className={styles.portfolioHeader}>
            <h2 className={styles.portfolioTitle}>Collection</h2>
            <span className={styles.portfolioCount}>{artworks.length} works</span>
          </div>
          <div className={styles.portfolioGrid}>
            {artworks.map((artwork, i) => (
              <ArtworkCard key={artwork.id} artwork={artwork} priority={i < 3} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
