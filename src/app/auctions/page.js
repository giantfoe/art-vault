import { getActiveAuctions, getArtworkById } from "@/data/artworks";
import AuctionCard from "@/components/AuctionCard";
import styles from "./page.module.css";

export const metadata = {
  title: "Live Auctions | Arts Vault",
  description: "Bid on extraordinary Sierra Leonean artworks in our live auctions.",
};

export default function AuctionsPage() {
  const activeAuctions = getActiveAuctions();

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className="container">
          <span className={`label-md ${styles.pageLabel}`}>
            <span className={styles.liveDot} />
            Live Now
          </span>
          <h1 className={styles.pageTitle}>Auctions</h1>
          <p className={styles.pageSub}>
            Bid on extraordinary pieces from verified Sierra Leonean artists. All auctions include
            Certificate of Authenticity and worldwide shipping.
          </p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: "var(--space-16)" }}>
        <div className={styles.grid}>
          {activeAuctions.map((auction) => {
            const artwork = getArtworkById(auction.artworkId);
            if (!artwork) return null;
            return <AuctionCard key={auction.id} auction={auction} artwork={artwork} />;
          })}
        </div>

        {activeAuctions.length === 0 && (
          <div className={styles.empty}>
            <h3>No active auctions</h3>
            <p>Check back soon for new auction listings.</p>
          </div>
        )}
      </div>
    </div>
  );
}
