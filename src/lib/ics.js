import { CONFIG } from '../config';

/* Builds an .ics calendar file for one event and downloads it. */
export function downloadICS(e) {
  const t = d => new Date(d).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const x = s => String(s).replace(/([,;\\])/g, '\\$1');
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Sabari & Ashtami//Wedding//EN', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
    `UID:${e.id}@sabari-ashtami.wedding`, `DTSTAMP:${t(new Date())}`, `DTSTART:${t(e.start)}`, `DTEND:${t(e.end)}`,
    `SUMMARY:${x(e.title + ' · ' + CONFIG.groom + ' & ' + CONFIG.bride)}`,
    `LOCATION:${x(e.venue + ', ' + e.address)}`, `DESCRIPTION:${x(e.note)}`, 'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  a.download = `${CONFIG.groom}-${CONFIG.bride}-${e.id}.ics`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
