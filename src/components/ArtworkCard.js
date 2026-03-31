import Link from "next/link";
import Image from "next/image";
import styles from "./ArtworkCard.module.css";
import { getArtistById, formatPrice, getAuctionByArtworkId } from "@/data/artworks";
import AuctionTimer from "./AuctionTimer";

export default function ArtworkCard({ artwork, priority = false }) {
  const artist = getArtistById(artwork.artistId);
  const auction = artwork.listingType === "auction" ? getAuctionByArtworkId(artwork.id) : null;

  return (
    <Link href={`/artwork/${artwork.id}`} className={styles.card}>
      <div className={styles.imageWrap}>
        <Image
          src={artwork.images[0]}
          alt={artwork.title}
          width={600}
          height={750}
          className={styles.image}
          priority={priority}
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
        />
        <div className={styles.overlay}>
          <span className={styles.viewDetails}>View Details</span>
        </div>
        {artwork.listingType === "auction" && (
          <span className={`chip chip-auction ${styles.badge}`}>
            Live Auction
          </span>
        )}
      </div>

      <div className={styles.info}>
        <h3 className={styles.title}>{artwork.title}</h3>
        <p className={styles.artist}>{artist?.artistName}</p>

        <div className={styles.bottom}>
          {auction ? (
            <div className={styles.auctionInfo}>
              <span className={styles.priceLabel}>Current Bid</span>
              <span className={styles.price}>{formatPrice(auction.currentBid)}</span>
              <AuctionTimer endTime={auction.endTime} compact />
            </div>
          ) : (
            <span className={styles.price}>{formatPrice(artwork.price)}</span>
          )}
        </div>

        <div className={styles.meta}>
          <span className={styles.medium}>{artwork.medium}</span>
          {artwork.dimensions && (
            <span className={styles.dims}>
              {artwork.dimensions.width} × {artwork.dimensions.height}
              {artwork.dimensions.unit}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
