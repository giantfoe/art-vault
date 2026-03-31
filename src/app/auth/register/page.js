"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "../login/page.module.css";
import Image from "next/image";

export default function RegisterPage() {
  const [role, setRole] = useState("collector");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate network request
    await new Promise((r) => setTimeout(r, 1200));
    console.log("Account created:", { role, ...formData });
    window.location.href = "/dashboard";
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.authIllustration}>
        <div className={styles.imageOverlay}>
          <h2 className="display-sm text-gold">Join the Movement</h2>
          <p className="body-lg text-gold-light">Discover and collect authentic Sierra Leonean art.</p>
        </div>
        <Image 
          src="https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?auto=format&fit=crop&q=80"
          alt="Artist painting"
          fill
          style={{ objectFit: 'cover' }}
          className={styles.bgImage}
        />
      </div>

      <div className={styles.authContent}>
        <div className={styles.authFormWrapper}>
          <Link href="/" className={styles.backLink}>
            ← Back to Gallery
          </Link>
          <h1 className="display-sm text-primary">Create Account</h1>
          <p className="body-md text-muted">Join Arts Vault as a collector or artist.</p>

          <form onSubmit={handleRegister} className={styles.form}>
            <div className={styles.roleToggle}>
              <button 
                type="button" 
                className={`btn ${role === "collector" ? "btn-primary" : "btn-tertiary"} ${styles.roleBtn}`}
                onClick={() => setRole("collector")}
              >
                Collector
              </button>
              <button 
                type="button" 
                className={`btn ${role === "artist" ? "btn-primary" : "btn-tertiary"} ${styles.roleBtn}`}
                onClick={() => setRole("artist")}
              >
                Artist
              </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)" }}>
              <div className={styles.formGroup}>
                <label htmlFor="firstName" className="label-sm text-primary">First Name</label>
                <input 
                  id="firstName"
                  type="text" 
                  className="input-field" 
                  value={formData.firstName}
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="lastName" className="label-sm text-primary">Last Name</label>
                <input 
                  id="lastName"
                  type="text" 
                  className="input-field" 
                  value={formData.lastName}
                  onChange={handleChange}
                  required 
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="email" className="label-sm text-primary">Email Address</label>
              <input 
                id="email"
                type="email" 
                className="input-field" 
                value={formData.email}
                onChange={handleChange}
                required 
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="password" className="label-sm text-primary">Password</label>
              <input 
                id="password"
                type="password" 
                className="input-field" 
                value={formData.password}
                onChange={handleChange}
                required 
              />
            </div>

            <button type="submit" className={`btn btn-primary ${styles.submitBtn}`} disabled={isSubmitting}>
              {isSubmitting ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <div className={styles.authFooter}>
            <p className="body-sm text-muted">
              Already have an account? <Link href="/auth/login" className="text-primary fw-600">Sign in here</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
