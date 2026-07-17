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
    category: 'Hair',
    title: 'Hair Styling & Cuts',
    desc: 'Precision cuts and signature styles tailored to your face shape and personality.',
    price: 'From ₦5,000',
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
    category: 'Hair',
    title: 'Colour & Highlights',
    desc: 'Balayage, ombré, full colour and dimensional highlights by expert colourists.',
    price: 'From ₦15,000',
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
    category: 'Hair',
    title: 'Braiding & Natural Hair',
    desc: 'Box braids, cornrows, twists, locs and protective styling for all hair textures.',
    price: 'From ₦8,000',
    id: 'svc-braiding',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M12 22c1.5-2 4-5 4-8a4 4 0 00-8 0c0 3 2.5 6 4 8z" />
        <circle cx="12" cy="10" r="2" />
      </svg>
    ),
    category: 'Skin',
    title: 'Facials & Skincare',
    desc: 'Rejuvenating facials, deep cleansing and glow treatments for radiant skin.',
    price: 'From ₦10,000',
    id: 'svc-facials',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M8 2v4" />
        <path d="M16 2v4" />
        <rect x="3" y="6" width="18" height="16" rx="2" />
        <path d="M7 12h10" />
        <path d="M7 16h7" />
      </svg>
    ),
    category: 'Nails',
    title: 'Nail Art & Manicure',
    desc: 'Gel, acrylic, nail art designs and luxury manicure & pedicure treatments.',
    price: 'From ₦4,000',
    id: 'svc-nails',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="12" cy="8" r="4" />
        <path d="M20 21a8 8 0 00-16 0" />
        <path d="M16 6s2-1 2-3-2-3-2-3" />
        <path d="M8 6s-2-1-2-3 2-3 2-3" />
      </svg>
    ),
    category: 'Makeup',
    title: 'Makeup & Glam',
    desc: 'Flawless makeup application for weddings, events, photoshoots and everyday glam.',
    price: 'From ₦12,000',
    id: 'svc-makeup',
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
          <span className="section-eyebrow fade-up">What We Offer</span>
          <h2 className={`section-title fade-up delay-1`}>
            Our Signature<br /><em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Services</em>
          </h2>
          <div className="gold-line center fade-up delay-2" />
          <p className={`section-subtitle fade-up delay-2`} style={{ margin: '0 auto', textAlign: 'center' }}>
            Every service is a ritual. We combine skill, intention and the finest products to deliver results that go beyond expectations.
          </p>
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
                  <span className={styles.category}>{svc.category}</span>
                </div>
                <p className={styles.rowDesc}>{svc.desc}</p>
              </div>
              
              <div className={styles.rowRight}>
                <span className={styles.price}>{svc.price}</span>
                <a
                  href="https://wa.me/233548675642?text=Hello%2C%20I%20would%20like%20to%20book%20a%20session."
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
