import { memo } from 'react';
import { CONFIG } from '../config';
import { LivePicture, SplitTitle } from './Decor';

export default memo(function Moments({ onOpen }) {
  return (
    <section id="moments" aria-label="Moments">
      <div className="track" id="track">
        <div className="m-intro">
          <span className="eyebrow">Gallery</span>
          <SplitTitle parts={['Little ', { em: 'moments' }]} style={{ marginTop: 14 }} />
          <p>A few pages from our sketchbook. Tap any picture to see it up close.</p>
          <span className="hint eyebrow">Keep scrolling <i /></span>
        </div>
        {CONFIG.gallery.map((g, i) => (
          <figure className="m-item" key={i}>
            <button className="m-fig" type="button" onClick={() => onOpen(i)} aria-label={`View ${g.cap}`}>
              <LivePicture name={g.img} sketch />
            </button>
            <figcaption className="m-cap">{g.cap}<small>{g.sub}</small></figcaption>
          </figure>
        ))}
        <div className="m-end">…and a lifetime of pages still to fill.</div>
      </div>
    </section>
  );
});
