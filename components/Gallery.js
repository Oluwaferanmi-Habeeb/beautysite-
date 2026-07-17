'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import styles from './Gallery.module.css';

const galleryItems = [
  {
    id: 'gallery-1',
    src: '/media/photo.jpg',
    alt: 'Hair styling transformation at Patience Hair and Beauty Studio',
    label: 'Signature Styling',
    span: 'large',
  },
  {
    id: 'gallery-2',
    video: true,
    src: '/media/video3.mp4',
    alt: 'Braiding and natural hair artistry video',
    label: 'Braiding Art',
    span: 'small',
  },
  {
    id: 'gallery-3',
    video: true,
    src: '/media/video4.mp4',
    alt: 'Nail art and manicure video showcase',
    label: 'Nail Elegance',
    span: 'small',
  },
  {
    id: 'gallery-4',
    video: true,
    src: '/media/video2.mp4',
    alt: 'Studio session video showcasing hair and beauty transformations',
    label: 'Studio Session',
    span: 'wide',
  },
];

export default function Gallery() {
  const ref = useRef(null);
  const gridRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);
  const [videosPlaying, setVideosPlaying] = useState(false);

  // Scroll animations observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll('.fade-up, .fade-in, .slide-left, .slide-right')
              .forEach((el) => el.classList.add('visible'));
          }
        });
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // Multi-video playback: play/pause all videos when grid enters/exits view
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const videoObserver = new IntersectionObserver(
      ([entry]) => {
        const videos = grid.querySelectorAll('video');
        if (entry.isIntersecting) {
          videos.forEach((v) => v.play().catch(() => {}));
          setVideosPlaying(true);
        } else {
          videos.forEach((v) => v.pause());
          setVideosPlaying(false);
        }
      },
      { threshold: 0.3 }
    );

    videoObserver.observe(grid);
    return () => videoObserver.disconnect();
  }, []);

  return (
    <section className={styles.gallery} id="gallery" ref={ref}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <span className="section-eyebrow fade-up">Our Portfolio</span>
          <h2 className={`section-title fade-up delay-1`}>
            Transformations<br />
            <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>in Motion</em>
          </h2>
          <div className="gold-line center fade-up delay-2" />
          <p className="section-subtitle fade-up delay-2" style={{ margin: '0 auto', textAlign: 'center' }}>
            Every style we create is a reflection of your inner beauty, brought to life with our hands.
          </p>
        </div>

        {/* Masonry Gallery Grid */}
        <div className={`${styles.grid} fade-up delay-3`} ref={gridRef}>
          {galleryItems.map((item, i) => (
            <div
              key={item.id}
              id={item.id}
              className={`${styles.gridItem} ${styles[item.span]} ${item.video ? styles.videoItem : ''}`}
              onMouseEnter={() => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(null)}
              tabIndex={0}
              role="button"
              aria-label={item.alt}
            >
              {item.video ? (
                <div className={styles.videoWrap}>
                  <video
                    className={styles.gridVideo}
                    src={item.src}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                  />
                  <div className={`${styles.playIndicator} ${videosPlaying ? styles.playing : ''}`}>
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M10 8l6 4-6 4V8z" />
                    </svg>
                  </div>
                </div>
              ) : (
                <div className={styles.imageWrap}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className={styles.image}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              )}
              <div className={`${styles.itemOverlay} ${activeIndex === i ? styles.overlayActive : ''}`}>
                <span className={styles.itemLabel}>{item.label}</span>
                {item.video && (
                  <span className={styles.itemHint}>Video</span>
                )}
              </div>

              {/* Decorative corner accent */}
              <div className={styles.cornerAccent} />
            </div>
          ))}
        </div>

        {/* Behind the Scenes */}
        <div className={`${styles.storySection} fade-up`}>
          <div className={styles.storyInner}>
            <div className={styles.storyContent}>
              <span className={`section-eyebrow`}>Behind The Scenes</span>
              <h2 className={styles.storyTitle}>
                The Art of<br />
                <em>Transformation</em>
              </h2>
              <div className="gold-line" />
              <p className={styles.storyBody}>
                Step inside the studio and watch our artisans at work. Every session is a collaboration between skill, creativity, and your unique vision.
              </p>
              <a
                href="https://wa.me/233548675642?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment."
                target="_blank"
                rel="noopener noreferrer"
                className={styles.storyCta}
                id="gallery-book-btn"
              >
                <span>Reserve Your Session</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </div>

            <div className={styles.storyVisual}>
              <div className={styles.storyDecoLines}>
                {[1, 2, 3].map((n) => (
                  <span key={n} className={styles.storyDecoLine} />
                ))}
              </div>
              <div className={styles.storyBadge}>
                <span className={styles.storyBadgeNum}>5+</span>
                <span className={styles.storyBadgeText}>Years of<br/>Excellence</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
