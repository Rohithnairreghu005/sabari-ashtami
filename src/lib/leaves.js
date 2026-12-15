import { lite } from './utils';

/* Falling leaves on a full-screen canvas. Scroll speed pushes them up/down for parallax.
   Returns a cleanup function. */
export function startLeaves(canvas, lenis) {
  const ctx = canvas.getContext('2d');
  const cols = ['#a9ba4c', '#8f9d3a', '#c3cf6a', '#b6c25a'];
  let w, h, vel = 0, raf = 0;
  const leaves = [];
  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, lite ? 1.5 : 2); w = innerWidth; h = innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr; canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  const make = init => ({
    x: Math.random() * w, y: init ? Math.random() * h : -30, s: 7 + Math.random() * 12, z: 0.5 + Math.random() * 0.8,
    vy: 0.25 + Math.random() * 0.55, sw: Math.random() * 6.28, a: Math.random() * 6.28, va: (Math.random() - 0.5) * 0.025, f: Math.random() * 6.28,
    c: Math.random() < 0.1 ? '#c65a1e' : cols[Math.floor(Math.random() * cols.length)], o: 0.35 + Math.random() * 0.35,
  });
  resize();
  addEventListener('resize', resize);
  for (let i = 0; i < (lite ? 5 : 16); i++) leaves.push(make(true));
  const onScroll = e => { vel = e.velocity; };
  lenis && lenis.on('scroll', onScroll);

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(3, (now - last) / 16.7); last = now;
    ctx.clearRect(0, 0, w, h);
    vel *= 0.92;
    for (const l of leaves) {
      l.sw += 0.02 * dt; l.f += 0.03 * dt; l.a += l.va * dt;
      l.y += (l.vy * l.z - vel * 0.25 * l.z) * dt;
      l.x += Math.sin(l.sw) * 0.6 * dt;
      if (l.y > h + 40) Object.assign(l, make(false));
      if (l.y < -60) { l.y = h + 30; l.x = Math.random() * w; }
      ctx.save(); ctx.translate(l.x, l.y); ctx.rotate(l.a); ctx.scale(1, Math.max(0.15, Math.abs(Math.cos(l.f))));
      ctx.globalAlpha = l.o; ctx.fillStyle = l.c;
      const s = l.s * l.z;
      ctx.beginPath(); ctx.moveTo(0, -s); ctx.quadraticCurveTo(s * 0.75, -s * 0.15, 0, s); ctx.quadraticCurveTo(-s * 0.75, -s * 0.15, 0, -s); ctx.fill();
      ctx.globalAlpha = l.o * 0.6; ctx.strokeStyle = '#5c6a1f'; ctx.lineWidth = 0.7;
      ctx.beginPath(); ctx.moveTo(0, -s * 0.85); ctx.lineTo(0, s * 1.2); ctx.stroke();
      ctx.restore();
    }
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    removeEventListener('resize', resize);
    lenis && lenis.off && lenis.off('scroll', onScroll);
  };
}
