# 🍀 Happy Birthday, Mario

A birthday gift website for Navya built with React + Vite.

## Getting Started

```bash
npm install
npm run dev
```

## Before Launch

1. **Drop photos** into `public/photos/` — see `public/photos/README.md` for names
2. **Edit the letter** — open `src/components/MapReveal.jsx` and update the `LETTER` constant
3. **Customize the bounty poster** — open `src/components/BountyPoster.jsx` and edit the `BOUNTY` object

## Build for Production

```bash
npm run build
```

Then deploy the `dist/` folder to Vercel, Netlify, or any static host.

## Structure

```
src/
├── App.jsx                    ← View router (landing → map → bounty)
├── main.jsx
├── styles/
│   └── global.css             ← Design tokens + base styles
└── components/
    ├── LandingScreen.jsx      ← Birthday wall with polaroids + CTA
    ├── LandingScreen.module.css
    ├── PolaroidWall.jsx       ← 3 strings × 4–5 polaroids, gently swaying
    ├── PolaroidWall.module.css
    ├── MapReveal.jsx          ← Parchment map unrolling + letter
    ├── MapReveal.module.css
    ├── BountyPoster.jsx       ← One Piece style wanted poster
    └── BountyPoster.module.css

public/
└── photos/
    ├── photo1.jpg … photo12.jpg  ← Polaroid wall photos
    └── bounty.jpg                ← Bounty poster photo
```
