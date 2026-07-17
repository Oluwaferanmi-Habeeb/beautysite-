# Patience Hair Studio — Handoff Document

## Overview
A premium single-page website for Patience Hair Studio, a hair salon based in Accra, Ghana. Built with Next.js and deployed on Vercel.

**Live URL:** https://beauty-salon-ecru-gamma.vercel.app  
**GitHub:** https://github.com/Oluwaferanmi-Habeeb/beautysite-  
**WhatsApp:** +233 548 675 642

---

## Tech Stack
- **Framework:** Next.js 16.2.10 (Turbopack)
- **Language:** JavaScript (React 19.2)
- **Styling:** CSS Modules
- **Deployment:** Vercel (auto-deploys from `main` branch)
- **Fonts:** Playfair Display (headings), Inter (body), Cormorant Garamond (accents) — loaded via Google Fonts

---

## Site Structure

| Section | Component | ID | Notes |
|---------|-----------|-----|-------|
| Navigation | `Navbar.js` | — | Fixed top, scrolls transparent→solid, mobile hamburger menu |
| Hero | `Hero.js` | `#hero` | Full-screen image background with animated gold orbs |
| About | `About.js` | `#about` | Image + text side-by-side layout |
| Services | `Services.js` | `#services` | Menu-style list of hair services only |
| Gallery | `Gallery.js` | `#gallery` | Masonry grid with 1 image + 3 autoplay videos |
| Social | `Testimonials.js` | `#testimonials` | Instagram follow CTA (placeholder link) |
| Contact | `Contact.js` | `#contact` | Contact details + booking form (sends via WhatsApp) |
| Footer | `Footer.js` | `#footer` | Links, services, social icons |

---

## Media Files (5 total)

All media is in `public/media/`:

| File | Type | Where Used | Notes |
|------|------|------------|-------|
| `hero-bg.jpg` | Image | Hero background | Braids photo from Pinterest, object-fit cover at center 25% |
| `photo.jpg` | Image | About section + Gallery grid (large slot) | Studio interior photo |
| `video2.mp4` | Video | Gallery — "Studio Session" (wide slot) | Most recent video |
| `video3.mp4` | Video | Gallery — "Braiding" (small slot) | 2nd most recent |
| `video4.mp4` | Video | Gallery — "Styling" (small slot) | 3rd most recent |

All videos autoplay muted on scroll via IntersectionObserver.

---

## Design System

### Colors (defined in `globals.css`)
- `--espresso`: `#090908` — page background
- `--rich-dark`: `#0e0d0c` — alternate section bg
- `--gold`: `#c5a880` — primary accent
- `--gold-light`: `#dfc29c` — hover state
- `--blush`: `#e2d2c3` — body text
- `--ivory`: `#faf9f6` — headings
- `--muted`: `#837466` — secondary text
- `--border`: `rgba(197, 168, 128, 0.15)` — borders

### Typography
- **Headings:** Playfair Display (400 weight)
- **Body:** Inter (300 weight)
- **Elegant accents:** Cormorant Garamond (italic)

### Key CSS Classes (globals.css)
- `.section-eyebrow` — gold uppercase label
- `.section-title` — large Playfair heading
- `.btn-primary` — gold filled button
- `.btn-outline` — gold outlined button
- `.gold-line` — decorative gold divider
- `.glass-card` — frosted glass panel
- `.fade-up` / `.fade-in` / `.slide-left` / `.slide-right` — scroll animations
- `.delay-1` through `.delay-6` — animation stagger delays

---

## Animation System
- **Scroll-triggered:** IntersectionObserver adds `.visible` class to elements with `.fade-up`, `.fade-in`, `.slide-left`, `.slide-right`
- **Hero:** Parallax scroll effect on background image (0.3x speed)
- **Gallery videos:** Autoplay when grid enters viewport (threshold 0.3), pause when out
- **Orbs:** 3 floating gold gradient orbs in hero with CSS keyframe animations
- **Grain overlay:** SVG noise texture on hero for premium feel

---

## What Needs Real Input (from business owner)

These are placeholders that need real details:

### ✅ Already Updated
- Phone number → `+233 548 675 642`
- Location → `Accra, Ghana`
- Services → Hair-only (styling, colour, braiding, natural hair, extensions, consultation)

### ⚠️ Still Placeholder
- **Address** — Currently says "Accra, Ghana" only. Needs specific area/landmark.
- **Opening hours** — Currently says "Contact for hours".
- **Instagram** — Link is `#` (placeholder). The site has a "Follow on Instagram" section with a gold CTA button that needs a real URL.
- **Social media** — Instagram, TikTok, Facebook footer icons all link to `#`.
- **Studio name** — Hero says "Patience Hair Studio", navbar/footer say "Patience Hair & Beauty Studio". Should be consistent.

---

## Development

```bash
# Install
npm install

# Dev server
npm run dev

# Build
npm run build

# Deploy
vercel --prod
```

The Vercel project is linked to the GitHub repo. Pushing to `main` will trigger an auto-deploy, or use `vercel --prod` from the `beauty-salon/` directory.

---

## Customization Guide

### To add/replace media:
1. Save file to `public/media/`
2. Update the `src` path in the relevant component file (e.g., `Gallery.js`, `Hero.js`, `About.js`)

### To update the phone number:
Search for `+233 548 675 642` across all `.js` files — it appears in WhatsApp links, `tel:` links, and display text.

### To change section order:
Edit `app/page.js` — sections are rendered in order as components.

### To add navigation links:
Edit `Navbar.js` — the `navLinks` array controls desktop and mobile nav.
