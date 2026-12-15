import { memo, useEffect, useRef, useState } from 'react';
import { CONFIG } from '../config';
import { splash } from '../lib/splash';
import { Blob, SplitTitle } from './Decor';

export default memo(function Rsvp() {
  const [attend, setAttend] = useState('yes');
  const [note, setNote] = useState('');
  const [done, setDone] = useState(null); // thank-you message once sent
  const thanks = useRef(null);

  useEffect(() => {
    if (!done || !thanks.current) return;
    const r = thanks.current.getBoundingClientRect();
    splash(r.left + 120, r.top + 40, 26);
  }, [done]);

  function submit(e) {
    e.preventDefault();
    const f = e.currentTarget, name = f.elements.name.value.trim();
    if (!name) { setNote('Please tell us your name.'); f.elements.name.focus(); return; }
    const yes = attend === 'yes';
    const evs = [...f.querySelectorAll('input[name=events]:checked')].map(c => c.value);
    const extra = f.elements.note.value.trim() ? '\nNote: ' + f.elements.note.value.trim() : '';
    const msg = yes
      ? `Hi ${CONFIG.groom} & ${CONFIG.bride}! ${name} here — joyfully accepting 🎉\nGuests: ${f.elements.guests.value}\nAttending: ${evs.join(', ') || '—'}${extra}`
      : `Hi ${CONFIG.groom} & ${CONFIG.bride}, ${name} here. Sadly I can't make it, but sending all my love!${extra}`;
    if (CONFIG.rsvpWhatsApp) window.open(`https://wa.me/${CONFIG.rsvpWhatsApp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    else if (CONFIG.rsvpEmail) location.href = `mailto:${CONFIG.rsvpEmail}?subject=${encodeURIComponent('RSVP — ' + name)}&body=${encodeURIComponent(msg)}`;
    setDone(yes ? `We can't wait to celebrate with you, ${name}.` : `We'll miss you, ${name} — thank you for the love.`);
  }

  return (
    <section id="rsvp" aria-label="RSVP">
      <Blob c="g" style={{ width: '36vw', height: '36vw', left: '-12vw', bottom: '-10vw' }} />
      <Blob c="o" style={{ width: '12vw', height: '12vw', right: '10vw', top: '12vh' }} />
      <div className="rsvp-wrap">
        <div className="rsvp-intro">
          <span className="eyebrow">Kindly respond</span>
          <SplitTitle parts={['Will you ', { em: 'join us?' }]} style={{ marginTop: 14 }} />
          <p>Your presence is the only gift we wish for. Let us know if you can make it so we can save you a seat (and a plate of payasam).</p>
          <p className="by">{CONFIG.rsvpBy}</p>
        </div>
        <div>
          {!done ? (
            <form className="form" id="rsvpForm" noValidate onSubmit={submit}>
              <div className="field">
                <label htmlFor="f-name">Your name</label>
                <input type="text" id="f-name" name="name" autoComplete="name" required />
              </div>
              <fieldset className="field">
                <legend>Will you attend?</legend>
                <div className="choices attend">
                  <label className="chip"><input type="radio" name="attend" value="yes" checked={attend === 'yes'} onChange={() => setAttend('yes')} /><span>Joyfully accept</span></label>
                  <label className="chip"><input type="radio" name="attend" value="no" checked={attend === 'no'} onChange={() => setAttend('no')} /><span>Regretfully decline</span></label>
                </div>
              </fieldset>
              {attend === 'yes' && (
                <>
                  <fieldset className="field">
                    <legend>Which celebrations?</legend>
                    <div className="choices">
                      {CONFIG.events.map(e => (
                        <label className="chip" key={e.id}><input type="checkbox" name="events" value={e.title} defaultChecked /><span>{e.title.replace(/^The /, '')}</span></label>
                      ))}
                    </div>
                  </fieldset>
                  <div className="field">
                    <label htmlFor="f-guests">Number of guests</label>
                    <select id="f-guests" name="guests" defaultValue="2">
                      {[1, 2, 3, 4, 5, 6].map(n => <option key={n}>{n}</option>)}
                    </select>
                  </div>
                </>
              )}
              <div className="field">
                <label htmlFor="f-note">A note for the couple</label>
                <textarea id="f-note" name="note" rows="3" />
              </div>
              <div><button className="btn fill" type="submit">Send RSVP</button></div>
              <p className="form-note">{note}</p>
            </form>
          ) : (
            <div className="thanks rise" role="status" ref={thanks} style={{ display: 'block' }}>
              <span className="script">Thank you!</span>
              <p>{done}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
});
