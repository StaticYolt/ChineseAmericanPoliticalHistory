import type { TurningPoint } from '../../types';

export default {
  id: "wwii-cold-war",
  type: 'turning-point',
  era: "citizenship",
  title: "World War II and the Cold War",
  start: 1943,
  end: 1956,
  places: [
    { name: "Washington, DC", lat: 38.9072, lon: -77.0369 },
  ],

  politicalImpact: `
World War II and the Cold War set two precedents that would define Chinese American political life into the 1960s. Chinese Americans could earn citizenship through loyalty to the country, and that citizenship could be questioned the moment America's relationship with China changed.

On December 17, 1943, President Franklin D. Roosevelt signed the repeal bill, and Chinese immigrants became eligible for naturalized citizenship. During the war, the US-China alliance made Chinese Americans seem like friends rather than enemies, and they proved it through service. More than 12,000 Chinese Americans served in the US armed forces, about 22% of the Chinese adult male population at the time. On paper, the repeal bill was a huge change, but labor groups opposed repeal and Congress set an annual quota of only 105 Chinese immigrants. This was citizenship to placate foreign-policy rather than Chinese American being truly being treated equally.

The war did open the door for families as the War Brides Act of 1945 and its expanded 1946 version allowed more than 5,000 Chinese women to enter. The Chinese American birth rate also rose 287% from 1946 to 1947. For the first time, there would be a large Chinese American generation born on US soil as citizens.

That citizenship was tested as soon as China became an enemy. The 1949 Communist revolution, the 1950 Mao-Stalin alliance, and the Korean War (1950–1953) turned China into an enemy of the US. The FBI and INS placed Chinatowns under intense surveillance, and agents questioned adults and even children. Officials such as J. Edgar Hoover fed the fear too, when he labeled Chinese Americans "susceptible to recruitment" as spies. The press couldn’t escape these fears as Eugene Moy, editor of the *China Daily News*, was arrested in 1951 under the Trading with the Enemy Act of 1917.

The government then turned the paper son system against the community. Through the Confession Program, people could confess their own illegal entry or that of relatives and acquaintances in exchange for a possible path to legal status. By the time it ended in 1966, nearly 14,000 Chinese Americans had submitted confessions, exposing at least 22,000 people. This can be contrasted with when at the same time, the media praised Chinese American families as "Americanized," stories that reassured white, middle-class readers while hiding the surveillance and raids. In this era, Chinese Americans' political identity could be summarized as citizens at last, but loyal only as long as China was a friend.
`,
  whatHappenedUrl: "https://www.foundationsandfutures.org/chapter/chinese-americans-and-the-making-of-american-history/module-6-world-war-ii-and-the-cold-war-to-1965/",

  people: [
    {
      group: 'most-affected',
      name: "Tsien Hsue-shen (Qian Xuesen)",
      chineseName: "錢學森",
      years: "1911–2009",
      role: "Caltech rocket scientist; stripped of his security clearance in 1950 without evidence, held under house arrest, and deported to China in 1955",
      summary: `
He came to the United States in 1935 on a scholarship, earned his PhD at Caltech in 1939, and helped found the Jet Propulsion Laboratory.

He worked for the US military during and after World War II and applied for US citizenship.

In 1950, after the Communist victory in China, the government revoked his security clearance over alleged Communist ties, without evidence, and kept him under house arrest and surveillance for five years.

In 1955 he was deported to China in an exchange for American prisoners of war from the Korean War, and he went on to lead China's missile program.

His case shows how quickly Chinese people in America went from allies to suspects.
`,
      learnMoreUrl: "https://en.wikipedia.org/wiki/Qian_Xuesen",
      sources: [
        { title: "Qian Xuesen, Wikipedia", url: "https://en.wikipedia.org/wiki/Qian_Xuesen" },
        { title: "Death of JPL co-founder, Caltech Library", url: "https://library.caltech.edu/blog/Death-of-JPL-co-founder" },
      ],
    },
    {
      group: 'fought-back',
      name: "Hazel Ying Lee",
      chineseName: "李月英",
      years: "1912–1944",
      role: "First Chinese American woman to fly for the US military (WASP); after she died in service, a Portland cemetery refused to bury her in its \"white\" section",
      summary: `
She was born in Portland, Oregon, to Chinese immigrant parents and worked as an elevator operator to pay for flying lessons.

She earned her pilot's license in 1932 and, during World War II, became the first Chinese American woman to fly for the US military as a Women Airforce Service Pilot.

She died after a runway collision in Great Falls, Montana, in November 1944, the last of 38 WASPs to die in service.

When her family went to bury her and her brother Victor, who was killed in France days later, the cemetery refused to bury them in its "white" section.

Her story shows that serving the country did not bring equal treatment.
`,
      learnMoreUrl: "https://www.nps.gov/articles/hazel-ying-lee.htm",
      sources: [
        { title: "Hazel Ying Lee, National Park Service", url: "https://www.nps.gov/articles/hazel-ying-lee.htm" },
        { title: "Women Airforce Service Pilot Hazel Ying Lee, National WWII Museum", url: "https://www.nationalww2museum.org/node/54729" },
      ],
    },
    {
      group: 'next-generation',
      name: "Leong Bick Ha",
      years: "1916–1948",
      role: "Chinese war bride of Army veteran Bak Teung Eng; died in immigration detention at 630 Sansome Street, San Francisco, which sparked public outrage",
      summary: `
She was from Taishan and married Army veteran Bak Teung Eng in 1932.

After the war-bride laws finally let Chinese wives join their husbands, she arrived in San Francisco on June 30, 1948, and was held in the immigration detention quarters at 630 Sansome Street while officials questioned her case.

After nearly three months in detention, she died by suicide there on September 21, 1948.

She was one of nearly 4,000 Chinese women detained in the building between 1946 and 1948, and her death caused public outrage over how Chinese war brides were treated.
`,
      learnMoreUrl: "https://www.smithsonianmag.com/history/federal-immigration-building-180963265/",
      sources: [
        { title: "The federal immigration building at 630 Sansome Street, Smithsonian Magazine", url: "https://www.smithsonianmag.com/history/federal-immigration-building-180963265/" },
        { title: "Legacy of Chinese Exclusion Act: Suicide of a Chinese War Bride, AsAmNews", url: "https://asamnews.com/2021/07/25/her-suicide-is-a-sad-legacy-to-the-chinese-exclusion-act-and-resulting-bachelors-society" },
      ],
    },
  ],

  media: [
    {
      title: "Madame Chiang Kai-shek addresses Congress",
      year: 1943,
      src: 'images/madame-chiang-congress-1943.webp',
      alt: "Black-and-white photo of Madame Chiang Kai-shek speaking into radio microphones at the rostrum of the House of Representatives, with a large American flag behind her and members of Congress seated below.",
      credit: "Photograph, February 18, 1943",
      rights: "fair-use",
      caption: "On February 18, 1943, Madame Chiang Kai-shek, wife of China's Nationalist leader, addresses the House of Representatives to encourage US-China military cooperation against Japan, at a time when the wartime alliance made Chinese people seem like friends rather than enemies.",
      source: { title: "Madame Chiang Kai-shek in the U.S., Foundations and Futures", url: "https://www.foundationsandfutures.org/chapter_resources/madame-chiang-kai-shek-in-the-u-s/" },
    },
    {
      title: "Chinese Press ad for repeal of exclusion",
      year: 1943,
      src: 'images/chinese-press-repeal-ad-1943.webp',
      alt: "Full-page newspaper ad headed \"For Justice, For Chinese, American Friendship\" with an image of clasped hands under the American and Chinese flags. It urges readers to \"Write, wire your Congressman today\" to support the repeal of the Chinese Exclusion Act, and lists supporting organizations and members of Congress to write to.",
      credit: "Chinese Press, September 10, 1943",
      rights: "fair-use",
      caption: "A September 10, 1943 advertisement in the *Chinese Press* asks readers to lobby their Congressional representatives to repeal the Chinese Exclusion Act, showing Chinese Americans using the press to push for their own rights.",
      source: { title: "Repeal of the Chinese Exclusion Act, Foundations and Futures", url: "https://www.foundationsandfutures.org/chapter_resources/repeal-of-the-chinese-exclusion-act/" },
    },
    {
      title: "Chinese immigrants questioned at Ellis Island",
      year: 1951,
      src: 'images/ellis-island-interrogation-1951.webp',
      alt: "Black-and-white photo of rows of Chinese men in coats and hats seated on benches in a tiled room at Ellis Island, while a uniformed officer stands reading from papers and another officer watches from the side.",
      credit: "Photograph, January 31, 1951",
      rights: "fair-use",
      caption: "A January 31, 1951 photograph shows US immigration officers at Ellis Island, New York, interrogating Chinese immigrants suspected of being Communists or deserted seamen, as Cold War suspicion turned toward Chinese Americans.",
      source: { title: "Chinese immigrants being questioned, Foundations and Futures", url: "https://www.foundationsandfutures.org/chapter_resources/chinese-immigrants-being-questioned/" },
    },
  ],

  sources: [
    { title: "Chinese Exclusion Repeal Act, Wikipedia", url: "https://en.wikipedia.org/wiki/Chinese_Exclusion_Repeal_Act" },
    { title: "McCarthy: Chinese Americans 'numbed with fear', PBS American Experience", url: "https://www.pbs.org/wgbh/americanexperience/features/mccarthy-numbed-with-fear-chinese-americans" },
    { title: "Chinese Americans and the Making of American History: Module 6: World War II and the Cold War to 1965, Foundations and Futures", url: "https://www.foundationsandfutures.org/chapter/chinese-americans-and-the-making-of-american-history/module-6-world-war-ii-and-the-cold-war-to-1965/" },
  ],
} satisfies TurningPoint;
