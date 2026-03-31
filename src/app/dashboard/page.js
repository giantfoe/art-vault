"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";
import Image from "next/image";
import { artworks } from "@/data/artworks";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview");
  
  // Mock data tailored for MVP dashboard
  const myArtworks = artworks.slice(0, 4);

  return (
    <div className={`container ${styles.dashboardContainer}`}>
      <div className={styles.dashboardHeader}>
        <div>
          <h1 className="display-sm text-primary">Dashboard</h1>
          <p className="body-lg text-muted">Welcome back, Aminata.</p>
        </div>
        <Link href="/dashboard/add-artwork" className="btn btn-primary">
          + Add New Artwork
        </Link>
      </div>

      <div className={styles.dashboardTabs}>
        <button 
          className={`${styles.tabBtn} ${activeTab === "overview" ? styles.activeTab : ""}`}
          onClick={() => setActiveTab("overview")}
        >
          Overview
        </button>
        <button 
          className={`${styles.tabBtn} ${activeTab === "artworks" ? styles.activeTab : ""}`}
          onClick={() => setActiveTab("artworks")}
        >
          My Artworks
        </button>
        <button 
          className={`${styles.tabBtn} ${activeTab === "sales" ? styles.activeTab : ""}`}
          onClick={() => setActiveTab("sales")}
        >
          Sales & Orders
        </button>
        <button 
          className={`${styles.tabBtn} ${activeTab === "settings" ? styles.activeTab : ""}`}
          onClick={() => setActiveTab("settings")}
        >
          Settings
        </button>
      </div>

      <div className={styles.dashboardContent}>
        {activeTab === "overview" && (
          <div className={styles.overviewTab}>
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <span className="body-sm text-muted text-uppercase">Total Sales</span>
                <span className="display-sm text-primary">$1,240.00</span>
                <span className="body-xs text-gold fw-600">+15% this month</span>
              </div>
              <div className={styles.statCard}>
                <span className="body-sm text-muted text-uppercase">Active Listings</span>
                <span className="display-sm text-primary">4</span>
                <span className="body-xs text-muted">2 Auctions, 2 Buy Now</span>
              </div>
              <div className={styles.statCard}>
                <span className="body-sm text-muted text-uppercase">Total Views</span>
                <span className="display-sm text-primary">856</span>
                <span className="body-xs text-gold fw-600">+42% this month</span>
              </div>
            </div>

            <div className={styles.recentOrders}>
              <h2 className="title-lg text-primary">Recent Orders</h2>
              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Artwork</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>#ORD-8921</td>
                      <td>Freetown Sunset</td>
                      <td>March 28, 2026</td>
                      <td><span className={styles.statusBadgeWarning}>Pending Shipment</span></td>
                      <td>$450.00</td>
                    </tr>
                    <tr>
                      <td>#ORD-8804</td>
                      <td>The Market Rhythm</td>
                      <td>March 15, 2026</td>
                      <td><span className={styles.statusBadgeSuccess}>Delivered</span></td>
                      <td>$320.00</td>
                    </tr>
                    <tr>
                      <td>#ORD-8712</td>
                      <td>Cotton Tree Memories</td>
                      <td>March 02, 2026</td>
                      <td><span className={styles.statusBadgeSuccess}>Delivered</span></td>
                      <td>$470.00</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === "artworks" && (
          <div className={styles.artworksTab}>
            <div className={styles.artworksList}>
              {myArtworks.map((artwork) => (
                <div key={artwork.id} className={styles.artworkItem}>
                  <div className={styles.artImageWrapper}>
                    <Image
                      src={artwork.images[0]}
                      alt={artwork.title}
                      fill
                      className={styles.artImage}
                      sizes="100px"
                    />
                  </div>
                  <div className={styles.artDetails}>
                    <h3 className="title-md text-primary">{artwork.title}</h3>
                    <p className="body-sm text-muted">{artwork.medium} • {artwork.dimensions.cm}</p>
                    <div className={styles.listingDetails}>
                      <span className={`chip ${artwork.listing_type === 'Auction' ? 'chip-auction' : 'chip-primary'}`}>
                        {artwork.listing_type}
                      </span>
                      <span className="title-sm fw-600">${artwork.price}</span>
                    </div>
                  </div>
                  <div className={styles.artActions}>
                    <button className="btn btn-tertiary">Edit</button>
                    <button className="btn btn-tertiary text-error">Unlist</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "sales" && (
          <div className={styles.placeholderTab}>
            <h2 className="title-lg text-primary">Sales & Orders</h2>
            <p className="body-md text-muted">A detailed view of all your transactions will appear here.</p>
          </div>
        )}

        {activeTab === "settings" && (
          <div className={styles.placeholderTab}>
            <h2 className="title-lg text-primary">Account Settings</h2>
            <p className="body-md text-muted">Manage your profile, payout methods, and notifications here.</p>
          </div>
        )}
      </div>
    </div>
  );
}
