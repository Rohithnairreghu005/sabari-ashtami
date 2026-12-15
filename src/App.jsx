import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import { reduce } from './lib/utils';
import { setupMotion, heroIntro } from './lib/motion';
import { createMusic } from './lib/music';
import { startLeaves } from './lib/leaves';
import { splash } from './lib/splash';

import { SvgDefs } from './components/Decor';
import Envelope from './components/Envelope';
import Nav, { MusicButton } from './components/Nav';
import Hero from './components/Hero';
import Quote from './components/Quote';
import Story from './components/Story';
import SaveTheDate from './components/SaveTheDate';
import Events from './components/Events';
import Moments from './components/Moments';
import Rsvp from './components/Rsvp';
import Finale from './components/Finale';
import Lightbox from './components/Lightbox';

export default function App() {
  const [envelopeGone, setEnvelopeGone] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [musicReady, setMusicReady] = useState(false);
  const [lightbox, setLightbox] = useState(null);

  const lenisRef = useRef(null), motionRef = useRef(null), musicRef = useRef(null);
  const openedRef = useRef(false), leavesRef = useRef(null);

  /* one-time setup: smooth scroll, every scroll animation, music, leaves, tap splashes */
  useLayoutEffect(() => {
    let lenis = null, tick = null;
    if (!reduce) {
      lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      tick = t => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      lenis.stop();
    }
    lenisRef.current = lenis;

    const motion = setupMotion();
    motionRef.current = motion;
    const music = createMusic(setMusicOn);
    musicRef.current = music;
    const stopLeaves = reduce ? null : startLeaves(leavesRef.current, lenis);

    const onLoad = () => { ScrollTrigger.refresh(); setTimeout(() => music.preload(), 1200); };
    if (document.readyState === 'complete') onLoad(); else addEventListener('load', onLoad);

    const onDown = e => {
      if (!openedRef.current || e.target.closest('a,button,input,select,textarea,label,dialog')) return;
      splash(e.clientX, e.clientY);
    };
    document.addEventListener('pointerdown', onDown);

    return () => {
      removeEventListener('load', onLoad);
      document.removeEventListener('pointerdown', onDown);
      stopLeaves && stopLeaves();
      music.dispose();
      motion.dispose();
      if (lenis) { gsap.ticker.remove(tick); lenis.destroy(); }
    };
  }, []);

  /* breaking the seal */
  const openInvite = useCallback(() => {
    if (openedRef.current) return;
    openedRef.current = true;
    musicRef.current.set(true);
    setTimeout(() => setMusicReady(true), 2200);
    const unlock = () => {
      setEnvelopeGone(true);
      document.documentElement.classList.remove('locked');
      lenisRef.current && lenisRef.current.start();
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    motionRef.current.ctx.add(() => {
      if (reduce) {
        gsap.to('#envelope', { opacity: 0, duration: 0.5, onComplete: unlock });
        gsap.set('.hero-mandala path, .hero-mandala circle', { strokeDashoffset: 0 });
        return;
      }
      gsap.timeline({ onComplete: unlock })
        .to('#seal', { scale: 1.12, duration: 0.22, ease: 'power2.out' })
        .to('#seal', { scale: 0, rotate: -35, opacity: 0, duration: 0.55, ease: 'back.in(2)' })
        .to('.env-top', { yPercent: -101, duration: 1.4, ease: 'expo.inOut' }, '-=.15')
        .to('.env-bottom', { yPercent: 101, duration: 1.4, ease: 'expo.inOut' }, '<')
        .add(heroIntro(), '-=1.0');
    });
    splash(innerWidth / 2, innerHeight / 2, 18);
  }, []);

  const goTo = useCallback(target => {
    const l = lenisRef.current;
    if (l) l.scrollTo(target, { duration: 2, easing: t => 1 - Math.pow(1 - t, 4) });
    else document.querySelector(target)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }, []);

  const openLightbox = useCallback(i => { setLightbox(i); lenisRef.current && lenisRef.current.stop(); }, []);
  const closeLightbox = useCallback(() => { setLightbox(null); lenisRef.current && lenisRef.current.start(); }, []);

  return (
    <>
      <SvgDefs />
      <div className="paper" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <canvas id="leaves" ref={leavesRef} aria-hidden="true" />
      <div className="progress" aria-hidden="true" />
      <MusicButton on={musicOn} ready={musicReady} onToggle={() => musicRef.current.toggle()} />

      {!envelopeGone && <Envelope onOpen={openInvite} />}
      <Nav goTo={goTo} />

      <main>
        <Hero />
        <Quote />
        <Story />
        <SaveTheDate />
        <Events />
        <Moments onOpen={openLightbox} />
        <Rsvp />
        <Finale />
      </main>

      <Lightbox index={lightbox} onChange={setLightbox} onClose={closeLightbox} />
    </>
  );
}
