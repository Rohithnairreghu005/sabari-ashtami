import { memo } from 'react';
import { CONFIG } from '../config';

const LINKS = [['#story', 'Our Story', true], ['#events', 'Celebrations', true], ['#moments', 'Moments', true], ['#rsvp', 'RSVP', false]];

export default memo(function Nav({ goTo }) {
  const go = e => { e.preventDefault(); goTo(e.currentTarget.getAttribute('href')); };
  return (
    <nav className="nav" aria-label="Sections">
      <a href="#hero" className="mono" onClick={go}>{CONFIG.groom[0]}<span>&amp;</span>{CONFIG.bride[0]}</a>
      <ul>
        {LINKS.map(([href, label, hideM]) => (
          <li key={href} className={hideM ? 'hide-m' : undefined}><a className="l" href={href} onClick={go}>{label}</a></li>
        ))}
      </ul>
    </nav>
  );
});

export function MusicButton({ on, ready, onToggle }) {
  return (
    <button className={`music${on ? ' on' : ''}${ready ? ' ready' : ''}`} type="button" aria-pressed={on} onClick={onToggle}>
      <span className="bars" aria-hidden="true"><i /><i /><i /></span>
      <span className="music-label">{on ? 'Music on' : 'Music off'}</span>
    </button>
  );
}
