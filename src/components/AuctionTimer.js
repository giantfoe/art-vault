"use client";

import { useState, useEffect } from "react";
import styles from "./AuctionTimer.module.css";

export default function AuctionTimer({ endTime, compact = false }) {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, total: 1 });

  useEffect(() => {
    function calc() {
      const total = new Date(endTime) - new Date();
      if (total <= 0) {
        setTime({ days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 });
        return;
      }
      setTime({
        days: Math.floor(total / (1000 * 60 * 60 * 24)),
        hours: Math.floor((total / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((total / (1000 * 60)) % 60),
        seconds: Math.floor((total / 1000) % 60),
        total,
      });
    }
    calc();
    const interval = setInterval(calc, 1000);
    return () => clearInterval(interval);
  }, [endTime]);

  if (time.total <= 0) {
    return <span className={styles.ended}>Auction Ended</span>;
  }

  if (compact) {
    return (
      <span className={styles.compact}>
        {time.days > 0 && `${time.days}d `}
        {String(time.hours).padStart(2, "0")}:{String(time.minutes).padStart(2, "0")}:
        {String(time.seconds).padStart(2, "0")}
      </span>
    );
  }

  return (
    <div className={styles.timer}>
      <div className={styles.unit}>
        <span className={styles.value}>{String(time.days).padStart(2, "0")}</span>
        <span className={styles.label}>Days</span>
      </div>
      <span className={styles.sep}>:</span>
      <div className={styles.unit}>
        <span className={styles.value}>{String(time.hours).padStart(2, "0")}</span>
        <span className={styles.label}>Hours</span>
      </div>
      <span className={styles.sep}>:</span>
      <div className={styles.unit}>
        <span className={styles.value}>{String(time.minutes).padStart(2, "0")}</span>
        <span className={styles.label}>Min</span>
      </div>
      <span className={styles.sep}>:</span>
      <div className={styles.unit}>
        <span className={styles.value}>{String(time.seconds).padStart(2, "0")}</span>
        <span className={styles.label}>Sec</span>
      </div>
    </div>
  );
}
