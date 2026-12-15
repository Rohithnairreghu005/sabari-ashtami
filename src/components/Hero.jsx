import { memo } from 'react';
import { CONFIG } from '../config';
import { fmt, wedding } from '../lib/utils';
import { Blob, LivePicture, Mandala } from './Decor';

const chars = s => [...s].map((c, i) => <span className="ch" key={i}>{c === ' ' ? ' ' : c}</span>);

export default memo(function Hero() {
  const { groom, bride, hero } = CONFIG;
  return (
    <section id="hero" aria-label={`${groom} and ${bride}`}>
      <div className="hero-decor" aria-hidden="true">
        <Blob c="g" style={{ width: '38vw', height: '38vw', right: '-8vw', top: '-10vw' }} />
        <Blob c="g" style={{ width: '30vw', height: '30vw', left: '-8vw', bottom: '-8vw' }} />
        <Blob c="o" style={{ width: '10vw', height: '10vw', right: '18vw', bottom: '14vh' }} />
        <Mandala className="hero-mandala" />
        <div className="bp" style={{ left: '15vw', top: '12vh', width: 1, height: '62vh' }} />
        <div className="bp" style={{ left: '9vw', top: '58vh', width: '22vw', height: 1 }} />
        <div className="bp" style={{ right: '13vw', top: '20vh', width: 1, height: '54vh' }} />
        <div className="bp" style={{ right: '8vw', top: '30vh', width: '18vw', height: 1 }} />
        <span className="bp-label" style={{ left: '9.4vw', top: '59vh' }}>fig. i — the two of us</span>
        <span className="bp-label" style={{ right: '8vw', top: '26.6vh' }}>est. forever</span>
      </div>
      <div className="hero-outline" aria-hidden="true" />
      <div className="hero-frame">
        <div className="hero-zoom"><LivePicture name={hero.img} alt={hero.alt} sketch eager /></div>
        <div className="hero-shade" />
        <div className="hero-caption">
          <span className="eyebrow">Are getting married</span>
          <span className="script">Two hearts, one story</span>
          <p>Sketched in ink, painted in colour — and now, written into forever.</p>
        </div>
      </div>
      <p className="hero-kicker eyebrow"><span>Together with their families</span></p>
      <h1 className="sr-only">{groom} and {bride} are getting married</h1>
      <div className="hero-name n-groom" aria-hidden="true">{chars(groom)}</div>
      <div className="hero-name n-amp" aria-hidden="true">&amp;</div>
      <div className="hero-name n-bride" aria-hidden="true">{chars(bride)}</div>
      <p className="hero-date"><span>{fmt(wedding.start, { day: 'numeric', month: 'long', year: 'numeric' })}  ·  Save the date</span></p>
      <div className="scroll-cue eyebrow" aria-hidden="true">Scroll <i /></div>
    </section>
  );
});
