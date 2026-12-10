/* =====================================================================
   WEDDING DETAILS — edit everything here. No design code needs to change.

   • Any value left as `null` shows an elegant "to be announced" placeholder.
   • `year` is deliberately null until confirmed. While it is null the
     countdown and "Save to calendar" show a graceful placeholder.
     Set it like:  year: 2027
   ===================================================================== */

export const wedding = {
  bride: 'Lakshita',
  groom: 'Shubham',
  monogram: 'L | S',

  year: 2027,

  // Text on the main invitation card.
  card: {
    shloka: ['वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।', 'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥'],
    blessingsIntro: 'With the heavenly blessings of',
    blessings: [
      // each elder couple is [first line, second line] or { lines, place } for a small place line underneath
      { lines: ['Late Mrs. Sarla Devi &', 'Late Mr. Damodar Lal Bhargava'], place: 'Behroj (Alwar)' },
      ['Late Mrs. Kusum &', 'Late Dr. Ramakant Bhargava'],
    ],
    host: 'Dr. Meenakshi Bhargava',
    hostSub: 'w/o Late Nirbhaya Kumar Bhargava',
    hostLine: ['requests the honor of your presence', 'at the wedding of her beloved daughter'],
    brideParents: [],
    groomParents: ['son of Mrs. Sudesh Sagar', 'and Mr. Praveen Sagar'],
    dateLine: '15th & 16th February 2027',
  },

  lagan: {
    id: 'lagan',
    month: 2,
    day: 12,
    title: 'Lagan',
    tagline: 'With the blessings of elders, the auspicious beginning in Jaipur.',
    schedule: [
      { label: 'Day & Date', value: 'Friday, 12th February 2027' },
      { label: 'Time', value: '6:00 PM' },
      { label: 'Dinner', value: '8:00 PM onwards' },
    ],
    startTime: '18:00',
    durationHours: 5,
    host: 'Dr. Meenakshi Bhargava',
    venue: 'Club house, Mangalam Aananda',
    address: 'Hajyawala Colony, Rampura Road, Sanganer, Jaipur, Rajasthan',
    mapsUrl: null,
    rsvp: {
      name: 'Adv. Hitanshu Bhargava',
      phones: ['9462602111', '9549132777'],
    },
  },

  events: [
    {
      id: 'ring',
      month: 2,          // February
      day: 15,
      title: 'Ring Ceremony & God Bharai',
      tagline: 'An evening of love, promises and beautiful beginnings.',
      // timings shown on the card, in order
      schedule: [
        { label: 'Time', value: '5:30 PM' },
        { label: 'Dinner', value: '8:00 PM onwards' },
      ],
      startTime: '17:30', // 24h 'HH:MM' for the calendar
      durationHours: 5,
      venue: 'SK Premium Park, World Square Mall',
      address: 'Main Grand Trunk Rd, Loni Industrial Area, Mohan Nagar, Sahibabad, Ghaziabad, Uttar Pradesh',
      mapsUrl: null,     // optional exact Google Maps link; otherwise venue + address is searched
    },
    {
      id: 'wedding',
      month: 2,
      day: 16,
      title: 'Wedding Ceremony',
      tagline: 'A celebration of love, traditions and a lifetime together.',
      schedule: [
        { label: 'Reception of Baraat', value: '5:00 PM' },
        { label: 'Panigrahan Sanskar', value: 'Godhuli Bela' },
        { label: 'Dinner', value: '8:00 PM onwards' },
        { label: 'Doli', value: '10:00 – 11:00 PM' },
      ],
      startTime: '17:00',
      durationHours: 6,
      venue: 'SK Premium Park, World Square Mall',
      address: 'Main Grand Trunk Rd, Loni Industrial Area, Mohan Nagar, Sahibabad, Ghaziabad, Uttar Pradesh',
      mapsUrl: null,
    },
  ],

  // Couple photos (files in /public/photos). Set any to null to hide it.
  photos: {
    portrait: 'photos/couple-portrait.jpg',
    garden: 'photos/couple-garden.jpg',
  },


  // "Judi Jodi" — starts when the guest taps "Open Invitation", plays once (no repeat).
  // The round button pauses/plays it. Set music: null to remove the song.
  music: {
    src: 'music.mp3',  // file in /public
    startAt: 45,       // seconds
  },

  share: {
    // Text sent with the WhatsApp share button (the page link is appended).
    message: "You're invited! 💍 Lakshita & Shubham — Ring Ceremony & God Bharai on 15 February and Wedding on 16 February. Open the invitation:",
  },

  // "With best compliments from" — each couple is [first name, second name].
  compliments: {
    intro: 'With best compliments from',
    sides: [
      {
        title: 'Paternal Side',
        couples: [
          ['Mrs Usha', 'Mr V.K. Bhargava'],
          ['Dr Sunita', 'Dr P.K. Bhargava'],
          ['Mrs Nagina', 'Mr Rajeev Bhargava'],
          ['Mrs Archana', 'Mr Vichitra Bhargava'],
          ['Mrs Renu', 'Mr Sanjay Bhargava'],
          ['Mrs Priyanka', 'Mr Sunny Bhargava'],
          ['Mrs Anshika', 'Mr Piyush Bhargava'],
          ['Mrs Neha', 'Mr Gaurav Bhargava'],
        ],
        others: [
          ['Pooja', 'Rajat', 'Dr Harsh', 'Sanchit', 'Sankalp'],
          ['Aayansh', 'Yuvaan', 'Yashvi'],
        ],
        footer: '& all Behroj Family',
      },
      {
        title: 'Maternal Side',
        couples: [
          ['Dr Sangeeta', 'Dr Suresh Bhargava'],
          ['Mrs Priti', 'Mr Pankaj Bhargava'],
          ['Mrs Nupur', 'Mr Raghav Bhargava'],
          ['Mrs Kanchan', 'Mr Raghu Devarakonda'],
        ],
        others: [],
      },
    ],
    rsvp: { name: 'Adv. Hitanshu Bhargava', phones: ['9549132777', '9462602111'] },
  },

  closing: {
    line: 'Your presence will make our celebration even more special.',
  },

  // Set false to hide the two little games section.
  games: true,
};
