'use client';
import styles from './Footer.module.css';

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
  </svg>
);

const TikTokIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M9 12a4 4 0 100 8 4 4 0 000-8z" />
    <path d="M15 8a5 5 0 004 2 5 5 0 01-4-2z" />
    <path d="M9 12V4h6v4" />
  </svg>
);

const FacebookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const socials = [
  { label: 'Instagram', href: '#', id: 'footer-instagram', icon: <InstagramIcon /> },
  { label: 'TikTok', href: '#', id: 'footer-tiktok', icon: <TikTokIcon /> },
  { label: 'Facebook', href: '#', id: 'footer-facebook', icon: <FacebookIcon /> },
  { label: 'WhatsApp', href: 'https://wa.me/233548675642', id: 'footer-whatsapp', icon: <WhatsAppIcon /> },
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
            +233 548 675 642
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
