# Karthikeyan VR — Portfolio

> Editorial minimal portfolio for Karthikeyan VR — Software Engineer building AI-powered systems, RAG, and fullstack apps. Inspired by [nyx](https://github.com/JasonLovesDoggo/nyx) but uniquely reimagined.

**Live:** [karthikn-vr.github.io / vercel.app] • **GitHub:** [Karthikn-VR](https://github.com/Karthikn-VR) • **Email:** karthikeyanvr17@gmail.com

![Portfolio Preview](https://avatars.githubusercontent.com/u/136578621?v=4)

---

## ✨ Features

- **Minimal Editorial Design** — Paper `#fcfaf6` + Ink `#0a0a0a`, Instrument Serif + Berkeley Mono + Inter + JetBrains Mono, 1.5px hairlines, no heavy shadows
- **Hero** — `Hey, I'm Karthikeyan VR` in Berkeley Mono, bio starts with `I'm recent CS grad...`, profile card top-right rectangle (4/3.2) with GitHub avatar, `OPEN TO WORK`
- **Projects** — 6 rectangular cards from JSON with gaps, image top (170px) + hover zoom, blur + Live Demo overlay on hover for projects with demo, single GitHub button for others (similar look)
- **Education** — SA Engineering College BE CSE 2022-2026 CGPA 8.6, ICF Higher Secondary 2020-2022 73%
- **Technical Skills Morph** — Front: Languages, Frontend, Backend, Databases, Tools, Cloud/Deployment. **Press** to morph to Recent Activity (from JSON) — card outline stays fixed, only text morphs with 500ms fadeUp + fade-out mask
- **Bottom** — Row 1: Recent Activity full width (lengthy), Row 2: 30% Let's Connect (`karthikeyanvr17@gmail.com` with COPY + mailto Say hello) + 70% Based In Chennai with map + freelance remote
- **Command Palette** — Press `Ctrl+K / ⌘K` to search: Go to Projects, GitHub, LinkedIn, Copy Email, etc.
- **Dark Mode** — Toggle DARK/LIGHT in navbar, persists in localStorage, fully visible text (no black-on-black)
- **Polished** — Scroll progress bar, resume link, SEO meta + OG image, favicon, no button lift animation (white hover), increased font sizes for readability (17px bio, 11.5px mono)

---

## 🛠 Tech Stack

- **Framework:** React 18 + Vite 5
- **Styling:** Vanilla CSS with CSS variables (light/dark), no Tailwind
- **Fonts:** Berkeley Mono (name), Instrument Serif (headings), Inter (body), JetBrains Mono (meta) — via Google Fonts + Fontshare
- **Data:** JSON files for easy editing without code changes
- **Deploy:** Vercel / GitHub Pages

---

## 📁 Project Structure

```
Current/
├── src/
│   ├── data/
│   │   ├── projects.json   # ← Edit projects here
│   │   └── activity.json   # ← Edit recent activity here
│   ├── App.jsx             # Main portfolio component
│   ├── index.css           # Editorial minimal styles + dark mode + morph
│   └── main.jsx
├── index.html              # SEO meta, OG, favicon, fonts
├── vercel.json             # Vercel SPA rewrite config
├── package.json
└── README.md
```

---

## ✏️ How to Edit Without Code

### Projects — `src/data/projects.json`

```json
[
  {
    "n": "01",
    "title": "Games-React",
    "desc": "Modular mini game suite...",
    "href": "https://github.com/Karthikn-VR/Games-React",
    "demo": "https://karthikn-vr.github.io/Games-React/",
    "image": "./assets/games.png",
    "tags": ["React", "JavaScript"],
    "year": "2025"
  }
]
```

- `demo: null` → No Live Demo overlay, only GitHub button
- `demo: "https://..."` → Hover blur + Live Demo overlay, card links to demo

**Current live demos:**
- Games-React: https://karthikn-vr.github.io/Games-React/
- NexServ: https://nex-serv.vercel.app/
- Detective-Game-3D: https://detective-game-3-d.vercel.app/

### Recent Activity — `src/data/activity.json`

```json
[
  {
    "type": "commit",
    "repo": "Current",
    "message": "feat: editorial minimal rebuild +305/-23",
    "time": "now"
  }
]
```

### Technical Skills — in `App.jsx`

```js
const skills = [
  { cat: 'Languages', items: ['Python', 'Java', 'JavaScript', 'SQL'] },
  { cat: 'Frontend', items: ['React', 'HTML', 'CSS', 'Bootstrap/Tailwind'] },
  ...
]
```

---

## 🚀 Run Locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
npm run preview  # preview build
```

---

## ☁️ Deploy to Vercel

1. Push to GitHub (this repo)
2. Import in Vercel dashboard — framework auto-detected as Vite
3. `vercel.json` handles SPA rewrites:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```
4. Add custom domain if needed

**Or GitHub Pages:**
```bash
npm run build
# Upload dist/ to gh-pages branch or use vite-plugin-gh-pages
```

---

## 🎨 Customization

- **Colors:** Edit `:root` in `src/index.css` — `--bg`, `--bg2`, `--ink`, `--line`
- **Fonts:** Change in `index.html` + `.berkeley-name` class
- **Name font:** Currently Berkeley Mono 600, no black background — change in `.berkeley-name`
- **Profile image:** Replace `https://avatars.githubusercontent.com/u/136578621?v=4` in `App.jsx` with your photo URL
- **Email:** Search `karthikeyanvr17@gmail.com` and replace
- **Dark mode:** Toggle via `theme-btn` — logic in `App.jsx` + CSS variables

---

## 📝 License

MIT — Feel free to fork and make it yours. Credit appreciated but not required.

If you like it, leave a ⭐ on [GitHub](https://github.com/Karthikn-VR/Current)

---


