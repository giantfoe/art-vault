"use client";

import { useState, useMemo } from "react";
import { artworks, categories, getAuctionByArtworkId, formatPrice } from "@/data/artworks";
import ArtworkCard from "@/components/ArtworkCard";
import styles from "./page.module.css";

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price_low", label: "Price: Low → High" },
  { value: "price_high", label: "Price: High → Low" },
  { value: "ending_soon", label: "Ending Soon" },
];

const PRICE_RANGES = [
  { label: "All Prices", min: 0, max: Infinity },
  { label: "Under $100", min: 0, max: 100 },
  { label: "$100 – $500", min: 100, max: 500 },
  { label: "$500 – $2,000", min: 500, max: 2000 },
  { label: "$2,000+", min: 2000, max: Infinity },
];

export default function MarketplacePage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPriceRange, setSelectedPriceRange] = useState(0);
  const [selectedListing, setSelectedListing] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    let result = [...artworks];

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.description.toLowerCase().includes(q) ||
          a.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Category
    if (selectedCategory !== "All") {
      result = result.filter((a) => a.category === selectedCategory);
    }

    // Price
    const range = PRICE_RANGES[selectedPriceRange];
    result = result.filter((a) => {
      const price = a.listingType === "auction"
        ? (getAuctionByArtworkId(a.id)?.currentBid || a.price)
        : a.price;
      return price >= range.min && price < range.max;
    });

    // Listing type
    if (selectedListing !== "all") {
      result = result.filter((a) => a.listingType === selectedListing);
    }

    // Sort
    switch (sortBy) {
      case "newest":
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case "price_low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price_high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "ending_soon":
        result.sort((a, b) => {
          const aEnd = a.listingType === "auction" ? new Date(getAuctionByArtworkId(a.id)?.endTime || 0) : Infinity;
          const bEnd = b.listingType === "auction" ? new Date(getAuctionByArtworkId(b.id)?.endTime || 0) : Infinity;
          return aEnd - bEnd;
        });
        break;
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return result;
  }, [selectedCategory, selectedPriceRange, selectedListing, sortBy, searchQuery]);

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className="container">
          <span className={`label-md ${styles.pageLabel}`}>Explore</span>
          <h1 className={styles.pageTitle}>Marketplace</h1>
          <p className={styles.pageSub}>
            All works are verified through our provenance system. Browse {artworks.length} curated pieces from Sierra Leone&rsquo;s finest artists.
          </p>
        </div>
      </div>

      <div className={`container ${styles.content}`}>
        <aside className={styles.sidebar}>
          {/* Search */}
          <div className={styles.filterGroup}>
            <input
              type="text"
              className={`input-field ${styles.searchInput}`}
              placeholder="Search artworks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Categories */}
          <div className={styles.filterGroup}>
            <h3 className={styles.filterTitle}>Category</h3>
            <div className={styles.filterOptions}>
              <button
                className={`${styles.filterBtn} ${selectedCategory === "All" ? styles.active : ""}`}
                onClick={() => setSelectedCategory("All")}
              >
                All Categories
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`${styles.filterBtn} ${selectedCategory === cat ? styles.active : ""}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className={styles.filterGroup}>
            <h3 className={styles.filterTitle}>Price Range</h3>
            <div className={styles.filterOptions}>
              {PRICE_RANGES.map((range, i) => (
                <button
                  key={i}
                  className={`${styles.filterBtn} ${selectedPriceRange === i ? styles.active : ""}`}
                  onClick={() => setSelectedPriceRange(i)}
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>

          {/* Listing Type */}
          <div className={styles.filterGroup}>
            <h3 className={styles.filterTitle}>Listing Type</h3>
            <div className={styles.filterOptions}>
              {[
                { value: "all", label: "All" },
                { value: "buy_now", label: "Buy Now" },
                { value: "auction", label: "Auction" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  className={`${styles.filterBtn} ${selectedListing === opt.value ? styles.active : ""}`}
                  onClick={() => setSelectedListing(opt.value)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div className={styles.mainContent}>
          {/* Toolbar */}
          <div className={styles.toolbar}>
            <span className={styles.resultCount}>
              {filtered.length} artwork{filtered.length !== 1 ? "s" : ""}
            </span>
            <select
              className={styles.sortSelect}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className={styles.grid}>
              {filtered.map((artwork, i) => (
                <ArtworkCard key={artwork.id} artwork={artwork} priority={i < 4} />
              ))}
            </div>
          ) : (
            <div className={styles.empty}>
              <h3>No artworks found</h3>
              <p>Try adjusting your filters or search query.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
