# Abdul Hafeez — Portfolio v3 (Stone & Racing Green)

Vite + React + Tailwind + Framer Motion + Lenis (smooth scroll). No WebGL; the 3D project ring is pure CSS 3D, so it is light and works on phones.

## Run it

```bash
npm install
npm run fetch-images   # pulls me.png (portrait) from the old live site, if your public/ folder does not have it
npm run dev
```

`npm run build` → `dist/` (Vercel detects it automatically).

## Where things are

| What | File |
|---|---|
| All text, projects, contact info, links | `src/data/portfolio.js` |
| Colours (RGB channels) | `src/index.css` → `:root` |
| Fonts (Archivo + Inter, self-hosted) | `src/main.jsx` |
| Hero 3D project ring | `src/components/ProjectRing.jsx` |
| Project archive with cursor preview | `src/components/Archive.jsx` |
| Project cover images (one per project) | `public/covers/*.webp` |

Contact form posts to FormSubmit (`formsubmit.co/ajax/<email>`). The first submission sends an activation email to that inbox.
