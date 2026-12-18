// Schools we've shot, for /schools. Every id here is carried over from the live page
// (ninja360.net/schools, 12/2026) except where marked.
//
// To add a video: append to VIDEOS (YouTube id, title, place). To add a tour: add to TOURS.
// NKC EEC: the building is at Gladstone, MO (North Kansas City Schools district; verified 12/18 against the district/state listings).
// Spainhower's place was blank on the live page; Marshall, MO is from the Marshall School
// District's own listing (Spainhower Primary, K-2). Tim: confirm that is the building you filmed.

export interface Tour {
  title: string;
  place: string;      // "City, ST"
  kind: string;       // badge text
  blurb: string;
  kuula?: string;     // Kuula collection id
  matterport?: string; // Matterport model id (the m= value in my.matterport.com/show/?m=...)
}

export const TOURS: Record<'nkc' | 'miege' | 'wolpers', Tour> = {
  nkc: {
    title: 'NKC Early Education Center',
    place: 'Gladstone, MO',
    kind: '360° tour',
    blurb: 'Open it and look around. Tap a spot to move from room to room, the way a parent would on a visit.',
    kuula: '7qhgl',
  },
  miege: {
    title: 'Bishop Miege High School',
    place: 'Roeland Park, KS',
    kind: 'Matterport 3D',
    blurb: 'A full 3D walkthrough. Drag to look around, click to step forward, and view the whole building as a dollhouse.',
    // TODO(Tim): the Bishop Miege Matterport model id. It was not on the live page and is not in Drive or Gmail.
    // Paste only the m= value, e.g. 'AbC123xyz'. The page shows a visible "link needed" box until this is filled.
    matterport: '',
  },
  wolpers: {
    title: 'MU Dorm: Wolpers Hall',
    place: 'Columbia, MO',
    kind: '360° tour',
    blurb: 'Residence-hall rooms and common spaces, so incoming students and parents can see where they will live.',
    kuula: '7cz0w',
  },
};

export interface Video {
  id: string;     // YouTube id
  title: string;
  place: string;
}

export const VIDEOS: Video[] = [
  { id: '8DvMYjNC21U', title: 'Sky View Over William Jewell College', place: 'Liberty, MO' },
  { id: '0AWe6tF-lkg', title: 'Nixa High School Stadium', place: 'Nixa, MO' },
  { id: 'Y_jqPnfiQuo', title: 'Marshall Intermediate: Grand Opening', place: 'Marshall, MO' },
  { id: 'WIPvwiAatEM', title: 'Marshall Intermediate: Drop-off', place: 'Marshall, MO' },
  { id: 'ttDP1DDXzC0', title: 'Spainhower Primary: Drop-off', place: 'Marshall, MO' },
];

export const kuulaSrc = (id: string) =>
  `https://kuula.co/share/collection/${id}?logo=1&info=0&fs=1&vr=0&sd=1&thumbs=3`;
export const matterportSrc = (id: string) => `https://my.matterport.com/show/?m=${id}`;
export const ytWatch = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const ytThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
