'use client';
import styles from './Footer.module.css';

const socials = [
  { label: 'Instagram', href: '#', id: 'footer-instagram', icon: 'IG' },
  { label: 'TikTok', href: '#', id: 'footer-tiktok', icon: 'TK' },
  { label: 'Facebook', href: '#', id: 'footer-facebook', icon: 'FB' },
  { label: 'WhatsApp', href: 'https://wa.me/234000000000', id: 'footer-whatsapp', icon: 'WA' },
];

export default function Footer() {
  return (
    <footer className={styles.footer} id="footer">
      {/* Top divider */}
      <div className={styles.topBar} />

      <div className={styles.container}>
        {/* Brand */}
        <div className={styles.brand}>
          <span className={styles.brandScript}>Patience</span>
          <span className={styles.brandSub}>Hair & Beauty Studio</span>
          <p className={styles.tagline}>
            Where every strand tells your story.<br />
            Crafting beauty with intention & grace.
          </p>
        </div>

        {/* Quick Links */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Quick Links</h4>
          {['About', 'Services', 'Gallery', 'Testimonials', 'Contact'].map((l) => (
            <a
              key={l}
              className={styles.link}
              onClick={() => {
                const el = document.getElementById(l.toLowerCase());
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {l}
            </a>
          ))}
        </div>

        {/* Services */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Services</h4>
          {['Hair Styling', 'Colour & Highlights', 'Braiding', 'Facials', 'Nail Art', 'Makeup'].map((s) => (
            <span key={s} className={styles.link}>{s}</span>
          ))}
        </div>

        {/* Contact */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Connect</h4>
          <div className={styles.socials}>
            {socials.map((s) => (
              <a
                key={s.id}
                id={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label={s.label}
              >
                {s.icon}
              </a>
            ))}
          </div>
          <p className={styles.address}>
            123 Beauty Avenue,<br />
            Lagos, Nigeria<br />
            +234 000 000 0000
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className={styles.bottomBar}>
        <div className={styles.bottomInner}>
          <span>© {new Date().getFullYear()} Patience Hair & Beauty Studio. All rights reserved.</span>
          <span className={styles.credit}>Crafted with ♥</span>
        </div>
      </div>
    </footer>
  );
}
