'use client';
import { useEffect, useRef } from 'react';
import styles from './Hero.module.css';

export default function Hero() {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, []);

  return (
    <section className={styles.hero} id="hero">
      {/* Video Background */}
      <div className={styles.videoWrap}>
        <video
          ref={videoRef}
          className={styles.video}
          src="/media/video1.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
        <div className={styles.overlay} />
      </div>

      {/* Floating grain texture */}
      <div className={styles.grain} />

      <div className={styles.container}>
        {/* Content */}
        <div className={styles.content}>
          <span className={styles.eyebrow}>Est. 2020 · Premium Beauty Studio</span>

          <h1 className={styles.title}>
            <span className={styles.titleLine1}>Patience</span>
            <span className={styles.titleLine2}>Hair & Beauty</span>
            <em className={styles.titleLine3}>Studio</em>
          </h1>

          <div className={styles.goldBar} />

          <p className={styles.tagline}>
            Where every strand tells your story. Crafting beauty with intention, precision, and grace.
          </p>

          <div className={styles.ctaGroup}>
            <a
              href="https://wa.me/234000000000?text=Hello%20Patience%20Hair%20%26%20Beauty%20Studio%2C%20I%20would%20like%20to%20book%20an%20appointment."
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryCta}
              id="hero-book-btn"
            >
              <span>Book Your Transformation</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
            <a className={styles.secondaryCta} onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>
              <span>Discover More</span>
            </a>
          </div>
        </div>

        {/* Sidebar Coordinates (Editorial Look) */}
        <div className={styles.sideInfo}>
          <span className={styles.coords}>6.5244° N, 3.3792° E</span>
          <span className={styles.sideLine} />
          <span className={styles.studioLabel}>Lagos, NG</span>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className={styles.scrollIndicator}>
        <div className={styles.scrollLine} />
        <span>Scroll</span>
      </div>
    </section>
  );
}
