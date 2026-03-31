"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";

export default function AddArtworkPage() {
  const [listingType, setListingType] = useState("buy_now");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate upload + processing delay
    await new Promise((r) => setTimeout(r, 1500));
    console.log("Artwork submitted:", Object.fromEntries(new FormData(e.target)));
    alert("Artwork added successfully to your Vault!");
    window.location.href = "/dashboard";
  };

  return (
    <div className={`container ${styles.addArtworkContainer}`}>
      <div className={styles.header}>
        <Link href="/dashboard" className={styles.backLink}>
          ← Back to Dashboard
        </Link>
        <h1 className="display-sm text-primary">Add New Artwork</h1>
        <p className="body-lg text-muted">List a new piece in your vault.</p>
      </div>

      <form onSubmit={handleSubmit} className={styles.formContainer}>
        
        <div className={styles.formSection}>
          <h2 className="title-lg text-primary">Artwork Details</h2>
          <div className={styles.formGrid}>
            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
              <label className="label-sm text-primary">Title</label>
              <input type="text" name="title" className="input-field" placeholder="E.g., Sunrise over Freetown" required />
            </div>
            
            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
              <label className="label-sm text-primary">Description (Max 500 characters)</label>
              <textarea 
                name="description"
                className={`${styles.textareaField} input-field`} 
                rows="4" 
                placeholder="Describe the inspiration, meaning, and process behind this artwork..."
                required 
              />
            </div>
            
            <div className={styles.formGroup}>
              <label className="label-sm text-primary">Medium</label>
              <input type="text" name="medium" className="input-field" placeholder="E.g., Oil on canvas" required />
            </div>
            
            <div className={styles.formGroup}>
              <label className="label-sm text-primary">Dimensions (cm) - H x W x D</label>
              <input type="text" name="dimensions" className="input-field" placeholder="E.g., 100 x 80 x 2" required />
            </div>

            <div className={styles.formGroup}>
              <label className="label-sm text-primary">Year Created</label>
              <input type="number" name="yearCreated" className="input-field" placeholder="E.g., 2026" required min="1900" max="2099" />
            </div>

            <div className={styles.formGroup}>
              <label className="label-sm text-primary">Category</label>
              <select name="category" className="input-field" required>
                <option value="">Select Category</option>
                <option value="paintings">Paintings & Drawings</option>
                <option value="sculptures">Sculpture & Carvings</option>
                <option value="photography">Photography</option>
                <option value="textiles">Textiles & Fabrics</option>
                <option value="digital">Digital Art & Prints</option>
                <option value="mixed">Mixed Media & Installations</option>
              </select>
            </div>
          </div>
        </div>

        <div className={styles.formSection}>
          <h2 className="title-lg text-primary">Media</h2>
          <p className="body-sm text-muted" style={{marginBottom: "var(--space-4)"}}>Upload 3 to 10 high-quality images of your artwork. The first image will be the cover.</p>
          
          <div className={styles.imageUploadArea}>
            <div className={styles.uploadIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
            </div>
            <p className="body-md fw-600">Click to upload or drag and drop</p>
            <p className="body-sm text-muted">WebP, PNG, or JPG (Max 5MB per image)</p>
          </div>
        </div>

        <div className={styles.formSection}>
          <h2 className="title-lg text-primary">Pricing & Listing Type</h2>
          
          <div className={styles.listingTypeToggle}>
            <label className={`${styles.typeCard} ${listingType === "buy_now" ? styles.selectedType : ""}`}>
              <input 
                type="radio" 
                name="listingType" 
                value="buy_now" 
                checked={listingType === "buy_now"}
                onChange={() => setListingType("buy_now")}
                className="sr-only"
              />
              <span className="title-md fw-600">Buy Now</span>
              <span className="body-sm text-muted">Fixed price sale</span>
            </label>
            
            <label className={`${styles.typeCard} ${listingType === "auction" ? styles.selectedType : ""}`}>
              <input 
                type="radio" 
                name="listingType" 
                value="auction" 
                checked={listingType === "auction"}
                onChange={() => setListingType("auction")}
                className="sr-only"
              />
              <span className="title-md fw-600">Auction</span>
              <span className="body-sm text-muted">7-day timed bidding</span>
            </label>
          </div>

          <div className={styles.formGrid}>
            {listingType === "buy_now" && (
              <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                <label className="label-sm text-primary">Price (USD)</label>
                <div className={styles.priceInputWrapper}>
                  <span className={styles.currencySymbol}>$</span>
                  <input type="number" name="price" className={`input-field ${styles.priceInput}`} placeholder="0.00" required />
                </div>
                <p className="body-sm text-muted mt-2">Arts Vault takes a 5-10% commission on sales.</p>
              </div>
            )}

            {listingType === "auction" && (
              <>
                <div className={styles.formGroup}>
                  <label className="label-sm text-primary">Starting Bid (USD)</label>
                  <div className={styles.priceInputWrapper}>
                    <span className={styles.currencySymbol}>$</span>
                    <input type="number" name="startingBid" className={`input-field ${styles.priceInput}`} placeholder="0.00" required />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label className="label-sm text-primary">Reserve Price (USD) - Optional</label>
                  <div className={styles.priceInputWrapper}>
                    <span className={styles.currencySymbol}>$</span>
                    <input type="number" name="reservePrice" className={`input-field ${styles.priceInput}`} placeholder="0.00" />
                  </div>
                  <p className="body-xs text-muted mt-1">Hidden from buyers.</p>
                </div>
                
                <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                  <label className="label-sm text-primary">Buy Now Price (USD) - Optional</label>
                  <div className={styles.priceInputWrapper}>
                    <span className={styles.currencySymbol}>$</span>
                    <input type="number" name="buyNowPrice" className={`input-field ${styles.priceInput}`} placeholder="0.00" />
                  </div>
                  <p className="body-xs text-muted mt-1">Allow buyers to purchase instantly during auction.</p>
                </div>
              </>
            )}
          </div>
        </div>

        <div className={styles.formActions}>
          <button type="button" className="btn btn-tertiary">Save as Draft</button>
          <button type="submit" className="btn btn-primary">Publish Artwork</button>
        </div>
      </form>
    </div>
  );
}
