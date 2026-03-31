import Link from "next/link";
import Image from "next/image";
import { getFeaturedArtworks, getActiveAuctions, getArtworkById, getArtistById, formatPrice, artists } from "@/data/artworks";
import ArtworkCard from "@/components/ArtworkCard";
import AuctionCard from "@/components/AuctionCard";
import styles from "./page.module.css";

export default function HomePage() {
  const featured = getFeaturedArtworks().slice(0, 6);
  const activeAuctions = getActiveAuctions();
  const spotlightArtist = artists[0]; // Ibrahim Kamara

  return (
    <>
      {/* ===== HERO ===== */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={`${styles.heroLeft} animate-fade-up delay-1`}>
            <h1 className={styles.heroTitle}>
              The New<br />Legacy.
            </h1>
            <p className={styles.heroSub}>
              Curated digital provenance for contemporary African masters.
              Preservation through technical precision and aesthetic authority.
            </p>
            <div className={styles.heroCtas}>
              <Link href="/marketplace" className="btn btn-primary">
                Explore Collection
              </Link>
              <Link href="/auth/register" className="btn btn-secondary">
                Become an Artist
              </Link>
            </div>
          </div>
          <div className={`${styles.heroRight} animate-fade-up delay-2`}>
            <div className={styles.heroImageStack}>
              <div className={styles.heroImageMain}>
                <Image
                  src="/images/artworks/art-1.png"
                  alt="Featured artwork — Symmetry of Silence by Ibrahim Kamara"
                  width={700}
                  height={900}
                  priority
                  className={styles.heroImg}
                />
                <div className={styles.heroImageCaption}>
                  <span className={styles.captionTitle}>Symmetry of Silence</span>
                  <span className={styles.captionArtist}>Ibrahim Kamara</span>
                </div>
              </div>
              <div className={styles.heroImageSecondary}>
                <Image
                  src="/images/artworks/art-3.png"
                  alt="The Guardian sculpture by Mohamed Bangura"
                  width={300}
                  height={400}
                  priority
                  className={styles.heroImg}
                />
              </div>
            </div>
          </div>
        </div>

        <div className={`${styles.heroStats} animate-fade-up delay-3`}>
          <div className={styles.stat}>
            <span className={styles.statValue}>200+</span>
            <span className={styles.statLabel}>Artists</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>800+</span>
            <span className={styles.statLabel}>Artworks</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>45</span>
            <span className={styles.statLabel}>Countries</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>$100K+</span>
            <span className={styles.statLabel}>Sales Volume</span>
          </div>
        </div>
      </section>

      {/* ===== CURRENT ACQUISITIONS ===== */}
      <section className={styles.acquisitions}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <span className={`label-md ${styles.sectionLabel}`}>Current Acquisitions</span>
              <h2 className={styles.sectionTitle}>
                Verified works with immutable provenance.
              </h2>
            </div>
            <Link href="/marketplace" className="btn btn-tertiary">
              View All →
            </Link>
          </div>

          <div className={styles.artGrid}>
            {featured.map((artwork, i) => (
              <ArtworkCard key={artwork.id} artwork={artwork} priority={i < 3} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== LIVE AUCTIONS ===== */}
      <section className={styles.auctionsSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <span className={`label-md ${styles.sectionLabel}`}>Live Auctions</span>
              <h2 className={styles.sectionTitle}>
                Bid on extraordinary pieces.
              </h2>
            </div>
            <Link href="/auctions" className="btn btn-tertiary">
              All Auctions →
            </Link>
          </div>

          <div className={styles.auctionGrid}>
            {activeAuctions.map((auction) => {
              const artwork = getArtworkById(auction.artworkId);
              if (!artwork) return null;
              return (
                <AuctionCard key={auction.id} auction={auction} artwork={artwork} />
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== ARTIST SPOTLIGHT ===== */}
      <section className={styles.spotlight}>
        <div className={styles.spotlightInner}>
          <div className={`${styles.spotlightImage} animate-fade-up delay-1`}>
            <Image
              src={spotlightArtist.photo}
              alt={spotlightArtist.name}
              width={500}
              height={600}
              className={styles.spotlightPhoto}
            />
          </div>
          <div className={styles.curatorDivider} />
          <div className={`${styles.spotlightContent} animate-fade-up delay-2`}>
            <span className={`label-md ${styles.sectionLabel}`}>Artist Spotlight</span>
            <h2 className={styles.spotlightName}>{spotlightArtist.name}</h2>
            <p className={styles.spotlightBio}>{spotlightArtist.bio}</p>
            <blockquote className={styles.spotlightQuote}>
              &ldquo;{spotlightArtist.quote}&rdquo;
            </blockquote>
            <div className={styles.spotlightMeta}>
              <span className="chip chip-gold">{spotlightArtist.tier}</span>
              <span className={styles.spotlightStat}>{spotlightArtist.totalSales} Works Sold</span>
            </div>
            <Link href={`/artist/${spotlightArtist.id}`} className="btn btn-primary">
              View Full Collection
            </Link>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className={styles.howItWorks}>
        <div className="container">
          <div className={styles.sectionHeader} style={{ justifyContent: "center", textAlign: "center" }}>
            <div>
              <span className={`label-md ${styles.sectionLabel}`}>How It Works</span>
              <h2 className={styles.sectionTitle}>
                From Freetown studios to your walls.
              </h2>
            </div>
          </div>
          <div className={styles.stepsGrid}>
            <div className={styles.step}>
              <span className={styles.stepNumber}>01</span>
              <h3 className={styles.stepTitle}>Discover</h3>
              <p className={styles.stepDesc}>
                Browse curated collections from verified Sierra Leonean artists. Filter by medium, style, and price.
              </p>
            </div>
            <div className={styles.step}>
              <span className={styles.stepNumber}>02</span>
              <h3 className={styles.stepTitle}>Acquire</h3>
              <p className={styles.stepDesc}>
                Purchase directly or bid in our live auctions. Secure payment via Stripe, mobile money, or bank transfer.
              </p>
            </div>
            <div className={styles.step}>
              <span className={styles.stepNumber}>03</span>
              <h3 className={styles.stepTitle}>Receive</h3>
              <p className={styles.stepDesc}>
                Your artwork ships worldwide with tracking and insurance. Each piece includes a Certificate of Authenticity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TRUST BAR ===== */}
      <section className={styles.trustBar}>
        <div className="container">
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
              <div>
                <h4 className={styles.trustTitle}>Verified Artists</h4>
                <p className={styles.trustDesc}>Every artist is vetted and authenticated</p>
              </div>
            </div>
            <div className={styles.trustItem}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                <line x1="1" y1="10" x2="23" y2="10" />
              </svg>
              <div>
                <h4 className={styles.trustTitle}>Secure Payments</h4>
                <p className={styles.trustDesc}>PCI-compliant escrow protection</p>
              </div>
            </div>
            <div className={styles.trustItem}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10" />
                <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
              </svg>
              <div>
                <h4 className={styles.trustTitle}>Global Shipping</h4>
                <p className={styles.trustDesc}>Worldwide delivery with full tracking</p>
              </div>
            </div>
            <div className={styles.trustItem}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
              <div>
                <h4 className={styles.trustTitle}>Certificate of Authenticity</h4>
                <p className={styles.trustDesc}>Digital provenance for every piece</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
