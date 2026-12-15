import { Fragment, memo, useEffect, useState } from 'react';
import { fmt, wedding } from '../lib/utils';
import { Blob, Mandala } from './Decor';

const UNITS = [['d', 'Days'], ['h', 'Hours'], ['m', 'Minutes'], ['s', 'Seconds']];

function Countdown() {
  const target = new Date(wedding.start).getTime();
  const left = () => Math.max(0, target - Date.now());
  const [diff, setDiff] = useState(left);
  useEffect(() => {
    let t;
    const tick = () => { const d = left(); setDiff(d); if (d > 0) t = setTimeout(tick, 1000 - (Date.now() % 1000)); };
    tick();
    return () => clearTimeout(t);
  }, []);
  if (diff === 0) return <p className="date-done" style={{ display: 'block' }}>Just married!</p>;
  const v = { d: Math.floor(diff / 864e5), h: Math.floor(diff / 36e5) % 24, m: Math.floor(diff / 6e4) % 60, s: Math.floor(diff / 1e3) % 60 };
  return (
    <div className="countdown" id="countdown">
      {UNITS.map(([k, label]) => {
        const txt = k === 'd' ? String(v[k]) : String(v[k]).padStart(2, '0');
        return (
          <div className="unit" key={k}>
            {/* new key on change → the digit flips in */}
            <span className="val"><span className="flip" key={txt}>{txt}</span></span>
            <span className="eyebrow">{label}</span>
          </div>
        );
      })}
    </div>
  );
}

export default memo(function SaveTheDate() {
  const segs = [fmt(wedding.start, { day: '2-digit' }), fmt(wedding.start, { month: '2-digit' }), fmt(wedding.start, { year: 'numeric' })];
  return (
    <section id="date" aria-label="Save the date">
      <Blob c="g" style={{ width: '40vw', height: '40vw', right: '-14vw', top: '-6vh' }} />
      <Blob c="m" style={{ width: '20vw', height: '20vw', left: '-4vw', bottom: '4vh' }} />
      <Mandala className="date-mandala" />
      <span className="eyebrow" style={{ position: 'relative' }}>Save the date</span>
      <div className="big-date" id="bigDate">
        {segs.map((s, i) => (
          <Fragment key={i}>
            {i > 0 && <span className="dot">•</span>}
            <span className="seg"><span>{s}</span></span>
          </Fragment>
        ))}
      </div>
      <p className="date-day" id="dateDay">{fmt(wedding.start, { weekday: 'long' })} · {wedding.timeLabel}</p>
      <Countdown />
    </section>
  );
});
