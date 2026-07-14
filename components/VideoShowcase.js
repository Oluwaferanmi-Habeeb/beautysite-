'use client';
import { useEffect, useRef } from 'react';
import styles from './VideoShowcase.module.css';

export default function VideoShowcase() {
  const ref = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll('.fade-up, .fade-in').forEach((el) => el.classList.add('visible'));
            if (videoRef.current) videoRef.current.play().catch(() => {});
          } else {
            if (videoRef.current) videoRef.current.pause();
          }
        });
      },
      { threshold: 0.25 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.showcase} id="showcase" ref={ref}>
      {/* Fullscreen video */}
      <div className={`${styles.videoWrap} fade-in`}>
        <video
          ref={videoRef}
          className={styles.video}
          src="/media/video3.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
        <div className={styles.overlay} />
      </div>

      {/* Content overlay */}
      <div className={styles.content}>
        <span className={`${styles.eyebrow} fade-up`}>Behind The Scenes</span>
        <h2 className={`${styles.title} fade-up delay-1`}>
          The Art of<br />
          <em>Transformation</em>
        </h2>
        <div className={`${styles.goldLine} fade-up delay-2`} />
        <p className={`${styles.body} fade-up delay-2`}>
          Step inside the studio and watch our artisans at work. Every session is a collaboration between skill, creativity, and your unique vision.
        </p>
        <a
          href="https://wa.me/234000000000?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment."
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.cta} fade-up delay-3`}
          id="showcase-book-btn"
        >
          <span>Reserve Your Session</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
      </div>

      {/* Floating decorative number */}
      <div className={styles.decoNum} aria-hidden="true">03</div>
    </section>
  );
}
