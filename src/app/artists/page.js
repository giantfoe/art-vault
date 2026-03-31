import Image from "next/image";
import Link from "next/link";
import { artists, getArtworksByArtist } from "@/data/artworks";
import styles from "./page.module.css";

export const metadata = {
  title: "Artists | Arts Vault",
  description: "Discover verified Sierra Leonean artists on Arts Vault.",
};

export default function ArtistsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className="container">
          <span className={`label-md ${styles.pageLabel}`}>Our Community</span>
          <h1 className={styles.pageTitle}>Artists</h1>
          <p className={styles.pageSub}>
            Discover Sierra Leone&rsquo;s finest contemporary artists. Each creator is verified through our rigorous provenance process.
          </p>
        </div>
      </div>

      <div className="container">
        <div className={styles.grid}>
          {artists.map((artist) => {
            const works = getArtworksByArtist(artist.id);
            return (
              <Link key={artist.id} href={`/artist/${artist.id}`} className={styles.card}>
                <div className={styles.cardImage}>
                  <Image
                    src={artist.photo}
                    alt={artist.name}
                    width={400}
                    height={500}
                    className={styles.photo}
                  />
                  <div className={styles.cardOverlay}>
                    <span className={styles.viewProfile}>View Profile</span>
                  </div>
                </div>
                <div className={styles.cardInfo}>
                  <div className={styles.cardTop}>
                    <h2 className={styles.cardName}>{artist.name}</h2>
                    <p className={styles.cardLocation}>{artist.location}</p>
                  </div>
                  <div className={styles.cardMeta}>
                    {artist.verified && <span className="chip chip-gold">Verified</span>}
                    <span className="chip chip-primary">{artist.tier}</span>
                  </div>
                  <p className={styles.cardBio}>{artist.bio.substring(0, 120)}...</p>
                  <div className={styles.cardStats}>
                    <span>{works.length} works</span>
                    <span>{artist.totalSales} sold</span>
                    <span>★ {artist.rating}</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
