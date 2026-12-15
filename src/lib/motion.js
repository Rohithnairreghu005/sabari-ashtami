import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { reduce, lite, geom, archBox, openBox, fnVars } from './utils';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* Position the names and the arch outline around the hero arch (needs real text sizes). */
export function layoutHero() {
  const g = geom();
  const o = $('.hero-outline'), pad = g.m ? 9 : 14;
  if (!o) return;
  Object.assign(o.style, { left: g.side - pad + 'px', top: g.top - pad + 'px', width: g.aw + pad * 2 + 'px', height: g.ah + pad * 2 + 'px', borderRadius: `${g.r + pad}px ${g.r + pad}px 0 0` });
  const gr = $('.n-groom'), br = $('.n-bride'), am = $('.n-amp');
  const [gw, gh, bw, bh, aw2, ah2] = [gr.offsetWidth, gr.offsetHeight, br.offsetWidth, br.offsetHeight, am.offsetWidth, am.offsetHeight];
  const set = (el, x, y) => { el.style.left = x + 'px'; el.style.top = y + 'px'; };
  if (g.m) {
    const gTop = g.top - gh * 0.78;
    set(gr, (g.w - gw) / 2, gTop);
    const bTop = g.top + g.ah - bh * 0.3;
    set(br, (g.w - bw) / 2, bTop);
    set(am, (g.w - aw2) / 2, bTop - ah2 * 0.62);
    $('.hero-kicker').style.top = Math.max(14, gTop - 20) + 'px';
    $('.hero-date').style.top = bTop + bh * 0.92 + 'px';
  } else {
    set(gr, Math.max(g.w * 0.03, g.side - gw * 0.66), g.top + g.ah * 0.12);
    const bx = Math.min(g.w * 0.97 - bw, g.side + g.aw - bw * 0.3);
    set(br, bx, g.top + g.ah * 0.6);
    set(am, bx - aw2 * 0.55, g.top + g.ah * 0.6 - ah2 * 0.42);
    $('.hero-kicker').style.top = ''; $('.hero-date').style.top = '';
  }
}

/* The cinematic opening once the seal is broken. */
export function heroIntro() {
  return gsap.timeline()
    .from('.hero-zoom', { scale: 1.12, opacity: 0, duration: 2.4, ease: 'expo.out' }, 0)
    .to('#hero .lv-sketch', { '--r': '160%', duration: 3.2, ease: 'power2.inOut' }, 0.9)
    .set('#hero .lv-sketch', { display: 'none' })
    .from('#hero .lv-motes', { opacity: 0, duration: 2 }, 2.6)
    .from('.hero-outline', { opacity: 0, scale: 0.94, duration: 1.6, ease: 'power3.out' }, 0.3)
    .from('.n-groom .ch', { yPercent: 60, opacity: 0, filter: 'blur(10px)', duration: 1.2, stagger: 0.06, ease: 'power3.out' }, 0.5)
    .from('.n-amp', { scale: 0.4, opacity: 0, rotate: -20, duration: 1.1, ease: 'back.out(1.8)' }, 0.9)
    .from('.n-bride .ch', { yPercent: 60, opacity: 0, filter: 'blur(10px)', duration: 1.2, stagger: 0.06, ease: 'power3.out' }, 1.0)
    .from('.hero-kicker > span, .hero-date > span', { y: 20, opacity: 0, duration: 1, stagger: 0.15, ease: 'power3.out' }, 1.3)
    .to('.hero-mandala path, .hero-mandala circle', { strokeDashoffset: 0, duration: 2.6, stagger: 0.02, ease: 'power2.inOut' }, 0.2)
    .from('.scroll-cue', { opacity: 0, duration: 1 }, 2);
}

