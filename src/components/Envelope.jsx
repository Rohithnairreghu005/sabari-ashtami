import { useEffect, useRef } from 'react';
import { CONFIG } from '../config';
import { Blob } from './Decor';

export default function Envelope({ onOpen }) {
  const seal = useRef(null);
  useEffect(() => { seal.current?.focus({ preventScroll: true }); }, []);
  return (
    <div id="envelope" role="dialog" aria-label="Wedding invitation">
      <div className="env-half env-top">
        <Blob c="g" style={{ width: '46vw', height: '46vw', left: '-14vw', top: '-18vw' }} />
        <Blob c="o" style={{ width: '22vw', height: '22vw', right: '6vw', top: '4vh' }} />
        <span className="eyebrow">You are cordially invited</span>
        <div className="env-names">{CONFIG.groom} <span>&amp;</span> <span style={{ color: 'var(--ink)' }}>{CONFIG.bride}</span></div>
      </div>
      <div className="env-half env-bottom">
        <Blob c="g" style={{ width: '40vw', height: '40vw', right: '-12vw', bottom: '-16vw' }} />
        <Blob c="m" style={{ width: '18vw', height: '18vw', left: '8vw', bottom: '6vh' }} />
        <p className="env-hint">Break the seal to open your invitation</p>
        <p className="env-sound eyebrow">♪ Best enjoyed with sound on</p>
      </div>
      <button className="seal" id="seal" ref={seal} onClick={onOpen} aria-label="Open the invitation">
        <span>{CONFIG.groom[0]}<small>&amp;</small>{CONFIG.bride[0]}</span>
      </button>
    </div>
  );
}
