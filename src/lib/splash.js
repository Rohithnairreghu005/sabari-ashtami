import { reduce } from './utils';

const COLORS = ['#a9ba4c', '#8f9d3a', '#c65a1e', '#6d1f2d', '#c3cf6a'];

/* A little burst of watercolour dots at (x, y). */
export function splash(x, y, n = 9) {
  if (reduce) return;
  const wrap = document.createElement('div');
  wrap.className = 'splash';
  wrap.style.transform = `translate(${x}px,${y}px)`;
  for (let i = 0; i < n; i++) {
    const d = document.createElement('i'), s = 4 + Math.random() * 10, a = Math.random() * Math.PI * 2, r = 30 + Math.random() * 70;
    Object.assign(d.style, { width: s + 'px', height: s + 'px', left: -s / 2 + 'px', top: -s / 2 + 'px', background: COLORS[i % COLORS.length], opacity: 0.85 });
    wrap.appendChild(d);
    d.animate(
      [{ transform: 'translate(0,0) scale(.3)', opacity: 0.9 }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) scale(1)`, opacity: 0 }],
      { duration: 900 + Math.random() * 500, easing: 'cubic-bezier(.15,.7,.3,1)', fill: 'forwards' }
    );
  }
  document.body.appendChild(wrap);
  setTimeout(() => wrap.remove(), 1600);
}
