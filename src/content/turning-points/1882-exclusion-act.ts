import type { TurningPoint } from '../../types';

export default {
  id: "exclusion-act",
  type: 'turning-point',
  era: "exclusion",
  title: "Chinese Exclusion Act",
  start: 1882,
  end: 1882,
  places: [
    { name: "Washington, DC", lat: 38.9072, lon: -77.0369 },
  ],

  politicalImpact: `
The Chinese Exclusion Act led to one precedent where the federal government could bar a group by race and second that it could build an entire system of detention and interrogation to enforce that bar. This would affect Chinese Americans and immigrants for the next 60 years.

The Chinese exclusion act in 1882 passed by congress barred Chinese laborers from immigrating for ten years, and the Chinese already in the U.S. could not obtain citizenship. During the Gold Rush, keeping Chinese immigrants from citizenship was legal on the state level, but now it was federal law. The groups pushing for it were labor unions and political groups, such as the Workingmen's Party of California (formed 1877), whose main goal was ending Chinese labor competition. This is the same scapegoating from the Gold Rush on a national scale, since Chinese people made up only about 4 percent of the immigrant population, even in California.

Chinese immigrants had no way to stop the law from getting harsher partly because of their inability to vote. In 1892, the Geary Act renewed the law and increased enforcement, and that is where the second precedent comes in. After 1882, uniformed officials met arriving ships and detained all Chinese passengers for questioning. At Angel Island, over 70 percent of detainees were Chinese, and they had the longest confinements.

This system made Chinese Americans constantly prove their passion and skills to be able to stay in the US. Even legal status did not protect Chinese people from discrimination, as both new immigrants and native-born Chinese Americans faced suspicion and felt pressure to prove their patriotism. When the 1906 earthquake destroyed records, the paper son system came about where some Chinese immigrants falsely claimed U.S.-born status or claimed children born in China, who would then qualify for citizenship. Others fought in public, such as Wong Chin Foo, who founded the first association of Chinese American voters and the Chinese Equal Rights League, and testified before Congress against renewing exclusion.

During exclusion, Chinese Americans' political identity was consistently shown as barred, detained, interrogated, and forced to prove they belonged. These laws did not stop with the Chinese either, as they became a blueprint for later restrictions targeting other Asian groups and Latin American arrivals.
`,
  whatHappenedUrl: "https://www.foundationsandfutures.org/chapter/chinese-americans-and-the-making-of-american-history/module-4-living-in-the-era-of-chinese-exclusion/",

  people: [
    {
      group: 'most-affected',
      name: "Chae Chan Ping",
      years: "Dates unknown; in San Francisco 1875–1887",
      role: "San Francisco laborer stranded by the Scott Act (1888) after a visit to China, despite holding a return certificate",
      summary: `
He was a laborer who lived and worked in San Francisco for about twelve years.

In 1887 he visited China, carrying a government certificate that guaranteed his return. While he was away, Congress passed the Scott Act of 1888, which cancelled those certificates, and he was refused entry when his ship arrived.

He took his case to the Supreme Court, which ruled against him in 1889 and held that Congress had nearly unlimited power to exclude foreigners.

His case shows how exclusion could cut an ordinary worker off from his home overnight, and that ruling still shapes US immigration law.
`,
      learnMoreUrl: "https://www.ebsco.com/research-starters/law/chae-chan-ping-v-united-states",
      sources: [
        { title: "Chae Chan Ping v. United States, EBSCO", url: "https://www.ebsco.com/research-starters/law/chae-chan-ping-v-united-states" },
        { title: "Chae Chan Ping v. United States (1889), Immigration History", url: "https://immigrationhistory.org/item/chae-chan-ping-v-united-states-1889-aka-the-chinese-exclusion-case" },
      ],
    },
    {
      group: 'fought-back',
      name: "Wong Chin Foo",
      chineseName: "王清福",
      years: "1847–1898",
      role: "Journalist; founded *The Chinese American* (1883) and testified to Congress against renewing exclusion (1893)",
      summary: `
He was a journalist and lecturer who became a naturalized US citizen in 1874, before exclusion made that impossible.

In 1883 he started New York's first Chinese newspaper, *The Chinese American*, and is credited with coining the term "Chinese American."

He wrote "Why Am I a Heathen?" (1887), founded the first association of Chinese American voters and the Chinese Equal Rights League, and on January 26, 1893, testified before Congress against renewing exclusion.

He was one of the first to argue that Chinese Americans deserved the same rights as any other Americans.
`,
      learnMoreUrl: "https://www.mocanyc.org/collections/stories/wong-chin-foo/",
      sources: [
        { title: "Wong Chin Foo, Museum of Chinese in America", url: "https://www.mocanyc.org/collections/stories/wong-chin-foo/" },
        { title: "Chronology, The First Chinese American", url: "https://firstchineseamerican.com/chronology.htm" },
      ],
    },
    {
      group: 'next-generation',
      name: "Mamie Tape",
      years: "1876–1972",
      role: "US-born 8-year-old turned away from Spring Valley Primary School in 1884; her family won *Tape v. Hurley* (1885), but the city opened a segregated Chinese school instead",
      summary: `
She was born in San Francisco to Joseph and Mary Tape, which made her a US citizen.

In September 1884, when she was eight, the principal of Spring Valley Primary School refused to admit her because of her Chinese ancestry.

Her parents sued and won *Tape v. Hurley* (1885), but San Francisco responded by opening a separate Chinese Primary School, and Mamie and her brother Frank were its first students.

Her case shows that even US-born Chinese Americans were citizens on paper but still treated as foreigners.
`,
      learnMoreUrl: "https://apiabiography.sfsu.edu/mamie-tape",
      sources: [
        { title: "Mamie Tape, SF State APIA Biography", url: "https://apiabiography.sfsu.edu/mamie-tape" },
        { title: "Mary Tape, National Park Service", url: "https://www.nps.gov/people/mary-tape.htm" },
      ],
    },
  ],

  media: [
    {
      title: "Workingmen's Party of Guerneville cartoon",
      year: 1879,
      src: 'images/workingmens-party-cartoon-1879.webp',
      alt: "Cartoon headed \"The Chinese must go!\" in which a giant leg labeled \"W.P.C.\" for the Workingmen's Party of California kicks a caricatured Chinese man off the California coast and across the Pacific Ocean toward China, where a ship waits.",
      credit: "Workingmen's Party of Guerneville, California, 1879 (Sonoma County Library)",
      rights: "public-domain",
      caption: "An 1879 political cartoon from the Workingmen's Party of Guerneville, California, shows California kicking a Chinese man into the Pacific, illustrating the labor movement's push to drive Chinese workers out of the state.",
      source: { title: "Workingmen's Party of Guerneville, Foundations and Futures", url: "https://www.foundationsandfutures.org/chapter_resources/workingmans-party-of-guerneville/" },
    },
    {
      title: "Anti-Chinese riot in Seattle",
      year: 1886,
      src: 'images/seattle-anti-chinese-riot-1886.webp',
      alt: "Three-panel illustration of the 1886 anti-Chinese riot in Seattle. \"Packing Up\": Chinese residents' belongings are loaded onto a horse-drawn wagon outside Chinese shops and a laundry. \"On the Wharf\": Chinese residents with bundles crowd a dock beside the steamship Queen of the Pacific, watched by armed men. \"The Collision\": armed white men clash with a crowd, with Chinese men knocked to the ground among their bundles.",
      credit: "West Shore magazine, 1886",
      rights: "public-domain",
      caption: "An 1886 illustration in *West Shore* magazine, in three panels titled \"Packing Up,\" \"On the Wharf,\" and \"The Collision,\" depicts the anti-Chinese riot in Seattle, when mobs forced Chinese residents out of the city.",
      source: { title: "Anti-Chinese riots in Seattle, Foundations and Futures", url: "https://www.foundationsandfutures.org/chapter_resources/anti-chinese-riots-in-seattle/" },
    },
  ],

  sources: [
    { title: "Chinese Exclusion Act (1882), National Archives", url: "https://www.archives.gov/milestone-documents/chinese-exclusion-act" },
    { title: "Chinese Americans and the Making of American History: Module 4: Living in the Era of Chinese Exclusion, Foundations and Futures", url: "https://www.foundationsandfutures.org/chapter/chinese-americans-and-the-making-of-american-history/module-4-living-in-the-era-of-chinese-exclusion/" },
  ],
} satisfies TurningPoint;
