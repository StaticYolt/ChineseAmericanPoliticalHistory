// TEMPLATE: copy this file into src/content/turning-points/, rename it
// (e.g. 1898-wong-kim-ark.ts) and fill it in. The site picks it up automatically.
// Files in src/templates/ are never shown on the site.
import type { TurningPoint } from '../types';

export default {
  id: 'change-me',                    // lowercase-with-dashes; used in the link #/1898/change-me
  type: 'turning-point',
  era: 'exclusion',                   // gold-mountain | exclusion | citizenship | movement | suspicion | contested
  title: 'Title of the turning point',
  start: 1898,                        // the year it appears on the map
  end: 1898,                          // last year of the event (same as start for a single moment)
  places: [
    // The first place is where the marker goes. Find coordinates on any map site (right-click → coordinates).
    { name: 'San Francisco, CA', lat: 37.7749, lon: -122.4194 },
  ],

  // Markdown works here: *italic*, **bold**, [links](https://...), blank lines for new paragraphs.
  politicalImpact: `
How this turning point shaped Chinese Americans politically. Blank lines start new paragraphs.
`,
  // The "What happened ↗" bookmark links here (e.g. the matching Foundations and Futures module).
  // Add the same page to `sources` at the bottom too.
  whatHappenedUrl: 'https://www.foundationsandfutures.org/chapter/chinese-americans-and-the-making-of-american-history/',

  // Exactly three representative Chinese Americans, in this order:
  // the person the law or politics targeted, the person who fought back, and the next generation.
  people: [
    {
      group: 'most-affected',
      name: 'Name',
      chineseName: '名字',            // optional: traditional characters
      years: '1870–1944',
      role: 'What they did',
      // Who they were and why they matter. Start with He/She (the card already shows the
      // name and years) and put each point in their life on its own line, with a blank line between.
      summary: '',
      learnMoreUrl: '',               // best page to read more about them; also add it to `sources`
      sources: [{ title: 'Source title', url: 'https://example.com' }],
      // image: { src: 'images/name.webp', alt: '...', credit: '...', rights: 'public-domain', source: { title: '...', url: '...' } },
    },
    {
      group: 'fought-back',
      name: 'Name',
      years: '',
      role: '',
      summary: '',
      learnMoreUrl: '',
      sources: [{ title: 'Source title', url: 'https://example.com' }],
    },
    {
      group: 'next-generation',
      name: 'Name',
      years: '',
      role: '',
      summary: '',
      learnMoreUrl: '',
      sources: [{ title: 'Source title', url: 'https://example.com' }],
    },
  ],

  // 1–3 portrayals of Chinese Americans by others at the time.
  media: [
    {
      title: 'Title of the cartoon, ad or headline',
      year: 1898,
      src: 'images/placeholder.svg',  // put the real file in public/images/
      alt: 'Describe what the image shows (no slurs)',
      credit: 'Creator, publication, date',
      rights: 'public-domain',        // public-domain | fair-use | licensed
      // One sentence, shown under the image, e.g.: An 1869 political cartoon in *Harper's Weekly* by Thomas Nast,
      // titled "Pacific Chivalry," illustrates anti-Chinese sentiment among white miners in California.
      caption: 'What it is, who made it, and what it shows.',
      source: { title: 'Where you found it', url: 'https://example.com' },
    },
  ],

  sources: [{ title: 'Source title', url: 'https://example.com' }],
} satisfies TurningPoint;
