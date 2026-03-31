import Link from "next/link";
import Image from "next/image";
import { getArtistById, formatPrice } from "@/data/artworks";
import AuctionTimer from "./AuctionTimer";
import styles from "./AuctionCard.module.css";

export default function AuctionCard({ auction, artwork }) {
  const artist = getArtistById(artwork.artistId);

  return (
    <Link href={`/artwork/${artwork.id}`} className={styles.card}>
      <div className={styles.imageWrap}>
        <Image
          src={artwork.images[0]}
          alt={artwork.title}
          width={600}
          height={400}
          className={styles.image}
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className={styles.liveTag}>
          <span className={styles.liveDot} />
          Live
        </div>
      </div>
      <div className={styles.body}>
        <div className={styles.top}>
          <h3 className={styles.title}>{artwork.title}</h3>
          <p className={styles.artist}>{artist?.artistName}</p>
        </div>
        <div className={styles.bidSection}>
          <div className={styles.bidInfo}>
            <span className={styles.bidLabel}>Current Bid</span>
            <span className={styles.bidAmount}>{formatPrice(auction.currentBid)}</span>
            <span className={styles.bidCount}>{auction.totalBids} bids</span>
          </div>
          <div className={styles.timerWrap}>
            <span className={styles.bidLabel}>Ends In</span>
            <AuctionTimer endTime={auction.endTime} />
          </div>
        </div>
        {auction.buyNowPrice && (
          <div className={styles.buyNow}>
            <span className={styles.buyNowLabel}>Buy Now</span>
            <span className={styles.buyNowPrice}>{formatPrice(auction.buyNowPrice)}</span>
          </div>
        )}
      </div>
    </Link>
  );
}
