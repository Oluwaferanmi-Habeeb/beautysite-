'use client';
import { useEffect, useRef, useState } from 'react';
import styles from './Testimonials.module.css';

const testimonials = [
  {
    id: 'testi-1',
    name: 'Adaeze O.',
    service: 'Braiding & Natural Hair',
    rating: 5,
    text: "Patience Studio transformed my look completely! The attention to detail and the warmth of the team made the entire experience unforgettable. I've never felt more beautiful.",
    initials: 'AO',
  },
  {
    id: 'testi-2',
    name: 'Chioma N.',
    service: 'Hair Colour & Highlights',
    rating: 5,
    text: "The best salon I've ever visited. They understood exactly what I wanted and delivered beyond my expectations. The balayage is absolutely stunning — I get compliments every day!",
    initials: 'CN',
  },
  {
    id: 'testi-3',
    name: 'Funmi B.',
    service: 'Facials & Skincare',
    rating: 5,
    text: "My skin has never looked this radiant. The facial was incredibly relaxing and the results were immediate. Patience Studio is my go-to beauty destination now and forever.",
    initials: 'FB',
  },
  {
    id: 'testi-4',
    name: 'Kemi A.',
    service: 'Nail Art & Manicure',
    rating: 5,
    text: "Absolutely obsessed with my nails! The artistry is next level. Clean, precise, and so creative. The studio ambience is gorgeous too — felt like a luxury spa.",
    initials: 'KA',
  },
  {
    id: 'testi-5',
    name: 'Blessing I.',
    service: 'Makeup & Glam',
    rating: 5,
    text: "Had my wedding makeup done here and I looked like a queen! The makeup lasted all day, through tears of joy and all. Cannot recommend Patience Studio enough.",
    initials: 'BI',
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const intervalRef = useRef(null);

  const startAuto = () => {
    intervalRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
  };

  const stopAuto = () => clearInterval(intervalRef.current);

  useEffect(() => {
    startAuto();
    return () => stopAuto();
  }, []);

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

  const goTo = (i) => {
    setActive(i);
    stopAuto();
    startAuto();
  };

  const t = testimonials[active];

  return (
    <section className={styles.testimonials} id="testimonials" ref={ref}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className="section-eyebrow fade-up">Client Love</span>
          <h2 className={`section-title fade-up delay-1`}>
            What Our Clients<br />
            <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Say About Us</em>
          </h2>
          <div className="gold-line center fade-up delay-2" />
        </div>

        <div className={`${styles.carousel} fade-up delay-2`}>
          {/* Main card */}
          <div className={styles.card} key={t.id} id={t.id}>
            <div className={styles.stars}>
              {'★'.repeat(t.rating)}
            </div>
            <p className={styles.text}>"{t.text}"</p>
            <div className={styles.author}>
              <div className={styles.avatar}>{t.initials}</div>
              <div>
                <span className={styles.name}>{t.name}</span>
                <span className={styles.service}>{t.service}</span>
              </div>
            </div>
          </div>

          {/* Dots */}
          <div className={styles.dots}>
            {testimonials.map((_, i) => (
              <button
                key={i}
                id={`testi-dot-${i}`}
                className={`${styles.dot} ${i === active ? styles.dotActive : ''}`}
                onClick={() => goTo(i)}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

          {/* Progress bar */}
          <div className={styles.progressBar}>
            <div className={styles.progressFill} key={active} />
          </div>
        </div>

        {/* Side testimonials */}
        <div className={`${styles.sideGrid} fade-up delay-3`}>
          {testimonials.filter((_, i) => i !== active).slice(0, 2).map((t2) => (
            <div key={t2.id} className={styles.sideCard} onClick={() => goTo(testimonials.indexOf(t2))}>
              <div className={styles.sideStars}>{'★'.repeat(t2.rating)}</div>
              <p className={styles.sideText}>"{t2.text.slice(0, 80)}…"</p>
              <span className={styles.sideName}>{t2.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