/* Every scroll-driven animation on the page. Returns { ctx, dispose }. */
export function setupMotion() {
  const off = [];
  const listen = (t, ev, fn, o) => { t.addEventListener(ev, fn, o); off.push(() => t.removeEventListener(ev, fn, o)); };
  let storyGate = null;

  const ctx = gsap.context(() => {
    layoutHero();

    /* gentle depth: picture and names drift apart as the mouse moves */
    if (!reduce && matchMedia('(pointer:fine)').matches) {
      const pic = [gsap.quickTo('#hero .live', 'x', { duration: 1.2, ease: 'power3' }), gsap.quickTo('#hero .live', 'y', { duration: 1.2, ease: 'power3' })];
      const nm = [gsap.quickTo('.n-groom, .n-bride, .n-amp', 'x', { duration: 1.6, ease: 'power3' }), gsap.quickTo('.n-groom, .n-bride, .n-amp', 'y', { duration: 1.6, ease: 'power3' })];
      listen(window, 'pointermove', e => {
        if (scrollY > innerHeight) return;
        const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
        pic[0](nx * -14); pic[1](ny * -10); nm[0](nx * 12); nm[1](ny * 8);
      });
    }

    /* ---------- HERO: arch opens out ---------- */
    gsap.timeline({ scrollTrigger: { trigger: '#hero', start: 'top top', end: '+=140%', pin: true, scrub: 1, invalidateOnRefresh: true } })
      .fromTo('.hero-frame', fnVars(archBox), { ...fnVars(openBox), ease: 'power2.inOut', duration: 1 }, 0)
      .fromTo('#hero .live', { scale: 1.06 }, { scale: 1, ease: 'none', duration: 1.4 }, 0)
      .to('.hero-outline', { opacity: 0, scale: 1.1, duration: 0.45 }, 0)
      .to('.n-groom', { xPercent: -45, opacity: 0, duration: 0.6, ease: 'power1.in' }, 0)
      .to('.n-bride', { xPercent: 45, opacity: 0, duration: 0.6, ease: 'power1.in' }, 0)
      .to('.n-amp', { scale: 2.4, opacity: 0, duration: 0.5 }, 0)
      .to('.hero-kicker, .hero-date, .scroll-cue', { opacity: 0, duration: 0.3 }, 0)
      .to('.hero-mandala', { rotate: 120, scale: 1.5, opacity: 0, duration: 1 }, 0)
      .to('.bp, .bp-label', { opacity: 0, duration: 0.4 }, 0)
      .to('.hero-shade', { opacity: 1, duration: 0.5 }, 0.6)
      .fromTo('.hero-caption > *', { y: 50, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 0.5 }, 0.78)
      .to({}, { duration: 0.3 });

    /* nav appears after the hero; progress line */
    ScrollTrigger.create({ trigger: '#quote', start: 'top 70%', onEnter: () => $('.nav').classList.add('show'), onLeaveBack: () => $('.nav').classList.remove('show') });
    gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

    /* ---------- QUOTE: words ink in ---------- */
    gsap.to('#quoteText .w', { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '#quoteText', start: 'top 78%', end: 'bottom 45%', scrub: true } });
    gsap.from('.quote-sign', { y: 30, opacity: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.quote-sign', start: 'top 90%' } });

    /* ---------- split headings ---------- */
    $$('.split').forEach(el => gsap.from(el.querySelectorAll('.w > span'), {
      yPercent: 110, rotate: 4, duration: 1.2, stagger: 0.08, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 85%' },
    }));

    /* ---------- STORY: pinned chapters with wipe reveals ---------- */
    (() => {
      const imgs = $$('.story-img'), chs = $$('.chapter'), dots = $$('#storyDots i'), n = imgs.length;
      if (!n) return;
      gsap.set(imgs.slice(1), { clipPath: 'inset(100% 0% 0% 0%)' });
      gsap.set(chs.slice(1), { autoAlpha: 0, y: 50 });
      let cur = 0;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '#story', start: 'top top', end: () => '+=' + innerHeight * (n - 1) * 1.1, pin: true, scrub: 1, invalidateOnRefresh: true,
          onUpdate: self => {
            const i = Math.min(n - 1, Math.round(self.progress * (n - 1)));
            if (i !== cur) { dots[cur].classList.remove('on'); dots[i].classList.add('on'); cur = i; }
          },
        },
      });
      tl.fromTo('.story-media', { rotate: -2 }, { rotate: 2, ease: 'none', duration: n - 1 }, 0);
      for (let i = 1; i < n; i++) {
        const t = i - 1, sk = imgs[i].querySelector('.lv-sketch');
        tl.to(imgs[i], { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut', duration: 0.8 }, t + 0.1)
          .fromTo(imgs[i].querySelector('.live'), { scale: 1.35 }, { scale: 1, ease: 'power2.out', duration: 0.9 }, t + 0.1)
          .to(imgs[i - 1].querySelector('.live'), { scale: 0.9, ease: 'power2.inOut', duration: 0.8 }, t + 0.1)
          .to(chs[i - 1], { autoAlpha: 0, y: -50, duration: 0.35, ease: 'power2.in' }, t + 0.1)
          .to(chs[i], { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power2.out' }, t + 0.5);
        if (sk) tl.fromTo(sk, { '--r': '0%' }, { '--r': '160%', ease: 'power1.inOut', duration: 0.85 }, t + 0.2);
      }
      const s0 = imgs[0].querySelector('.lv-sketch');
      if (s0) gsap.to(s0, { '--r': '160%', duration: 2.6, ease: 'power2.inOut', scrollTrigger: { trigger: '#story', start: 'top 60%' } });
      // only the visible chapter(s) run their breeze
      const lives = imgs.map(el => el.querySelector('.live'));
      let storyIn = false, f = 0;
      const gate = () => lives.forEach((l, k) => l.classList.toggle('on', storyIn && (k === f || k === f + 1)));
      storyGate = v => { storyIn = v; gate(); };
      ScrollTrigger.create({
        trigger: '#story', start: 'top bottom', end: () => '+=' + (innerHeight * (n - 1) * 1.1 + innerHeight * 2),
        onUpdate: () => { const nf = Math.min(n - 1, Math.floor(tl.progress() * (n - 1) + 0.001)); if (nf !== f) { f = nf; gate(); } },
      });
      gsap.from([chs[0], $('.story-media')], { y: 70, opacity: 0, duration: 1.3, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: '#story', start: 'top 70%' } });
    })();

    /* ---------- SAVE THE DATE ---------- */
    gsap.to('.date-mandala path, .date-mandala circle', { strokeDashoffset: 0, stagger: 0.015, ease: 'none', scrollTrigger: { trigger: '#date', start: 'top 85%', end: 'center 45%', scrub: 1 } });
    gsap.to('.date-mandala', { rotate: 60, ease: 'none', scrollTrigger: { trigger: '#date', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('#bigDate .seg > span', { yPercent: 105, duration: 1.3, stagger: 0.12, ease: 'power4.out', scrollTrigger: { trigger: '#bigDate', start: 'top 82%' } });
    gsap.from('#bigDate .dot, #dateDay, .countdown .unit', { y: 30, opacity: 0, duration: 1, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: '#bigDate', start: 'top 75%' } });

    /* ---------- EVENTS ---------- */
    $$('.event').forEach((ev, i) => {
      const media = ev.querySelector('.ev-media'), pic = media.querySelector('.live'), sk = media.querySelector('.lv-sketch');
      const tl = gsap.timeline({ scrollTrigger: { trigger: ev, start: 'top 72%' } });
      tl.fromTo(media, { clipPath: i % 2 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut' }, 0)
        .from(pic, { scale: 1.3, duration: 2, ease: 'expo.out' }, 0.2)
        .to(ev.querySelector('.ev-border rect'), { strokeDashoffset: 0, duration: 2, ease: 'power2.inOut' }, 0.2)
        .from(ev.querySelectorAll('.ev-a'), { y: 34, opacity: 0, duration: 1, stagger: 0.09, ease: 'power3.out' }, 0.45)
        .from(ev.querySelector('.ev-num'), { y: 60, opacity: 0, duration: 1.4, ease: 'power3.out' }, 0.3)
        .set(media, { clearProps: 'clipPath' });
      if (sk) tl.to(sk, { '--r': '160%', duration: 2.6, ease: 'power2.inOut' }, 0.7);
      gsap.fromTo(pic, { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: ev, start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.to(ev.querySelector('.ev-num'), { yPercent: -40, ease: 'none', scrollTrigger: { trigger: ev, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    /* ---------- MOMENTS: horizontal scroll ---------- */
    (() => {
      const track = $('#track');
      if (!track) return;
      const dist = () => Math.max(0, track.scrollWidth - innerWidth);
      const hz = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '#moments', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true } });
      $$('.m-item').forEach((it, i) => {
        const pic = it.querySelector('.live'), sk = it.querySelector('.lv-sketch');
        gsap.fromTo(pic, { xPercent: -4 }, { xPercent: 4, ease: 'none', scrollTrigger: { trigger: it, containerAnimation: hz, start: 'left right', end: 'right left', scrub: true } });
        if (sk) gsap.to(sk, { '--r': '160%', ease: 'none', scrollTrigger: { trigger: it, containerAnimation: hz, start: 'left 95%', end: 'center 60%', scrub: true } });
        gsap.fromTo(it, { rotate: i % 2 ? 5 : -5, y: i % 2 ? -30 : 30 }, { rotate: i % 2 ? -2 : 2, y: 0, ease: 'none', scrollTrigger: { trigger: it, containerAnimation: hz, start: 'left right', end: 'center center', scrub: true } });
      });
    })();

    /* ---------- RSVP ---------- */
    gsap.from('.form > *', { y: 30, opacity: 0, duration: 1, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: '#rsvpForm', start: 'top 80%' } });
    gsap.from('.rsvp-intro > p', { y: 30, opacity: 0, duration: 1, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.rsvp-intro', start: 'top 75%' } });

    /* ---------- FINALE: full height folds back into the arch ---------- */
    gsap.timeline({ scrollTrigger: { trigger: '#finale', start: 'top top', end: '+=120%', pin: true, scrub: 1, invalidateOnRefresh: true } })
      .fromTo('.fin-frame', fnVars(openBox), { ...fnVars(archBox), ease: 'power2.inOut', duration: 1 }, 0.1)
      .fromTo('#finale .live', { scale: 1.06 }, { scale: 1, ease: 'none', duration: 1.1 }, 0)
      .to('.fin-over', { opacity: 0, y: -30, duration: 0.35 }, 0.1)
      .to('.fin-shade', { opacity: 0, duration: 0.5 }, 0.3)
      .fromTo('.fin-top', { opacity: 0, y: -30 }, { opacity: 1, y: 0, duration: 0.4 }, 0.75)
      .fromTo('.fin-bottom', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.4 }, 0.85)
      .to({}, { duration: 0.3 });
    gsap.from('.foot-names, .hashtag, .foot-small', { y: 40, opacity: 0, duration: 1.2, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: 'footer', start: 'top 80%' } });

    /* watercolor blobs breathe with scroll (desktop only) */
    if (!reduce && !lite) $$('section .blob, footer .blob').forEach(b => gsap.fromTo(b, { scale: 0.8, yPercent: 15 }, {
      scale: 1.15, yPercent: -15, ease: 'none', scrollTrigger: { trigger: b.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
    }));
  });

  /* run breeze/light only for pictures on screen */
  if ('IntersectionObserver' in window) {
    const storyFirst = $('.story-img .live');
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.target === storyFirst) storyGate && storyGate(e.isIntersecting);
      else e.target.classList.toggle('on', e.isIntersecting);
    }), { rootMargin: '120px' });
    $$('.live').forEach(l => { if (!l.closest('.story-img') || l === storyFirst) io.observe(l); });
    off.push(() => io.disconnect());
  } else $$('.live').forEach(l => l.classList.add('on'));

  /* keep everything measured correctly */
  let rt;
  listen(window, 'resize', () => { clearTimeout(rt); rt = setTimeout(() => { layoutHero(); ScrollTrigger.refresh(); }, 150); });
  document.fonts && document.fonts.ready.then(() => { layoutHero(); ScrollTrigger.refresh(); });

  return { ctx, dispose() { clearTimeout(rt); off.forEach(f => f()); ctx.revert(); } };
}
