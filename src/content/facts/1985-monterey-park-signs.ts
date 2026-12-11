import type { Fact } from '../../types';

export default {
  id: "monterey-park-signs",
  type: 'fact',
  title: "Monterey Park's English-sign fight",
  start: 1985,
  end: 1987,
  places: [
    { name: "Monterey Park, CA", lat: 34.0625, lon: -118.1228 },
  ],
  body: "From the 1970s, middle-class Chinese and Taiwanese immigrants made Monterey Park, a Los Angeles suburb, one of the first Chinese American \"ethnoburbs,\" nicknamed \"Little Taipei.\" Some white and Latino residents pushed back. In 1985 the city council moved to require English on every business sign, a measure aimed at Chinese-language storefronts, and the city attorney eventually found the sign ordinance unconstitutional.",
  sources: [
    { title: "Chinese Americans and the Making of American History: Module 7: Chinese America Today, Foundations and Futures", url: "https://www.foundationsandfutures.org/chapter/chinese-americans-and-the-making-of-american-history/module-7-chinese-america-today/" },
    { title: "Monterey Park, California, Wikipedia", url: "https://en.wikipedia.org/wiki/Monterey_Park,_California" },
  ],
} satisfies Fact;
