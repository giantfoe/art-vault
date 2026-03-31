"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";
import Image from "next/image";
import { artworks, getArtistById } from "@/data/artworks";

export default function CartPage() {
  // Using mock data for MVP
  const [cartItems, setCartItems] = useState([
    artworks.find(a => a.id === "art-1"),
    artworks.find(a => a.id === "art-4")
  ].filter(Boolean));

  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((acc, item) => acc + item.price, 0);

  if (cartItems.length === 0) {
    return (
      <div className={styles.emptyCart}>
        <h1 className="display-sm text-primary">Your Vault is Empty</h1>
        <p className="body-lg text-muted">Discover authentic African art to add to your collection.</p>
        <Link href="/marketplace" className="btn btn-primary">
          Explore Marketplace
        </Link>
      </div>
    );
  }

  return (
    <div className={`container ${styles.cartContainer}`}>
      <div className={styles.cartHeader}>
        <h1 className="display-md text-primary">Your Cart</h1>
      </div>

      <div className={styles.cartLayout}>
        <div className={styles.cartItems}>
          {cartItems.map((item) => (
            <div key={item.id} className={styles.cartItem}>
              <div className={styles.itemImageWrapper}>
                <Image
                  src={item.images[0]}
                  alt={item.title}
                  fill
                  className={styles.itemImage}
                  sizes="120px"
                />
              </div>
              <div className={styles.itemDetails}>
                <div className={styles.itemHeader}>
                  <h3 className="title-md text-primary">{item.title}</h3>
                  <p className="title-md fw-600">${item.price}</p>
                </div>
                <p className="body-md text-muted">{getArtistById(item.artistId)?.name}</p>
                <p className="body-sm text-muted">{item.medium} • {item.dimensions?.width}x{item.dimensions?.height} {item.dimensions?.unit}</p>
                
                <div className={styles.itemActions}>
                  <button 
                    onClick={() => removeItem(item.id)}
                    className={styles.removeBtn}
                    aria-label="Remove item"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.orderSummary}>
          <h2 className="title-lg text-primary">Order Summary</h2>
          <div className={styles.summaryRow}>
            <span className="body-md">Subtotal ({cartItems.length} items)</span>
            <span className="body-md">${subtotal}</span>
          </div>
          <div className={styles.summaryRow}>
            <span className="body-md">Shipping</span>
            <span className="body-md text-muted">Calculated at checkout</span>
          </div>
          <div className={styles.summaryDivider}></div>
          <div className={styles.summaryRow}>
            <span className="title-md text-primary">Total</span>
            <span className="title-md text-primary">${subtotal}</span>
          </div>
          
          <Link href="/checkout" className={`btn btn-primary ${styles.checkoutBtn}`}>
            Proceed to Checkout
          </Link>

          <div className={styles.trustSignals}>
            <div className={styles.trustItem}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0110 0v4" />
              </svg>
              <span className="body-sm">Secure Checkout</span>
            </div>
            <div className={styles.trustItem}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
              </svg>
              <span className="body-sm">Authenticity Guaranteed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
