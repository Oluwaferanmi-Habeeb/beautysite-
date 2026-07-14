'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import styles from './About.module.css';

export default function About() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll('.fade-up, .slide-left, .slide-right, .fade-in')
              .forEach((el) => el.classList.add('visible'));
          }
        });
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.about} id="about" ref={ref}>
      <div className={styles.container}>
        {/* Image side */}
        <div className={`${styles.imageWrap} slide-left`}>
          <div className={styles.imageBorder} />
          <div className={styles.imageInner}>
            <Image
              src="/media/photo.jpg"
              alt="Patience Hair and Beauty Studio interior"
              fill
              className={styles.photo}
              sizes="(max-width: 900px) 100vw, 50vw"
              priority
            />
          </div>
          {/* Floating badge */}
          <div className={`${styles.badge} fade-in delay-3`}>
            <span className={styles.badgeNum}>5+</span>
            <span className={styles.badgeText}>Years of<br/>Excellence</span>
          </div>
        </div>

        {/* Text side */}
        <div className={styles.textSide}>
          <span className={`section-eyebrow fade-up`}>Our Story</span>
          <h2 className={`${styles.title} fade-up delay-1`}>
            Beauty Crafted<br />
            <em>with Patience</em>
          </h2>
          <div className={`gold-line fade-up delay-2`} />
          <p className={`${styles.body} fade-up delay-2`}>
            At Patience Hair & Beauty Studio, we believe that every client deserves to feel extraordinary. Founded on the principles of artistry, warmth, and meticulous attention to detail, we have become a sanctuary where beauty is not just a service — it's an experience.
          </p>
          <p className={`${styles.body} fade-up delay-3`}>
            Our team of passionate stylists blends modern techniques with timeless elegance, ensuring every visit leaves you feeling transformed and radiant. From intricate braids to flawless hair colour, from rejuvenating facials to stunning nail art — we do it all.
          </p>

          <div className={`${styles.stats} fade-up delay-4`}>
            {[
              { num: '500+', label: 'Happy Clients' },
              { num: '12+', label: 'Expert Services' },
              { num: '5★', label: 'Rated Studio' },
            ].map((s) => (
              <div key={s.label} className={styles.statItem}>
                <span className={styles.statNum}>{s.num}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
