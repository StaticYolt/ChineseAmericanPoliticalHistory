import type { TurningPoint } from '../../types';

export default {
  id: "gold-rush",
  type: 'turning-point',
  era: "gold-mountain",
  title: "The California Gold Rush",
  start: 1848,
  end: 1855,
  places: [
    { name: "Coloma, CA", lat: 38.7999, lon: -120.8908 },
    { name: "San Francisco, CA", lat: 37.7941, lon: -122.4078 },
  ],

  politicalImpact: `
The Gold Rush set two precedents that would define Chinese American political life for nearly a century. A state could tax people by race, and a group that couldn't become citizens had no way to fight back through politics.

The clearest example of the former would be the Foreign Miners' Tax. In 1852, California charged three dollars a month to any miner who was not a US citizen. On paper, the law was about citizenship and not race, as only "free white persons" could become naturalized citizens at that time. There was no way for Chinese immigrants to become naturalized, so the tax fell on them no matter how long they stayed. For this tax, Chinese miners paid for 90 percent of its revenue, and this money would account for around a quarter of state revenue up to 1870. This is the ultimate taxation without representation as California relied on money from a group that had no vote and no say in how it was spent.

Because they didn't have representation, Chinese miners also became an easy target. White miners, many of them struggling and frustrated, saw Chinese workers as competition for gold and jobs. Many also treated them as a different kind of people entirely. Because mining camps discouraged women, Chinese men took on cooking, cleaning and sewing to earn wages. White miners took this as proof that Chinese men were weak and not "masculine." That hostility turned into rules and violence. Hundreds of mining districts adopted codes barring Chinese and other immigrant miners from establishing themselves. One direct example would be white miners sometimes setting fire to their tents in order to drive the Chinese men out. Politicians such as John Bigler fed the anger too when he urged Californians to "check this tide of Asiatic immigration," claiming the Chinese were incapable of becoming American.

The state then went further and took away Chinese immigrants' protection in court. In *People v. Hall* (1854), a white man convicted of murdering the Chinese miner Ling Sing had his conviction overturned. The California Supreme Court ruled that Chinese witnesses were deemed ineligible to testify against White defendants, citing prejudicial views on racial inferiority. After that, a Chinese person attacked by a white person often had no legal way to prove it.

Even when Chinese workers were essential, they were left out of the national story. By 1867, the Central Pacific Railroad employed twelve thousand Chinese workers. They dug tunnels through the Sierra Nevada at low wages, in conditions that killed somewhere between dozens and over a thousand of them. Yet when the transcontinental railroad was finished in 1869, Chinese workers were excluded from the famous Golden Spike photograph. In the first twenty years, Chinese Americans' political identity could be summarized as taxed, barred from citizenship, unprotected by the courts, and left out of the national picture. Those Gold Rush practices became the model for the federal Chinese Exclusion Act of 1882.
`,
  whatHappenedUrl: "https://www.foundationsandfutures.org/chapter/chinese-americans-and-the-making-of-american-history/module-2-chinese-immigration-and-labor-from-the-gold-rush-to-the-golden-spike-1849-1869/",

  people: [
    {
      group: 'most-affected',
      name: "Ling Sing",
      years: "?–1853",
      role: "Chinese miner from Guangdong; his white killer's conviction was overturned in *People v. Hall* (1854) because the witnesses were Chinese",
      summary: `
He was a Chinese miner from Guangdong who worked in Nevada County, California, during the Gold Rush.

In 1853 he was killed by George Hall, a white man, and three Chinese men testified at the trial that convicted Hall.

In 1854 the California Supreme Court overturned the conviction in *People v. Hall*, ruling that Chinese witnesses could not testify against white defendants.

His case shows how little legal protection Chinese miners had: the people who saw the crime were not allowed to speak in court.
`,
      learnMoreUrl: "https://apiabiography.sfsu.edu/ling-sing",
      sources: [
        { title: "Ling Sing, SF State APIA Biography", url: "https://apiabiography.sfsu.edu/ling-sing" },
        { title: "People v. Hall, Wikipedia", url: "https://en.wikipedia.org/wiki/People_v._Hall" },
      ],
    },
    {
      group: 'fought-back',
      name: "Norman Asing",
      years: "Dates unknown; active 1852",
      role: "San Francisco restaurant owner and community leader",
      summary: `
He was a San Francisco restaurant owner and community leader who described himself as a naturalized citizen.

In 1852, after Governor John Bigler called on California to "check this tide of Asiatic immigration" and claimed Chinese people could never become American, Asing answered him in an open letter that began, "I am a Chinaman, a republican, and a lover of free institutions." He used the Declaration of Independence and the Constitution to argue that immigrants had built the country.

It is one of the first public political statements by a Chinese American, though his letter also repeated the era's racist views of Black and Native Americans.
`,
      learnMoreUrl: "https://constitutioncenter.org/the-constitution/historic-document-library/detail/norman-asing-petition-to-california-governor-john-bigler",
      sources: [
        { title: "Norman Asing, Petition to California Governor John Bigler (1852), National Constitution Center", url: "https://constitutioncenter.org/the-constitution/historic-document-library/detail/norman-asing-petition-to-california-governor-john-bigler" },
        { title: "Norman Asing Challenges Chinese Immigration Restrictions, History Matters", url: "https://historymatters.gmu.edu/d/6561" },
      ],
    },
    {
      group: 'next-generation',
      name: "Ah Toy",
      chineseName: "亞彩",
      years: "1829–1928",
      role: "One of the first Chinese women in San Francisco; brothel owner who used the courts to protect her business until *People v. Hall* (1854) shut her out",
      summary: `
She came from Guangdong and arrived in San Francisco around 1849, one of the very first Chinese women in the city.

She worked as a sex worker and later ran her own brothels, and she often used the San Francisco courts to protect herself, once suing miners who paid her in brass filings instead of gold.

After *People v. Hall* in 1854, she could no longer take her complaints to court.

Her story shows how few Chinese women came during the Gold Rush, and how quickly even the few rights they had were taken away.
`,
      learnMoreUrl: "https://en.wikipedia.org/wiki/Ah_Toy",
      sources: [
        { title: "Ah Toy, Wikipedia", url: "https://en.wikipedia.org/wiki/Ah_Toy" },
        { title: "Chinese Immigrants and the Gold Rush, PBS American Experience", url: "https://www.pbs.org/wgbh/americanexperience/features/goldrush-chinese-immigrants" },
      ],
    },
  ],

  media: [
    {
      title: "Pacific Chivalry",
      year: 1869,
      src: 'images/1869-pacific-chivalry.jpg',
      alt: "Cartoon of a white miner in a hat labeled \"California\" pulling a Chinese man by his queue and raising a whip. A sign behind them reads \"Courts of justice closed to Chinese. Extra taxes to 'Yellowjack.'\"",
      credit: "Thomas Nast, Harper's Weekly, 1869",
      rights: "public-domain",
      caption: "An 1869 political cartoon in *Harper's Weekly* by Thomas Nast, titled \"Pacific Chivalry,\" illustrates anti-Chinese sentiment among white miners in California.",
      source: { title: "Pacific Chivalry, Calisphere", url: "https://calisphere.org/item/affe4e1934974a06de8034f7f2e42b90/" },
    },
  ],

  sources: [
    { title: "Chinese in the California gold rush, Wikipedia", url: "https://en.wikipedia.org/wiki/Chinese_in_the_California_gold_rush" },
    { title: "Searching for the Gold Mountain, Library of Congress", url: "https://www.loc.gov/classroom-materials/immigration/chinese/searching-for-the-gold-mountain/" },
    { title: "Norman Asing, Petition to California Governor John Bigler (1852), National Constitution Center", url: "https://constitutioncenter.org/the-constitution/historic-document-library/detail/norman-asing-petition-to-california-governor-john-bigler" },
    { title: "Chinese Americans and the Making of American History: Module 2: Chinese Immigration and Labor from the Gold Rush to the Golden Spike, 1849–1869, Foundations and Futures", url: "https://www.foundationsandfutures.org/chapter/chinese-americans-and-the-making-of-american-history/module-2-chinese-immigration-and-labor-from-the-gold-rush-to-the-golden-spike-1849-1869/" },
  ],
} satisfies TurningPoint;
