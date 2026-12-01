# 🦷 XYZ Clinic — Premium Dental Clinic Website

A production-quality, fully **admin-editable** dental clinic website built with **React + Vite + JSON content files**. Premium medical/luxury aesthetic, smooth animations, complete WhatsApp-powered appointment booking, and a built-in admin panel.

---

## ✨ Features

| Feature | Details |
|---|---|
| 🏠 Premium landing page | Hero, About, Treatments, Why Choose Us, Doctors, Testimonials carousel, Contact + map, Final CTA |
| 📅 Appointment booking | Name, phone, email, date, time (chip picker), treatment, message → validates → opens **WhatsApp** with a formatted message |
| 🔐 Admin panel | `#/admin` — edit *every* piece of content (clinic info, WhatsApp number, hero, doctors, treatments, prices, testimonials, hours…) with live preview |
| 📦 JSON-driven content | All editable data lives in `src/data/siteConfig.json` + `src/data/content.json` — no hardcoded clinic info anywhere |
| ✨ Premium animations | Scroll reveals, staggered hero entrance, hover lifts, image zooms, button sheen, animated counters, mobile menu transitions |
| 📱 Fully responsive | Desktop → laptop → tablet → phone, hamburger menu, touch-friendly, no horizontal scroll |
| ♿ Accessible | Semantic HTML, skip-link, ARIA labels, focus-visible rings, `prefers-reduced-motion` support |

---

## 🚀 Quick Start

```bash
npm install
npm run dev        # → http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview the production build
```

---

## 🗂 Project Structure

```
xyz-clinic/
├── index.html                  # entry HTML (fonts, meta, favicon, JSON-LD)
├── vite.config.js
├── public/
│   └── images/                 # website images (referenced by URL in JSON)
└── src/
    ├── main.jsx                # React entry
    ├── App.jsx                 # hash router (site ↔ #/admin)
    ├── components/             # section components
    │   └── ui/                 # reusable: Button, Icon, Reveal, SectionHeading
    ├── pages/
    │   ├── Home.jsx            # landing page composition
    │   └── Admin.jsx           # admin panel (generic JSON editor)
    ├── data/                   # ⭐ EDITABLE CONTENT (JSON)
    │   ├── siteConfig.json     #   clinic, contact, WhatsApp, hours, appointment settings
    │   └── content.json        #   hero, about, treatments, doctors, testimonials…
    ├── context/
    │   └── ContentContext.jsx  # merges JSON defaults + admin edits, feeds all components
    ├── utils/                  # whatsapp, validation, storage, scroll, useCountUp
    ├── assets/                 # logo
    └── styles/                 # global.css, layout.css, booking.css, admin.css
```

---

## ⚙️ Editing Content

There are **two equivalent ways** to edit the site — both write to the same data.

### 1. The Admin Panel (easiest)
Open `http://localhost:5173/#/admin` (link also in the footer).

- Pick a section (Clinic Info, Hero, Treatments & Prices, Doctors…)
- Edit fields, upload/replace images, reorder or delete cards
- Press **Save Changes** — the website updates instantly (same browser)
- **Export JSON** downloads updated `siteConfig.json` + `content.json`
- **Reset All** restores the original defaults

> ⚠️ Admin edits are persisted in the browser's `localStorage`. They are perfect for
> quick changes during development. For a public deployment, either use the **Export JSON**
> button and replace the files in `src/data`, or connect the admin panel to a small backend.

### 2. Edit the JSON files directly
Everything is plain JSON — change a value, refresh, done.

```jsonc
// src/data/siteConfig.json
{
  "clinic": {
    "name": "Perfect Smile",
    "phone": "+91 98765 43210",
    "whatsapp": "919876543210",   // ← country code + number, digits only
    "email": "care@xyzclinic.com",
    "address": "…"
  },
  "appointment": {
    "timeSlots": ["09:00", "09:30", "…"],   // 24h format, shown as 12h
    "closedDays": [0],                       // 0 = Sunday
    "maxDaysAhead": 30
  }
}
```

```jsonc
// src/data/content.json — hero, stats, about, treatments (with prices),
// why, doctors, testimonials, cta, contact, footer
```

### Images
Add files to `public/images/`, then reference them in JSON as `/images/your-file.jpg`.
The admin panel also accepts full URLs or small browser uploads (≤ 2.5 MB).

---

## 📲 WhatsApp Booking Flow

1. Patient fills the form (validated client-side).
2. A formatted message is generated:

```
Hello XYZ Clinic,
I would like to book a dental appointment.

Name: Rahul Sharma
Phone: +91 98765 43210
Email: rahul@example.com
Treatment: Teeth Whitening
Preferred Date: Friday, 21 August 2026
Preferred Time: 10:30 AM
Message: Preferred Doctor: Dr. Priya Nair
```

3. The patient is redirected to `https://wa.me/919876543210?text=…` to press **Send**.

The number is read **only** from `siteConfig.json → clinic.whatsapp` (editable in the admin panel) — never hardcoded in components.

---

## 🎨 Design System

- **Colors:** warm white `#FDFCFA` · deep teal `#0E5A5E` · soft gold `#C2A05E`
- **Fonts:** Playfair Display (headings) + Manrope (body)
- **Motion:** `cubic-bezier(0.22, 0.61, 0.36, 1)` easing, ~0.3–0.9s durations, everything respects `prefers-reduced-motion`
- **Layout:** `clamp()` fluid type, `min(100% - 2.5rem, 1180px)` container, grid breakpoints at 1080/920/680/400px

---

## 🚢 Deployment

Any static host works (Netlify, Vercel, GitHub Pages, Firebase…):

```bash
npm run build   # outputs dist/
```

No server-side routing is used (hash-based `#/admin`), so no redirects/rewrites are needed.
To persist admin edits for all visitors, connect the panel's `saveJSON` calls to a backend or export the JSON and commit it.

---

## ✅ Requirements Checklist

- [x] React component architecture, semantic HTML5, responsive CSS
- [x] All content in editable JSON files, no hardcoded clinic data
- [x] Premium landing page with all requested sections & CTAs
- [x] Smooth scrolling, staggered entrance, hover/active animations, glass mobile menu
- [x] Appointment form with validation → formatted WhatsApp redirect
- [x] WhatsApp number stored in config only
- [x] Admin panel for clinic name/logo/hero/about/doctors/treatments/prices/testimonials/contact/social/hours/appointment settings
- [x] Reusable Button/Icon/Reveal/SectionHeading components
- [x] Accessible: labels, ARIA, skip-link, keyboard focus, reduced-motion
