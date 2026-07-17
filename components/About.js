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
              alt="Patience Hair Studio"
              fill
              className={styles.photo}
              sizes="(max-width: 900px) 100vw, 50vw"
              priority
            />
          </div>
        </div>

        {/* Text side */}
        <div className={styles.textSide}>
          <span className={`section-eyebrow fade-up`}>About</span>
          <h2 className={`${styles.title} fade-up delay-1`}>
            Hair by<br />
            <em>Patience</em>
          </h2>
          <div className={`gold-line fade-up delay-2`} />
          <p className={`${styles.body} fade-up delay-2`}>
            Patience Hair Studio is a hair salon based in Accra, Ghana. We specialise in braiding, hair styling, colour, and natural hair care.
          </p>
          <p className={`${styles.body} fade-up delay-3`}>
            Every client gets personalised attention — from consultation to the final look. We work with all hair textures and styles.
          </p>

          <div className={`${styles.ctaWrap} fade-up delay-4`}>
            <a
              href="https://wa.me/233548675642?text=Hello%20Patience%20Hair%20Studio%2C%20I%20would%20like%20to%20book%20an%20appointment."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <span>Book an Appointment</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
