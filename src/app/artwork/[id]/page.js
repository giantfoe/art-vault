"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getArtworkById, getArtistById, getAuctionByArtworkId, formatPrice, getBidIncrement, artworks } from "@/data/artworks";
import AuctionTimer from "@/components/AuctionTimer";
import ArtworkCard from "@/components/ArtworkCard";
import styles from "./page.module.css";

export default function ArtworkDetailPage({ params }) {
  const { id } = use(params);
  const artwork = getArtworkById(id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [bidAmount, setBidAmount] = useState("");

  if (!artwork) {
    return (
      <div className={styles.notFound}>
        <h1>Artwork not found</h1>
        <Link href="/marketplace" className="btn btn-primary">Back to Marketplace</Link>
      </div>
    );
  }

  const artist = getArtistById(artwork.artistId);
  const auction = artwork.listingType === "auction" ? getAuctionByArtworkId(artwork.id) : null;
  const related = artworks.filter((a) => a.id !== artwork.id && a.category === artwork.category).slice(0, 3);
  const minBid = auction ? auction.currentBid + getBidIncrement(auction.currentBid) : 0;

  return (
    <div className={styles.page}>
      {/* Breadcrumb */}
      <div className={styles.breadcrumb}>
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/marketplace">Marketplace</Link>
        <span>/</span>
        <span>{artwork.title}</span>
      </div>

      {/* Main Content */}
      <div className={styles.main}>
        {/* Image Gallery */}
        <div className={styles.gallery}>
          <div className={styles.mainImage}>
            <Image
              src={artwork.images[selectedImage]}
              alt={artwork.title}
              width={800}
              height={1000}
              priority
              className={styles.image}
            />
          </div>
          <div className={styles.thumbnails}>
            {artwork.images.map((img, i) => (
              <button
                key={i}
                className={`${styles.thumb} ${selectedImage === i ? styles.thumbActive : ""}`}
                onClick={() => setSelectedImage(i)}
              >
                <Image src={img} alt={`${artwork.title} view ${i + 1}`} width={100} height={120} className={styles.thumbImg} />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className={styles.details}>
          <div className={styles.detailsTop}>
            {artwork.listingType === "auction" && (
              <span className="chip chip-auction">Live Auction</span>
            )}
            <h1 className={styles.title}>{artwork.title}</h1>

            {/* Artist snippet */}
            <Link href={`/artist/${artist?.id}`} className={styles.artistLink}>
              <Image
                src={artist?.photo || ""}
                alt={artist?.name || ""}
                width={44}
                height={44}
                className={styles.artistAvatar}
              />
              <div>
                <span className={styles.artistName}>{artist?.name}</span>
                <span className={styles.artistLocation}>{artist?.location}</span>
              </div>
              {artist?.verified && <span className="chip chip-gold">Verified</span>}
            </Link>
          </div>

          {/* Price / Auction */}
          {auction ? (
            <div className={styles.auctionBox}>
              <div className={styles.bidRow}>
                <div>
                  <span className={styles.priceLabel}>Current Bid</span>
                  <span className={styles.priceValue}>{formatPrice(auction.currentBid)}</span>
                  <span className={styles.bidCount}>{auction.totalBids} bids</span>
                </div>
                <div>
                  <span className={styles.priceLabel}>Time Remaining</span>
                  <AuctionTimer endTime={auction.endTime} />
                </div>
              </div>

              <div className={styles.bidInput}>
                <span className={styles.priceLabel}>Your Bid (min {formatPrice(minBid)})</span>
                <div className={styles.bidInputRow}>
                  <input
                    type="number"
                    className="input-field"
                    placeholder={`${minBid}`}
                    value={bidAmount}
                    onChange={(e) => setBidAmount(e.target.value)}
                    min={minBid}
                  />
                  <button className="btn btn-primary">Place Bid</button>
                </div>
              </div>

              {auction.buyNowPrice && (
                <div className={styles.buyNowOption}>
                  <span className={styles.buyNowText}>Or buy now for {formatPrice(auction.buyNowPrice)}</span>
                  <button className="btn btn-gold">Buy Now</button>
                </div>
              )}

              {/* Bid History */}
              <div className={styles.bidHistory}>
                <h3 className={styles.subheading}>Bid History</h3>
                {auction.bids.slice().reverse().map((bid) => (
                  <div key={bid.id} className={styles.bidItem}>
                    <span className={styles.bidder}>{bid.bidderId}</span>
                    <span className={styles.bidAmountText}>{formatPrice(bid.amount)}</span>
                    <span className={styles.bidTime}>
                      {new Date(bid.timestamp).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className={styles.priceBox}>
              <span className={styles.priceValue}>{formatPrice(artwork.price)}</span>
              <button className="btn btn-primary" style={{ width: "100%" }}>Add to Cart</button>
            </div>
          )}

          {/* Details */}
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Medium</span>
              <span className={styles.infoValue}>{artwork.medium}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Dimensions</span>
              <span className={styles.infoValue}>
                {artwork.dimensions.width} × {artwork.dimensions.height}
                {artwork.dimensions.depth ? ` × ${artwork.dimensions.depth}` : ""} {artwork.dimensions.unit}
              </span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Year</span>
              <span className={styles.infoValue}>{artwork.yearCreated}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Category</span>
              <span className={styles.infoValue}>{artwork.category}</span>
            </div>
          </div>

          {/* Description */}
          <div className={styles.descSection}>
            <h3 className={styles.subheading}>About This Work</h3>
            <p className={styles.description}>{artwork.description}</p>
          </div>

          {/* Shipping */}
          <div className={styles.shippingInfo}>
            <h3 className={styles.subheading}>Shipping & Provenance</h3>
            <div className={styles.shippingGrid}>
              <div className={styles.shippingItem}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
                <span>Ships worldwide from {artist?.location}</span>
              </div>
              <div className={styles.shippingItem}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>
                <span>Certificate of Authenticity included</span>
              </div>
              <div className={styles.shippingItem}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
                <span>Secure payment via escrow</span>
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className={styles.tags}>
            {artwork.tags.map((tag) => (
              <span key={tag} className="chip">{tag}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className={styles.related}>
          <div className="container">
            <h2 className={styles.relatedTitle}>Related Works</h2>
            <div className={styles.relatedGrid}>
              {related.map((art) => (
                <ArtworkCard key={art.id} artwork={art} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
