import { memo } from 'react';
import { CONFIG } from '../config';
import { fullDate, wedding } from '../lib/utils';
import { Blob, LivePicture } from './Decor';

export default memo(function Finale() {
  return (
    <>
      <section id="finale" aria-label="See you there">
        <div className="fin-frame">
          <LivePicture name={CONFIG.finale.img} alt={CONFIG.finale.alt} />
          <div className="fin-shade" />
          <div className="fin-over"><span className="script">See you there</span></div>
        </div>
        <div className="fin-top"><span className="eyebrow">And so it begins</span><span className="script">Forever, starting now</span></div>
        <p className="fin-bottom">{fullDate(wedding.start)}</p>
      </section>
      <footer>
        <Blob c="g" style={{ width: '30vw', height: '30vw', right: '-8vw', top: '-6vw' }} />
        <div className="foot-names"><span style={{ color: 'var(--ink)' }}>{CONFIG.groom}</span> <span>&amp;</span> <span style={{ color: 'var(--ink)' }}>{CONFIG.bride}</span></div>
        <p className="hashtag">{CONFIG.hashtag}</p>
        <p className="foot-small">With love and blessings from both our families.</p>
      </footer>
    </>
  );
});
