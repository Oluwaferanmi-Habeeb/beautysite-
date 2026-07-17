'use client';
import { useEffect, useRef } from 'react';
import styles from './Testimonials.module.css';

export default function Testimonials() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll('.fade-up').forEach((el) => el.classList.add('visible'));
          }
        });
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.section} id="testimonials" ref={ref}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className="section-eyebrow fade-up">Follow Us</span>
          <h2 className={`section-title fade-up delay-1`}>
            On<br />
            <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Instagram</em>
          </h2>
          <div className="gold-line center fade-up delay-2" />
        </div>

        <div className={`${styles.content} fade-up delay-2`}>
          <p className={styles.text}>
            See our latest work — braids, colour, styling, and transformations.
          </p>

          <a
            href="#"
            className={styles.cta}
            id="instagram-link"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="5" />
              <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
            </svg>
            <span>Follow on Instagram</span>
          </a>

          <p className={styles.disclaimer}>
            Tag us in your photos for a chance to be featured.
          </p>
        </div>
      </div>
    </section>
  );
}
