import type { Figure } from '../../types';

export default {
  id: "judy-chu",
  type: 'figure',
  title: "Judy Chu",
  start: 2009,
  end: 2100, // still active: shows as "–today"
  places: [
    { name: "Monterey Park, CA", lat: 34.0625, lon: -118.1228 },
  ],
  person: {
    name: "Judy Chu",
    years: "Born 1953",
    role: "US Representative from California",
    affiliation: "Democratic Party; chair of the Congressional Asian Pacific American Caucus (2011–2025)",
    motivation: "An anti-immigrant, English-only movement in Monterey Park in the 1980s, including a push for English-only library books, made her run for the city council \"to bring people together to show that diversity was an important value for all of us\"",
    sources: [
      { title: "Full Biography, Congresswoman Judy Chu", url: "https://chu.house.gov/about/full-biography" },
      { title: "Representative Judy Chu, Spectrum News", url: "https://spectrumlocalnews.com/la-west/in-focus/2024/05/06/representative-judy-chu" },
    ],
  },
  impact: [
    "Became the first Chinese American woman elected to Congress in 2009",
    "Wrote the House resolution of regret for the Chinese Exclusion Act, passed in 2012",
    "Chaired the Congressional Asian Pacific American Caucus from 2011 to 2025",
  ],
  turningPoints: ["exclusion-act"],
  sources: [
    { title: "Full Biography, Congresswoman Judy Chu", url: "https://chu.house.gov/about/full-biography" },
    { title: "A past wrong corrected: Expressing regret for Chinese Exclusion Act of 1882, Northwest Asian Weekly", url: "https://nwasianweekly.com/2012/06/editorial-a-past-wrong-corrected-expressing-regret-for-chinese-exclusion-act-of-1882" },
  ],
} satisfies Figure;
