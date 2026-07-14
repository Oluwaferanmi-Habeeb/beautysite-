'use client';
import { useEffect, useRef } from 'react';
import styles from './Services.module.css';

const services = [
  {
    icon: '✦',
    category: 'Hair',
    title: 'Hair Styling & Cuts',
    desc: 'Precision cuts and signature styles tailored to your face shape and personality.',
    price: 'From ₦5,000',
    id: 'svc-hair-styling',
  },
  {
    icon: '✦',
    category: 'Hair',
    title: 'Colour & Highlights',
    desc: 'Balayage, ombré, full colour and dimensional highlights by expert colourists.',
    price: 'From ₦15,000',
    id: 'svc-hair-colour',
  },
  {
    icon: '✦',
    category: 'Hair',
    title: 'Braiding & Natural Hair',
    desc: 'Box braids, cornrows, twists, locs and protective styling for all hair textures.',
    price: 'From ₦8,000',
    id: 'svc-braiding',
  },
  {
    icon: '✦',
    category: 'Skin',
    title: 'Facials & Skincare',
    desc: 'Rejuvenating facials, deep cleansing and glow treatments for radiant skin.',
    price: 'From ₦10,000',
    id: 'svc-facials',
  },
  {
    icon: '✦',
    category: 'Nails',
    title: 'Nail Art & Manicure',
    desc: 'Gel, acrylic, nail art designs and luxury manicure & pedicure treatments.',
    price: 'From ₦4,000',
    id: 'svc-nails',
  },
  {
    icon: '✦',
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
                  href="https://wa.me/234000000000?text=Hello%2C%20I%20would%20like%20to%20book%20a%20session."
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
