import { useEffect, useRef } from 'react';
import { CONFIG } from '../config';
import { IMG, reduce } from '../lib/utils';

/* Full-screen picture viewer. `index` null = closed. */
export default function Lightbox({ index, onChange, onClose }) {
  const dlg = useRef(null), img = useRef(null);
  const n = CONFIG.gallery.length;
  const g = index == null ? null : CONFIG.gallery[index];

  useEffect(() => {
    const d = dlg.current;
    if (index != null && !d.open) d.showModal();
    if (index == null && d.open) d.close();
    if (index != null && !reduce && img.current) {
      img.current.animate([{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.2,.7,.2,1)' });
    }
  }, [index]);

  const step = d => onChange((index + d + n) % n);
  return (
    <dialog
      id="lightbox" ref={dlg} aria-label="Photo viewer"
      onClose={onClose}
      onClick={e => { if (e.target === dlg.current) onClose(); }}
      onKeyDown={e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); }}
    >
      {g && <img className="lb-img" ref={img} src={IMG(g.img, true)} alt={g.cap} />}
      <span className="lb-cap">{g?.cap}</span>
      <button className="lb-btn lb-close" type="button" aria-label="Close" onClick={onClose}>✕</button>
      <button className="lb-btn lb-prev" type="button" aria-label="Previous" onClick={() => step(-1)}>‹</button>
      <button className="lb-btn lb-next" type="button" aria-label="Next" onClick={() => step(1)}>›</button>
    </dialog>
  );
}
