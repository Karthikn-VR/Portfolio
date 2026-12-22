# Karthikeyan VR — Portfolio

> Editorial minimal portfolio — React, Vite, Vanilla CSS. Built to showcase AI-powered systems, RAG, and fullstack projects.

**Live:** [karthikeyanvr.dev](https://karthikeyanvr.dev) • **GitHub:** [Karthikn-VR](https://github.com/Karthikn-VR) • **Email:** karthikeyanvr17@gmail.com

---

## ✨ Features

- **Minimal Editorial Design** — Warm paper palette, refined typography with Instrument Serif, Berkeley Mono, Inter, and JetBrains Mono. Clean 1px hairlines, no heavy shadows.
- **Animated Preloader** — Typewriter intro with a bottom-to-top reveal sweep. Name fades mid-animation as the site uncovers.
- **Hero Section** — Sticky profile card with parallax background, spotlight effect, and 3D tilt on hover. Real-time Chennai clock.
- **Projects** — 6 cards rendered from JSON with cover images, tags, hover zoom, and live-demo overlays.
- **Education** — SA Engineering College (BE CSE, CGPA 8.6) and ICF HSC, with external college links.
- **Skills / Activity Morph** — Toggle between Technical Skills and Recent Activity with a smooth crossfade.
- **Command Palette** — `Ctrl+K` / `⌘K` to quickly navigate projects, GitHub, LinkedIn, or copy email.
- **Dark Mode** — Fully themed light/dark toggle with localStorage persistence.
- **Contact** — Email with one-click copy, `mailto:` links, and a CTA button.
- **Location Map** — Leaflet-powered Chennai map with interactive marker.
- **SEO Ready** — Open Graph, Twitter Cards, canonical URL, sitemap, and robots.txt included.

---

## 🛠 Tech Stack

| Layer | Tech |
|---|---|
| **Frontend** | React 18, Vite 5 |
| **Styling** | Vanilla CSS with CSS custom properties (light/dark themes) |
| **Fonts** | Google Fonts + Fontshare |
| **Data** | JSON (`projects.json`, `activity.json`) |
| **Maps** | React Leaflet + OpenStreetMap |
| **Deploy** | Vercel / any static host |

---

## 📁 Project Structure

```
Current/
├── public/
│   ├── assets/               # Project card images
│   ├── resume/               # Resume PDF
│   ├── sitemap.xml           # SEO sitemap
│   └── robots.txt            # Crawler rules
├── src/
│   ├── components/
│   │   ├── Header.jsx        # Sticky nav + theme toggle
│   │   ├── HeroSection.jsx   # Intro + parallax profile card
│   │   ├── ProjectsSection.jsx
│   │   ├── EducationSection.jsx
│   │   ├── BottomSection.jsx # Skills morph, connect, map
│   │   ├── CommandPalette.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   ├── projects.json     # Project entries
│   │   └── activity.json     # Recent activity feed
│   ├── styles/
│   │   ├── base.css          # Theme, reset, layout, header, footer
│   │   ├── sections.css      # Hero, projects, education, bottom
│   │   └── preloader.css     # Preloader animation
│   ├── hooks/
│   │   └── useScrollLock.js
│   ├── constants.js          # Shared config
│   ├── App.jsx               # Root component + state
│   ├── main.jsx              # Entry + theme provider
│   ├── Preloader.jsx         # Animated intro overlay
│   ├── ParticleBackground.jsx
│   └── ErrorBoundary.jsx
├── index.html                # Meta, fonts, skip link
├── vite.config.js
├── vercel.json
└── package.json
```

---

## ✏️ Edit Content Without Touching Code

### Projects — `src/data/projects.json`

```json
{
  "n": "01",
  "title": "Games-React",
  "desc": "Modular mini game suite...",
  "href": "https://github.com/Karthikn-VR/Games-React",
  "demo": "https://karthikn-vr.github.io/Games-React/",
  "image": "/assets/games.png",
  "tags": ["React", "JavaScript"],
  "year": "2025"
}
```

- `demo: null` → No Live Demo overlay, GitHub button only.
- `demo: "https://..."` → Hover blur + Live Demo overlay appears.

### Recent Activity — `src/data/activity.json`

```json
{
  "type": "commit",
  "repo": "Current",
  "message": "feat: editorial minimal rebuild +305/-23",
  "time": "now"
}
```

### Technical Skills — `src/constants.js`

```js
export const skills = [
  { cat: 'Languages', items: ['Python', 'Java', 'JavaScript', 'SQL'] },
  { cat: 'Frontend', items: ['React', 'HTML', 'CSS', 'Bootstrap/Tailwind'] },
  // ...
];
```

### Theme Colors — `src/styles/base.css`

Edit `:root` variables:

```css
:root {
  --bg: #fcfaf6;
  --ink: #0a0a0a;
  --line: #d8d0c0;
}
```

---

## 🚀 Run Locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # Production build → dist/
npm run preview  # Preview build locally
```

---

## ☁️ Deploy

### Vercel (Recommended)

```bash
vercel deploy --prod
```

`vercel.json` is pre-configured with SPA rewrites:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

### GitHub Pages

```bash
npm run build
# Upload dist/ to gh-pages branch
```

---

## 📝 License

MIT — Feel free to fork and make it yours. Credit appreciated but not required.

If you like it, leave a ⭐ on [GitHub](https://github.com/Karthikn-VR/portfolio).

---

## 🙋‍Contact

**Karthikeyan VR** — Software Engineer
📧 karthikeyanvr17@gmail.com
🔗 [LinkedIn](https://www.linkedin.com/in/karthikeyan-v-r-434268274/) • [GitHub](https://github.com/Karthikn-VR)

---

## Certifications

The Certifications section displays the PNG certificates stored in `Certificates/` and links each thumbnail to its full-size image. The AWS Credly badges are available from the compact “View verified AWS badges” disclosure below the gallery. Add or replace image imports and entries in `src/components/CertificationsSection.jsx` to update the collection.
