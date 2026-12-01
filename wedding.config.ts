/* ------------------------------------------------------------------
   EDIT THIS FILE ONLY. Every screen of the invitation reads from here.
   Leave a value as '' if you do not have it yet: the website hides that
   part or shows "To be announced" instead of breaking.
------------------------------------------------------------------- */

export type CeremonyKey =
  | 'ganesh'
  | 'baraat'
  | 'mehendi'
  | 'sangeet'
  | 'haldi'
  | 'preparations'
  | 'brideEntry'
  | 'groomEntry'
  | 'varmala'
  | 'phere'
  | 'sindoor'
  | 'celebration'
  | 'bidai';

export type Ceremony = {
  /** false removes it from the film AND from the schedule */
  enabled: boolean;
  name: string;
  /** shown in the schedule; '' = this ceremony is film-only (no schedule row) */
  dateText: string;
  timeText: string;
  venue: string;
  /** "2026-12-10T19:00:00" local time. '' hides "Add to calendar" for it */
  iso: string;
  dressCode: string;
};

const ceremony = (name: string, enabled = true): Ceremony => ({
  enabled,
  name,
  dateText: '',
  timeText: '',
  venue: '',
  iso: '',
  dressCode: '',
});

export const wedding = {
  bride: 'Deepti',
  groom: 'Sudhanshu',
  brideFull: 'Deepti Rathore',
  groomFull: 'Sudhanshu Bhadoriya',
  brideFamily: 'Rathore',
  groomFamily: 'Bhadoriya',

  /** Main wedding day. dateText e.g. "Friday, 11 December 2026" */
  dateText: 'Friday, 11 December 2026',
  /** e.g. "2026-12-11T19:00:00". Drives the countdown and the calendar button */
  dateIso: '2026-12-11T19:00:00',

  venueName: 'Siddhi Vinayak Marriage Home',
  venueAddress: 'Devi Road',
  city: 'Mainpuri',
  /** Text searched in Google Maps for "Get directions", e.g. "Hotel Name, City" */
  mapsQuery: 'Siddhi Vinayak Marriage Home, Devi Road, Mainpuri',

  brideParents: 'Smt. Shashilata & Shri Shailendra Singh Rathore',
  groomParents: 'Smt. Rekha Bhadoriya & Late Shri Kishorpal Singh Bhadoriya',
  brideGrandparents: 'Late Smt. Sarla Devi & Shri Rajbahadur Singh Rathore',
  groomGrandparents: 'Late Smt. Pushpa Devi & Late Shri Rampal Singh Bhadoriya',
  /** Whose grandparents are in photos.grandparents: 'bride' | 'groom' | '' */
  grandparentsPhotoOf: '' as 'bride' | 'groom' | '',

  /** Number that receives RSVPs on WhatsApp: country code + number, digits only (91XXXXXXXXXX) */
  whatsapp: '',
  contacts: [] as { label: string; phone: string }[],
  rsvpBy: '',

  hashtag: '#DeeptiWedsSudhanshu',
  /** Public link of the deployed site, used in the WhatsApp share text. '' = use the current page address */
  siteUrl: '',
  /** WhatsApp share message. Lines for date, venue and festivities appear only when those values are filled in. */
  share: {
    greeting: 'Shri Ganeshay Namah',
    intro: 'We are delighted to invite you to the wedding celebrations in our family.',
    /** Day the functions begin, e.g. "19 November". '' leaves that line out. */
    festivitiesStart: '',
    linkLine: 'Our formal invitation, with every ceremony, timing and venue, may be viewed here:',
    closing: 'We would be honoured by your presence.',
    signoff: 'PADHARO SA',
  },

  /** Text of the printed invitation card, shown in Hindi on the details page. Set show:false to hide it. */
  card: {
    show: true,
    title: 'मंगल परिणय',
    opening: 'परमपिता परमेश्वर की असीम अनुकम्पा से हमारी सुपुत्री',
    bride: {
      name: 'सौ० कां० दीप्ती राठौर',
      lines: [
        'सुपौत्री :– स्व० श्रीमती सरला देवी एवं श्री राजबहादुर सिंह राठौर',
        'सुपुत्री :– श्रीमती शशीलता एवं श्री शैलेन्द्र सिंह राठौर',
        'निवासी :– उत्तरी छपट्टी, मैनपुरी (उ०प्र०)',
      ],
    },
    joiner: 'संग',
    groom: {
      name: 'चि० सुधान्सु',
      lines: [
        'सुपौत्र :– स्व० श्रीमती पुष्पा देवी एवं स्व० श्री रामपाल सिंह भदौरिया',
        'सुपुत्र :– श्रीमती रेखा भदौरिया एवं स्व० श्री किशोरपाल सिंह भदौरिया',
        'निवासी :– ग्राम पई, पो० चित्राहाट, जिला– आगरा (उ०प्र०)',
      ],
    },
    request: 'की पावन बेला पर पधारकर वर–कन्या को शुभाशीर्वाद प्रदान कर हमें अनुग्रहीत करें।',
    programme: [
      { name: 'प्रीतिभोज', when: 'शुक्रवार, 11 दिसम्बर 2026 · सायं 5 बजे' },
      { name: 'बारात आगमन', when: 'शुक्रवार, 11 दिसम्बर 2026 · सायं 7 बजे' },
      { name: 'सजल नयन', when: 'शनिवार, 12 दिसम्बर 2026 · प्रातः बेला' },
    ],
    venueTitle: 'कार्यस्थल',
    venue: 'सिद्धि विनायक मैरिज होम, देवी रोड, मैनपुरी',
    kidsTitle: 'बाल आकांक्षा',
    kidsVerse:
      'हे प्रिय डाली के कबूतर सन्देश मेरा पहुँचा देना, सोते हो तो जगा देना, रूठे हो तो मना लेना, अगर ये पूछे किसकी शादी है तो मेरी मौसी/बुआ का नाम बता देना......',
    kids: 'अभय, कृषव, शिवांश, अयांश, शिवांग, अनायका',
    hostsTitle: 'दर्शनाभिलाषी',
    hosts: ['अंशुल, अंकुर, विशाल', 'मयंक राठौर', 'एवं समस्त राठौर परिवार'],
    invitersTitle: 'विनीत',
    inviters: ['उमेश सिंह राठौर (एडवोकेट)', 'दिनेश सिंह राठौर'],
    note: 'कृपया इसी कार्ड को ही व्यक्तिगत बुलावे की मान्यता प्रदान करें।',
  },

  music: '/audio/song.m4a',

  photos: {
    bride: '/photos/bride.jpg',
    groom: '/photos/groom.jpg',
    /** One photo of the couple together. When set, it replaces the two separate bride/groom photos. */
    couple: '/photos/couple.jpg',
    grandparents: '/photos/grandparents.jpg',
    /** Both families together with the couple. Main photo of the family section. */
    parents: '/photos/parents.jpg',
    /** The couple with close family (brothers, sisters and their spouses). Shown between the parents photo and the couple photo. */
    coupleGroup: '/photos/couple-group.jpg',
    /** A blessing moment (elders blessing the couple). Fills the "celebration" scene in the film and sits under the parents photo on the details page. */
    blessing: '/photos/blessing.jpg',
    /** A real Baraat photo. When set, it replaces the illustrated Baraat scene in the film. */
    baraat: '/photos/baraat.jpg',
    /** A real photo for the bride's entry scene. When set, it replaces the illustrated scene. */
    brideEntry: '/photos/bride-entry.jpg',
    /** Real photos for these film scenes. When set, each replaces its illustrated scene; the captions stay the same. */
    haldi: '/photos/haldi.jpg',
    varmala: '/photos/varmala.jpg',
    groomEntry: '/photos/groom-entry.jpg',
    phere: '/photos/phere.jpg',
    sindoor: '/photos/sindoor.jpg',
    bidai: '/photos/bidai.jpg',
    /** A real Mehendi photo. When set, it replaces the illustrated Mehendi scene in the film. */
    mehndi: '/photos/mehndi.jpg',
    /** Extra photos for the gallery, e.g. ['/photos/g1.jpg', '/photos/g2.jpg'] */
    gallery: [] as string[],
  },

  messages: {
    opening1: 'Some stories are written in the stars.',
    opening2: 'Some journeys are destined by the heart.',
    invite:
      'With the blessings of our families, we invite you to celebrate the beautiful beginning of forever.',
    bidaiHindi:
      'जिस आँगन में बचपन की हँसी गूँजी, आज उसी आँगन से एक नई दुनिया की ओर विदाई है।',
    bidaiEnglish:
      'The home that gave her a thousand memories now blesses her with a thousand new dreams.',
    closing: 'Two Families. Two Journeys. One Beautiful Forever.',
    thanks:
      'Your presence and blessings will make our celebration complete.',
  },

  /** Set enabled:false on any ceremony your family does not hold. */
  ceremonies: {
    ganesh: ceremony('Ganesh Sthapana'),
    baraat: { ...ceremony('Baraat Aagman'), dateText: 'Friday, 11 December 2026', timeText: '7:00 PM', iso: '2026-12-11T19:00:00' },
    mehendi: ceremony('Mehendi'),
    sangeet: ceremony('Sangeet'),
    haldi: ceremony('Haldi'),
    preparations: ceremony('The Big Day'),
    brideEntry: ceremony("Bride's Entry"),
    groomEntry: ceremony("Groom's Entry"),
    varmala: ceremony('Varmala'),
    phere: ceremony('Saat Phere'),
    sindoor: ceremony('Sindoor & Mangalsutra'),
    celebration: { ...ceremony('Pritibhoj'), dateText: 'Friday, 11 December 2026', timeText: '5:00 PM', iso: '2026-12-11T17:00:00' },
    bidai: { ...ceremony('Bidai (Sajal Nayan)'), dateText: 'Saturday, 12 December 2026', timeText: 'Morning', iso: '' },
  } as Record<CeremonyKey, Ceremony>,
};

export type Wedding = typeof wedding;
