/* =====================================================================
   EDIT YOUR DETAILS HERE — everything on the page is built from this.
   Dates use ISO format with the Indian time-zone offset (+05:30).
   Pictures live in public/media/sm (phones, 720px) and public/media/lg
   (larger screens, 1024px) — refer to them here by file name only.
   ===================================================================== */
export const CONFIG = {
  groom: 'Sabari',
  bride: 'Ashtami',
  hashtag: '#SabariWedsAshtami',
  timeZone: 'Asia/Kolkata',
  rsvpBy: 'Kindly reply by 31 January 2027',
  // RSVP goes to WhatsApp if a number is set (country code, digits only, e.g. "919876543210"),
  // otherwise to email if set. Leave both empty to just show a thank-you.
  rsvpWhatsApp: '',
  rsvpEmail: '',
  // Starts when the seal is broken. Leave empty to use the built-in music-box tune.
  music: '/media/song.m4a',
  weddingIndex: 1, // which event the countdown + "save the date" uses

  hero: { img: 'together.jpg', alt: 'Watercolor illustration of Sabari and Ashtami standing back to back, smiling' },
  finale: { img: 'tree.jpg', alt: 'Watercolor illustration of Sabari sitting under a tree and Ashtami standing beside him, both laughing' },

  events: [
    {
      id: 'engagement',
      chapter: 'Chapter One',
      title: 'The Engagement',
      tag: 'a ring, a promise',
      note: 'An intimate ring ceremony with family and close friends — the very first page of our forever.',
      start: '2027-01-24T11:00:00+05:30',
      end: '2027-01-24T14:00:00+05:30',
      timeLabel: '11:00 AM onwards',
      venue: '[Engagement venue]',
      address: '[Street, City]',
      dress: 'Pastels & florals',
      image: 'hug.jpg',
      alt: 'Ashtami hugging Sabari as he leans on a wooden railing, both smiling',
    },
    {
      id: 'wedding',
      chapter: 'Chapter Two',
      title: 'The Wedding',
      tag: 'two hearts, one muhurtham',
      note: 'Join us as we tie the knot at the auspicious muhurtham, surrounded by the blessings of our elders. Lunch (sadya) to follow.',
      start: '2027-02-14T10:30:00+05:30',
      end: '2027-02-14T14:00:00+05:30',
      timeLabel: 'Muhurtham 10:30 – 11:15 AM',
      venue: '[Wedding venue]',
      address: '[Street, City]',
      dress: 'Traditional attire',
      image: 'kiss.jpg',
      alt: 'Sabari kissing Ashtami on the forehead as they embrace',
    },
    {
      id: 'reception',
      chapter: 'Chapter Three',
      title: 'The Reception',
      tag: 'music, dinner & dancing',
      note: 'An evening of music, good food and dancing as we celebrate as newlyweds. Bring your best moves.',
      start: '2027-02-14T18:30:00+05:30',
      end: '2027-02-14T22:30:00+05:30',
      timeLabel: '6:30 PM onwards',
      venue: '[Reception venue]',
      address: '[Street, City]',
      dress: 'Festive / Indo-western',
      image: 'together.jpg',
      alt: 'Sabari and Ashtami standing back to back in front of a sketched heritage building',
    },
  ],

  story: [
    { img: 'hug.jpg', title: 'The first hello', text: 'It began the way the best stories do — quietly. A conversation that ran longer than planned, a laugh that felt familiar, and the sense that something had just begun.' },
    { img: 'tree.jpg', title: 'Slow afternoons', text: 'Lazy afternoons under old trees, endless cups of chai and plans scribbled on the backs of napkins. Somewhere in the small moments, friendship turned into forever.' },
    { img: 'together.jpg', title: 'Side by side', text: 'Different in all the right ways — one loud, one calm; one planning, one dreaming. Back to back, we have always had each other covered.' },
    { img: 'kiss.jpg', title: 'The promise', text: 'And now, with the blessings of our families, we are making it official. We would love for you to be there as our next chapter begins.' },
  ],

  gallery: [
    { img: 'hug.jpg', cap: 'Laughter, always', sub: 'fig. i' },
    { img: 'kiss.jpg', cap: 'Forehead kisses', sub: 'fig. ii' },
    { img: 'tree.jpg', cap: 'Under our tree', sub: 'fig. iii' },
    { img: 'together.jpg', cap: 'Partners in crime', sub: 'fig. iv' },
  ],
};

/* Living-illustration settings per picture: where the breeze sways (masked to leaves only,
   never faces), an optional flutter area (e.g. a dress hem) and where the sunlight falls from. */
export const LIVE = {
  'together.jpg': {
    sun: '88% 4%',
    wind: 'linear-gradient(to bottom,#000 8%,transparent 14%),radial-gradient(ellipse 20% 32% at 100% 18%,#000 45%,transparent 100%)',
    flutter: 'radial-gradient(ellipse 22% 8% at 72% 80%,#000 35%,transparent 100%)',
  },
  'kiss.jpg': {
    sun: '80% 4%',
    wind: 'linear-gradient(to bottom,#000 7%,transparent 12%),radial-gradient(ellipse 16% 24% at 100% 16%,#000 45%,transparent 100%),radial-gradient(ellipse 14% 18% at 0% 80%,#000 40%,transparent 100%)',
  },
  'hug.jpg': {
    sun: '86% 6%',
    wind: 'linear-gradient(to bottom,#000 6%,transparent 11%),radial-gradient(ellipse 14% 22% at 100% 18%,#000 45%,transparent 100%)',
  },
  'tree.jpg': {
    sun: '62% 6%',
    wind: 'linear-gradient(to bottom,#000 10%,transparent 17%),radial-gradient(ellipse 24% 18% at 92% 15%,#000 45%,transparent 100%)',
  },
};
