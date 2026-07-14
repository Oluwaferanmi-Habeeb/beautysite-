'use client';
import { useEffect, useRef } from 'react';
import styles from './Gallery.module.css';

export default function Gallery() {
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
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.gallery} id="gallery" ref={ref}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className="section-eyebrow fade-up">Our Work</span>
          <h2 className={`section-title fade-up delay-1`}>
            Transformations<br />
            <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>in Motion</em>
          </h2>
          <div className="gold-line center fade-up delay-2" />
          <p className="section-subtitle fade-up delay-2" style={{ margin: '0 auto', textAlign: 'center' }}>
            Watch our stylists at work. Every session is an act of artistry.
          </p>
        </div>

        <div className={styles.contentWrap}>
          <div className={`${styles.videoContainer} fade-in delay-3`}>
            <video
              ref={videoRef}
              className={styles.video}
              src="/media/video2.mp4"
              muted
              loop
              playsInline
              preload="metadata"
              controls
            />
            <div className={styles.videoOverlay} />
            <div className={styles.videoLabel}>
              <span>Studio Sessions</span>
            </div>
          </div>

          {/* Decorative quote */}
          <blockquote className={`${styles.quote} fade-up delay-4`}>
            <span className={styles.quoteIcon}>"</span>
            <p>Every style we create is a reflection of your inner beauty, brought to life with our hands.</p>
            <cite>— Patience, Founder</cite>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
