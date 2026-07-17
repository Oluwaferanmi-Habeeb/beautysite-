'use client';
import { useEffect, useRef, useState } from 'react';
import styles from './Contact.module.css';

const LocationIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    <path d="M12 22c1.5-2 4-5 4-8a4 4 0 00-8 0c0 3 2.5 6 4 8z" />
    <circle cx="12" cy="10" r="2" />
  </svg>
);

const PhoneIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
  </svg>
);

const ClockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

export default function Contact() {
  const ref = useRef(null);
  const [form, setForm] = useState({ name: '', phone: '', service: '', message: '' });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll('.fade-up, .slide-left, .slide-right').forEach((el) => el.classList.add('visible'));
          }
        });
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = `Hello Patience Hair & Beauty Studio! I'd like to book.%0A%0AName: ${form.name}%0APhone: ${form.phone}%0AService: ${form.service}%0AMessage: ${form.message}`;
    window.open(`https://wa.me/233548675642?text=${msg}`, '_blank');
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section className={styles.contact} id="contact" ref={ref}>
      <div className={styles.container}>
        {/* Info side */}
        <div className={`${styles.info} slide-left`}>
          <span className="section-eyebrow">Get In Touch</span>
          <h2 className={styles.title}>
            Book Your<br />
            <em>Appointment</em>
          </h2>
          <div className="gold-line" />
          <p className={styles.body}>
            Ready to transform your look? Reach out to us and let's create something beautiful together. We'd love to hear from you.
          </p>

          <div className={styles.details}>
            {[
              {
                icon: <LocationIcon />,
                label: 'Location',
                value: '123 Beauty Avenue,\nLagos, Nigeria',
                id: 'contact-location',
              },
              {
                icon: <PhoneIcon />,
                label: 'Phone / WhatsApp',
                value: '+233 548 675 642',
                id: 'contact-phone',
                href: 'tel:+233548675642',
              },
              {
                icon: <ClockIcon />,
                label: 'Opening Hours',
                value: 'Mon – Sat: 8am – 7pm\nSunday: 10am – 4pm',
                id: 'contact-hours',
              },
            ].map((d) => (
              <div key={d.id} className={styles.detailItem} id={d.id}>
                <span className={styles.detailIcon}>{d.icon}</span>
                <div>
                  <span className={styles.detailLabel}>{d.label}</span>
                  {d.href ? (
                    <a href={d.href} className={styles.detailValue}>{d.value}</a>
                  ) : (
                    <span className={styles.detailValue} style={{ whiteSpace: 'pre-line' }}>{d.value}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* WhatsApp direct */}
          <a
            href="https://wa.me/233548675642?text=Hello%20Patience%20Hair%20%26%20Beauty%20Studio%2C%20I%20would%20like%20to%20book%20an%20appointment."
            target="_blank"
            rel="noopener noreferrer"
            className={styles.waBtn}
            id="contact-whatsapp-btn"
          >
            <WhatsAppIcon />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

        {/* Form side */}
        <div className={`${styles.formWrap} slide-right`}>
          <form className={styles.form} onSubmit={handleSubmit} id="contact-form">
            <h3 className={styles.formTitle}>Send a Booking Request</h3>

            <div className={styles.fieldGroup}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="name">Your Name</label>
                <input
                  id="name"
                  name="name"
                  className={styles.input}
                  type="text"
                  placeholder="e.g. Adaeze Johnson"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="phone">Phone / WhatsApp</label>
                <input
                  id="phone"
                  name="phone"
                  className={styles.input}
                  type="tel"
                  placeholder="e.g. +234 800 000 0000"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="service">Service Interested In</label>
              <select
                id="service"
                name="service"
                className={styles.input}
                value={form.service}
                onChange={handleChange}
                required
              >
                <option value="">Select a service…</option>
                <option value="Hair Styling & Cuts">Hair Styling & Cuts</option>
                <option value="Colour & Highlights">Colour & Highlights</option>
                <option value="Braiding & Natural Hair">Braiding & Natural Hair</option>
                <option value="Facials & Skincare">Facials & Skincare</option>
                <option value="Nail Art & Manicure">Nail Art & Manicure</option>
                <option value="Makeup & Glam">Makeup & Glam</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="message">Message (Optional)</label>
              <textarea
                id="message"
                name="message"
                className={`${styles.input} ${styles.textarea}`}
                placeholder="Tell us more about what you'd like…"
                value={form.message}
                onChange={handleChange}
                rows={4}
              />
            </div>

            <button type="submit" className={styles.submit} id="contact-submit-btn">
              {sent ? '✓ Request Sent via WhatsApp' : 'Send Booking Request'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
