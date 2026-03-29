"use client";
import { useEffect, useState } from "react";
import styles from "./banner.module.css";

const STATS = [
  { winners: 2847, payout: "₹14,23,500", downloads: 98342 },
  { winners: 3012, payout: "₹18,75,000", downloads: 98419 },
  { winners: 2654, payout: "₹11,90,200", downloads: 98503 },
  { winners: 3241, payout: "₹21,34,800", downloads: 98588 },
  { winners: 2987, payout: "₹16,52,300", downloads: 98671 },
];

const TICKERS = [
  "🏆 Rahul W. won ₹45,000",
  "🎰 Priya S. won ₹12,500",
  "🎲 Amit K. won ₹8,200",
  "💰 Sneha R. won ₹31,000",
  "🍀 Vikram P. won ₹19,750",
  "🎯 Deepak M. won ₹27,000",
  "🃏 Anjali T. won ₹9,800",
];

export default function Banner() {
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIdx((prev) => (prev + 1) % STATS.length);
        setVisible(true);
      }, 400);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const stat = STATS[idx];

  return (
    <div className={styles.bannerWrap}>
      <img
        className={styles.bannerImg}
        src="banner.png"
        alt="Golden Casino Banner"
      />

      <div className={styles.overlay} />

      <div className={styles.stats}>
        <div className={styles.statItem}>
          <div
            className={styles.statVal}
            style={{ opacity: visible ? 1 : 0 }}
          >
            {stat.winners.toLocaleString()}
          </div>
          <div className={styles.statLabel}>
            <span className={styles.dot} />
            Winners Today
          </div>
        </div>

        <div className={styles.statItem}>
          <div
            className={styles.statVal}
            style={{ opacity: visible ? 1 : 0 }}
          >
            {stat.payout}
          </div>
          <div className={styles.statLabel}>
            <span className={styles.dot} />
            Paid This Hour
          </div>
        </div>

        <div className={styles.statItem}>
          <div
            className={styles.statVal}
            style={{ opacity: visible ? 1 : 0 }}
          >
            {stat.downloads.toLocaleString()}
          </div>
          <div className={styles.statLabel}>
            <span className={styles.dot} />
            Total Downloads
          </div>
        </div>
      </div>

      <div className={styles.ticker}>
        <div className={styles.tickerInner}>
          {[...TICKERS, ...TICKERS].map((t, i) => (
            <span key={i} className={styles.tickerItem}>
              {t} &nbsp;&nbsp;•&nbsp;&nbsp;
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}