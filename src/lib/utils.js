import { CONFIG } from '../config';

export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const lite = document.documentElement.classList.contains('lite');

// pictures: 720px versions for phones, 1024px for larger screens.
// Phones/tablets (lite) get copies with the paper tone already baked in (media/p/…),
// so they skip the live SVG colour filter + blend that is slow to repaint on mobile.
export const IMG = (name, big) => `/media/${lite ? 'p/' : ''}${big || innerWidth >= 900 ? 'lg' : 'sm'}/${name}`;

export const wedding = CONFIG.events[CONFIG.weddingIndex];
export const roman = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii'];
export const fmt = (iso, opts) => new Intl.DateTimeFormat('en-IN', { timeZone: CONFIG.timeZone, ...opts }).format(new Date(iso));
export const fullDate = iso => fmt(iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
export const mapsUrl = e => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(e.venue + ', ' + e.address);

/* ---------- arch geometry shared by hero + finale ---------- */
export function geom() {
  const w = innerWidth, h = innerHeight, m = w < 760;
  let ah = m ? h * 0.5 : h * 0.7, aw = ah / 1.5;
  const maxW = m ? w * 0.74 : w * 0.4;
  if (aw > maxW) { aw = maxW; ah = aw * 1.5; }
  const top = m ? h * 0.25 : (h - ah) / 2 + h * 0.015;
  return { w, h, m, aw, ah, top, side: (w - aw) / 2, bottom: h - top - ah, r: aw / 2 };
}
/* The frame itself resizes (instead of clipping a full-screen image), so the picture is always
   fitted to its frame. Open state: the whole 2:3 illustration, as large as fits, never cropped —
   full height on wide screens, full width on phones (centred, paper above and below). */
export const archBox = () => { const g = geom(); return { left: g.side, top: g.top, width: g.aw, height: g.ah, borderRadius: `${g.r}px ${g.r}px 0px 0px` }; };
export const openBox = () => {
  const w = innerWidth, h = innerHeight;
  const ew = Math.min(w, h / 1.5), eh = ew * 1.5;
  return { left: (w - ew) / 2, top: (h - eh) / 2, width: ew, height: eh, borderRadius: '0px 0px 0px 0px' };
};
export const fnVars = f => ({ left: () => f().left, top: () => f().top, width: () => f().width, height: () => f().height, borderRadius: () => f().borderRadius });
