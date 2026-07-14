'use client';
import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        {/* Logo / Brand */}
        <a className={styles.brand} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span className={styles.brandScript}>Patience</span>
          <span className={styles.brandSub}>Hair & Beauty Studio</span>
        </a>

        {/* Desktop Nav */}
        <nav className={styles.desktopNav}>
          {navLinks.map((l) => (
            <a key={l.label} className={styles.navLink} onClick={() => handleNav(l.href)}>
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="https://wa.me/234000000000?text=Hello%20Patience%20Hair%20%26%20Beauty%20Studio%2C%20I%20would%20like%20to%20book%20an%20appointment."
          target="_blank"
          rel="noopener noreferrer"
          className={styles.bookBtn}
          id="navbar-book-btn"
        >
          <span>Book Now</span>
        </a>

        {/* Hamburger */}
        <button
          className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          id="hamburger-btn"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileOpen : ''}`}>
        {navLinks.map((l) => (
          <a key={l.label} className={styles.mobileLink} onClick={() => handleNav(l.href)}>
            {l.label}
          </a>
        ))}
        <a
          href="https://wa.me/234000000000?text=Hello%20Patience%20Hair%20%26%20Beauty%20Studio%2C%20I%20would%20like%20to%20book%20an%20appointment."
          target="_blank"
          rel="noopener noreferrer"
          className={styles.mobileBook}
        >
          Book Now
        </a>
      </div>
    </header>
  );
}
