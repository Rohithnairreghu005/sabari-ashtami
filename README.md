# Sabari & Ashtami — wedding invitation

React + Vite site. Animations: GSAP + ScrollTrigger, smooth scroll: Lenis.

## Edit the details
Everything guests read — names, dates, venues, RSVP number, story text, captions —
is in **`src/config.js`**.

- Pictures: `public/media/sm/` (phones, 720px wide) and `public/media/lg/` (larger screens, 1024px).
  Use the same file name in both folders and refer to it by name in `config.js`.
- Song: `public/media/song.m4a` (set `music: ''` to use the built-in music-box tune instead).
- Breeze/sunlight areas per picture: `LIVE` at the bottom of `src/config.js`.

## Run locally
```
npm install
npm run dev
```
Open the address it prints (usually http://localhost:5173).

## Deploy to Vercel
**Option A — website:** push this folder to a GitHub repo, then on vercel.com → *Add New → Project*,
import the repo. Vercel detects Vite automatically (build `npm run build`, output `dist`). Deploy.

**Option B — command line:** from this folder run
```
npx vercel          # first time: log in, accept the defaults
npx vercel --prod   # publish to the live URL
```

## Where things live
- `src/App.jsx` — page assembly, seal opening, smooth scroll, music, lightbox
- `src/components/` — one component per section (Hero, Story, Events, …); `Decor.jsx` holds the
  living-picture, mandala, split-heading and SVG filter pieces
- `src/lib/motion.js` — every scroll animation
- `src/lib/music.js`, `leaves.js`, `splash.js`, `ics.js` — music, falling leaves, tap splashes, calendar files
