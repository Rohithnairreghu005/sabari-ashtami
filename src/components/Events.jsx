import { memo } from 'react';
import { CONFIG } from '../config';
import { downloadICS } from '../lib/ics';
import { fullDate, mapsUrl, roman } from '../lib/utils';
import { LivePicture, SplitTitle } from './Decor';

export default memo(function Events() {
  return (
    <section id="events" aria-label="The celebrations">
      <div className="events-head">
        <span className="eyebrow">Three days of joy</span>
        <SplitTitle parts={['The ', { em: 'Celebrations' }]} style={{ marginTop: 14 }} />
        <p>Each one more special with you in it.</p>
      </div>
      {CONFIG.events.map((e, i) => (
        <article className={`event${i % 2 ? ' alt' : ''}`} key={e.id}>
          <div className="ev-media"><LivePicture name={e.image} alt={e.alt} sketch /></div>
          <div className="ev-body">
            <span className="ev-num" aria-hidden="true">{roman[i]}</span>
            <svg className="ev-border" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden="true">
              <rect x="0" y="0" width="100" height="100" pathLength="1" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="eyebrow ev-a">{e.chapter}</span>
            <h3 className="ev-name ev-a">{e.title}</h3>
            <p className="ev-tag ev-a">{e.tag}</p>
            <p className="ev-note ev-a">{e.note}</p>
            <dl className="ev-dl ev-a">
              <div><dt>Date</dt><dd>{fullDate(e.start)}</dd></div>
              <div><dt>Time</dt><dd>{e.timeLabel}</dd></div>
              <div><dt>Venue</dt><dd>{e.venue}<span>{e.address}</span></dd></div>
              <div><dt>Attire</dt><dd>{e.dress}</dd></div>
            </dl>
            <div className="ev-actions ev-a">
              <a className="btn" href={mapsUrl(e)} target="_blank" rel="noopener noreferrer">Directions ↗</a>
              <button className="btn fill" type="button" onClick={() => downloadICS(e)}>Add to calendar</button>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
});
