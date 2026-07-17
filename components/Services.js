'use client';
import { useEffect, useRef } from 'react';
import styles from './Services.module.css';

const services = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    title: 'Hair Styling & Cuts',
    desc: 'Precision cutting, blow-dries, and styling for all hair types.',
    id: 'svc-hair-styling',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v4" />
        <path d="M12 19v4" />
        <path d="M1 12h4" />
        <path d="M19 12h4" />
        <path d="M4.22 4.22l2.83 2.83" />
        <path d="M16.95 16.95l2.83 2.83" />
        <path d="M4.22 19.78l2.83-2.83" />
        <path d="M16.95 7.05l2.83-2.83" />
      </svg>
    ),
    title: 'Colour & Highlights',
    desc: 'Balayage, ombré, full colour, and highlights.',
    id: 'svc-hair-colour',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M4 7V4h16v3" />
        <path d="M4 17v3h16v-3" />
        <path d="M8 12h8" />
        <path d="M6 10v4" />
        <path d="M18 10v4" />
        <path d="M10 9l2 3 2-3" />
      </svg>
    ),
    title: 'Braiding & Natural Hair',
    desc: 'Box braids, cornrows, twists, locs, and protective styling.',
    id: 'svc-braiding',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
      </svg>
    ),
    title: 'Natural Hair Care',
    desc: 'Deep conditioning, treatments, and maintenance for natural hair.',
    id: 'svc-natural-hair',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
    title: 'Extensions & Weaves',
    desc: 'Sew-ins, wigs, and custom extensions.',
    id: 'svc-extensions',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
    title: 'Consultation',
    desc: 'Personalised advice on styles, treatments, and hair care.',
    id: 'svc-consultation',
  },
];

export default function Services() {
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
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.services} id="services" ref={ref}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className="section-eyebrow fade-up">Services</span>
          <h2 className={`section-title fade-up delay-1`}>
            What We<br /><em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Do</em>
          </h2>
          <div className="gold-line center fade-up delay-2" />
        </div>

        <div className={`${styles.menuList} fade-up delay-2`}>
          {services.map((svc, i) => (
            <div
              key={svc.id}
              id={svc.id}
              className={styles.row}
            >
              <div className={styles.rowLeft}>
                <span className={styles.iconWrap}>
                  {svc.icon}
                </span>
              </div>
              <div className={styles.rowInfo}>
                <div className={styles.rowHeader}>
                  <h3 className={styles.rowTitle}>{svc.title}</h3>
                </div>
                <p className={styles.rowDesc}>{svc.desc}</p>
              </div>
              
              <div className={styles.rowRight}>
                <a
                  href={`https://wa.me/233548675642?text=${encodeURIComponent(`Hello, I would like to book a session for ${svc.title}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.bookLink}
                >
                  <span>Book Now</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
