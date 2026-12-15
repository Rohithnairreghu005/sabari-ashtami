import { memo } from 'react';
import { CONFIG } from '../config';
import { Blob, InkWords } from './Decor';

const QUOTE = [
  'Between old arches and green leaves, between a sketch and a smile, we found ', { em: 'home' },
  ' in each other — and we would love for you to be there as we say ', { em: 'forever.' },
];

export default memo(function Quote() {
  return (
    <section id="quote">
      <Blob c="g" style={{ width: '34vw', height: '34vw', left: '-12vw', top: '10vh' }} />
      <Blob c="o" style={{ width: '14vw', height: '14vw', right: '8vw', bottom: '12vh' }} />
      <span className="eyebrow">A little note</span>
      <p className="quote-text" id="quoteText"><InkWords parts={QUOTE} /></p>
      <div className="quote-sign">— {CONFIG.groom} &amp; {CONFIG.bride}</div>
    </section>
  );
});
