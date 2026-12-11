// The content model from the design plan. Every content file must match one of
// these shapes, so a turning point with two people or no sources fails the build.

export type ItemType = 'turning-point' | 'fact' | 'figure';

export type EraId = 'gold-mountain' | 'exclusion' | 'citizenship' | 'movement' | 'suspicion' | 'contested';

export interface Place { name: string; lat: number; lon: number }

export interface Source { title: string; url: string }

export interface Image {
  src: string;               // file in public/images/, e.g. "images/nast-1882.webp"
  alt: string;               // describes what the image shows
  credit: string;            // creator, publication, date
  rights: 'public-domain' | 'fair-use' | 'licensed';
  source: Source;
}

// the role a person plays in a turning point's People tab
export type PersonGroup = 'most-affected' | 'fought-back' | 'next-generation';

// one of the three representative Chinese Americans in a turning point
export interface Person {
  name: string;
  chineseName?: string;      // traditional characters, if known
  years: string;             // e.g. "1858–1898"
  role: string;
  affiliation?: string;      // party, organization or side (figures only; see Figure.person)
  motivation?: string;       // figures only
  summary?: string;          // Markdown: who they were and why they matter, one point per line (blank line between)
  learnMoreUrl?: string;     // external page about this person
  sources: [Source, ...Source[]];    // research on this person, at least one
  image?: Image;
  group?: PersonGroup;       // group, summary and learnMoreUrl are required on turning points, see TurningPoint.people
}

export interface MediaItem extends Image {
  title: string;
  year: number;
  caption: string;           // one sentence (Markdown): what it is, who made it, and what it shows
}

interface BaseItem {
  id: string;                // used in the URL: #/1882/exclusion-act
  type: ItemType;
  title: string;
  start: number;             // first year it appears on the map
  end: number;               // last year of the event (turning points) or last year shown (facts, figures)
  places: [Place, ...Place[]];   // the first place is where the marker goes
  sources: [Source, ...Source[]];   // every turning point, fact and figure needs at least one
}

export interface TurningPoint extends BaseItem {
  type: 'turning-point';
  era: EraId;
  politicalImpact: string;   // Markdown, shown in the Political Shaping tab
  whatHappenedUrl: string;   // external page for the "What happened ↗" link
  people: [                  // exactly three, in this order
    Person & { group: 'most-affected'; summary: string; learnMoreUrl: string },
    Person & { group: 'fought-back'; summary: string; learnMoreUrl: string },
    Person & { group: 'next-generation'; summary: string; learnMoreUrl: string },
  ];
  media: [MediaItem, ...MediaItem[]]; // at least one
}

export interface Fact extends BaseItem { type: 'fact'; body: string; image?: Image }

export interface Figure extends BaseItem {
  type: 'figure';
  person: Person & { affiliation: string; motivation: string };
  impact: string[];
  turningPoints: string[];   // ids of related turning points
}

export type MapItem = TurningPoint | Fact | Figure;

// bookmark tabs on the right edge of the overlay; 'politics' opens first
export type OverlayTab = 'politics' | 'people' | 'media';
export const DEFAULT_TAB: OverlayTab = 'politics';

export interface Era {
  id: EraId;
  name: string;
  start: number;
  end: number;               // use CURRENT_YEAR for the last era
  summary: string;
}
