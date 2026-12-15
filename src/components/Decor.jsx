import { Fragment } from 'react';
import { LIVE } from '../config';
import { IMG, lite, reduce } from '../lib/utils';

/* SVG filters: ragged watercolour edges, breeze/flutter sway, and the cream→white lift
   that lets the illustrations blend into the page's paper. */
const FILTERS = `
<filter id="watercolor" x="-20%" y="-20%" width="140%" height="140%">
  <feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="3" seed="7" result="t"/>
  <feDisplacementMap in="SourceGraphic" in2="t" scale="46"/>
</filter>
<filter id="wind" x="-4%" y="-4%" width="108%" height="108%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency=".009 .016" numOctaves="2" seed="4" result="t"/>
  <feDisplacementMap in="SourceGraphic" in2="t" scale="0" xChannelSelector="R" yChannelSelector="G">
    <animate attributeName="scale" values="0;9;3;7;0" dur="7s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.3;.5;.75;1" keySplines=".45 0 .55 1;.45 0 .55 1;.45 0 .55 1;.45 0 .55 1"/>
  </feDisplacementMap>
</filter>
<filter id="flutter" x="-4%" y="-4%" width="108%" height="108%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency=".035 .008" numOctaves="2" seed="9" result="t"/>
  <feDisplacementMap in="SourceGraphic" in2="t" scale="0" xChannelSelector="R" yChannelSelector="A">
    <animate attributeName="scale" values="0;5;1;4;0" dur="5.2s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.28;.5;.78;1" keySplines=".45 0 .55 1;.45 0 .55 1;.45 0 .55 1;.45 0 .55 1"/>
  </feDisplacementMap>
</filter>
<filter id="creamlift" color-interpolation-filters="sRGB">
  <feComponentTransfer>
    <feFuncR type="table" tableValues="0 .0625 .125 .1875 .25 .3125 .375 .4375 .5 .5625 .625 .6875 .75 .8125 .875 .965 1"/>
    <feFuncG type="table" tableValues="0 .0625 .125 .1875 .25 .3125 .375 .4375 .5 .5625 .625 .6875 .75 .8125 .9 1 1"/>
    <feFuncB type="table" tableValues="0 .0625 .125 .1875 .25 .3125 .375 .4375 .5 .5625 .625 .6875 .75 .85 1 1 1"/>
  </feComponentTransfer>
</filter>`;

export function SvgDefs() {
  return <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: FILTERS }} />;
}

/* Ink compass rose, like the ones in the illustrations. Its strokes draw in via GSAP. */
const PETAL = 'M100 100C86 82 88 58 100 40C112 58 114 82 100 100Z';
const INNER = 'M100 100C94 90 94 78 100 68C106 78 106 90 100 100Z';
export function Mandala({ className }) {
  return (
    <svg className={`mandala draw ${className}`} viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
      {[92, 86, 64, 5].map(r => <circle key={r} pathLength="1" cx="100" cy="100" r={r} />)}
      {['M100 -14V214', 'M-14 100H214', 'M35 35L165 165', 'M165 35L35 165'].map(d => <path key={d} pathLength="1" d={d} />)}
      {Array.from({ length: 8 }, (_, i) => (
        <Fragment key={i}>
          <path pathLength="1" d={PETAL} transform={`rotate(${i * 45} 100 100)`} />
          <path pathLength="1" d={INNER} transform={`rotate(${i * 45 + 22.5} 100 100)`} />
        </Fragment>
      ))}
    </svg>
  );
}

export const Blob = ({ c, style }) => <div className={`blob ${c}`} style={style} />;

/* Text split into words for the rising-heading reveal. `parts` mixes strings and { em } objects. */
function words(text, inner) {
  return text.split(/(\s+)/).filter(Boolean).map((w, i) =>
    /^\s+$/.test(w) ? ' ' : <span className="w" key={i}>{inner ? <span>{w}</span> : w}</span>
  );
}
export function SplitTitle({ parts, as: Tag = 'h2', className = 'section-title', style }) {
  return (
    <Tag className={`${className} split`} style={style}>
      {parts.map((p, i) => typeof p === 'string' ? <Fragment key={i}>{words(p, true)}</Fragment> : <em key={i}>{words(p.em, true)}</em>)}
    </Tag>
  );
}
export function InkWords({ parts }) {
  return parts.map((p, i) => typeof p === 'string' ? <Fragment key={i}>{words(p, false)}</Fragment> : <em key={i}>{words(p.em, false)}</em>);
}

/* ---------- living illustration ----------
   Stacked copies of one picture: base, a breeze copy masked to the leaves, an optional flutter
   copy, drifting sunlight, floating pollen, and a pencil-sketch copy that washes into colour. */
const MOTES = [[18, 70, 4, 11, 2, 30], [32, 55, 3, 9, 5, -20], [48, 80, 5, 13, 1, 25], [61, 62, 3, 10, 7, -35], [76, 74, 4, 12, 3, 20], [86, 50, 3, 8, 6, -15],
  [25, 40, 3, 14, 9, 18], [55, 35, 4, 11, 4, -22], [70, 88, 3, 9, 8, 28], [40, 92, 4, 12, 10, -18], [90, 82, 3, 10, 2, 15], [12, 30, 3, 13, 6, 22]];

export function LivePicture({ name, alt = '', sketch = false, eager = false }) {
  const c = { ...(LIVE[name] || {}) };
  if (lite) { c.wind = null; c.flutter = null; }
  const src = IMG(name), loading = eager ? undefined : 'lazy';
  const style = {};
  if (c.wind) style['--wind'] = c.wind;
  if (c.flutter) style['--flutter'] = c.flutter;
  if (c.sun) style['--sun'] = c.sun;
  return (
    <div className="live" style={style}>
      <img className="lv-base" src={src} alt={alt} loading={loading} decoding="async" />
      {c.wind && <img className="lv-wind" src={src} alt="" aria-hidden="true" loading={loading} decoding="async" />}
      {c.flutter && <img className="lv-flutter" src={src} alt="" aria-hidden="true" loading={loading} decoding="async" />}
      <div className="lv-light" aria-hidden="true" />
      <div className="lv-motes" aria-hidden="true">
        {MOTES.map(([x, y, s, d, dl, dx], i) => (
          <i key={i} style={{ '--x': `${x}%`, '--y': `${y}%`, '--s': `${s}px`, '--d': `${d}s`, '--dl': `-${dl}s`, '--dx': `${dx}px` }} />
        ))}
      </div>
      {sketch && !reduce && <img className="lv-sketch" src={src} alt="" aria-hidden="true" loading={loading} decoding="async" />}
    </div>
  );
}
