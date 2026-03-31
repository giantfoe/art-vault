"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";
import Image from "next/image";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    // MVP mock login
    console.log("Login credentials:", { email, password });
    window.location.href = "/dashboard";
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.authIllustration}>
        <div className={styles.imageOverlay}>
          <h2 className="display-sm text-gold">Welcome Back</h2>
          <p className="body-lg text-gold-light">Access your gallery and continue curating.</p>
        </div>
        <Image 
          src="https://images.unsplash.com/photo-1544465544-1b71aee9dfa3?auto=format&fit=crop&q=80"
          alt="Art gallery"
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
          <h1 className="display-sm text-primary">Sign In</h1>
          <p className="body-md text-muted">Enter your details to access your vault.</p>

          <form onSubmit={handleLogin} className={styles.form}>
            <div className={styles.formGroup}>
              <label htmlFor="email" className="label-sm text-primary">Email Address</label>
              <input 
                id="email"
                type="email" 
                className="input-field" 
                placeholder="collector@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="password" className="label-sm text-primary">Password</label>
              <input 
                id="password"
                type="password" 
                className="input-field" 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
              <div className={styles.forgotPassword}>
                <Link href="/auth/forgot" className="label-sm text-muted">Forgot Password?</Link>
              </div>
            </div>

            <button type="submit" className={`btn btn-primary ${styles.submitBtn}`}>
              Enter the Vault
            </button>
          </form>

          <div className={styles.authFooter}>
            <p className="body-sm text-muted">
              Don't have an account? <Link href="/auth/register" className="text-primary fw-600">Register here</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
