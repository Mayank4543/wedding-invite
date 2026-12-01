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
  dateText: '',
  /** e.g. "2026-12-11T19:00:00". Drives the countdown and the calendar button */
  dateIso: '',

  venueName: '',
  venueAddress: '',
  city: '',
  /** Text searched in Google Maps for "Get directions", e.g. "Hotel Name, City" */
  mapsQuery: '',

  brideParents: '',
  groomParents: '',
  brideGrandparents: '',
  groomGrandparents: '',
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
    baraat: ceremony('Baraat'),
    mehendi: ceremony('Mehendi'),
    sangeet: ceremony('Sangeet'),
    haldi: ceremony('Haldi'),
    preparations: ceremony('The Big Day'),
    brideEntry: ceremony("Bride's Entry"),
    groomEntry: ceremony("Groom's Entry"),
    varmala: ceremony('Varmala'),
    phere: ceremony('Saat Phere'),
    sindoor: ceremony('Sindoor & Mangalsutra'),
    celebration: ceremony('Reception & Blessings'),
    bidai: ceremony('Bidai'),
  } as Record<CeremonyKey, Ceremony>,
};

export type Wedding = typeof wedding;
