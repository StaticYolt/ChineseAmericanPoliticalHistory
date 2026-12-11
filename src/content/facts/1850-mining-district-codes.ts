import type { Fact } from '../../types';

export default {
  id: "mining-district-codes",
  type: 'fact',
  title: "Mining districts bar Chinese miners",
  start: 1850,
  end: 1855,
  places: [
    { name: "Gold country (Mother Lode), CA", lat: 38.03, lon: -120.4 },
  ],
  body: "During the Gold Rush, hundreds of California mining districts wrote their own mining codes, barring Chinese, Mexican and other immigrant miners from staking claims. Where codes weren't enough, white miners drove Chinese miners out by force, sometimes setting fire to their tents. (Shown in the gold country; the codes were local and spread across many districts.)",
  sources: [
    { title: "Chinese Americans and the Making of American History: Module 2: Chinese Immigration and Labor from the Gold Rush to the Golden Spike, 1849–1869, Foundations and Futures", url: "https://www.foundationsandfutures.org/chapter/chinese-americans-and-the-making-of-american-history/module-2-chinese-immigration-and-labor-from-the-gold-rush-to-the-golden-spike-1849-1869/" },
  ],
} satisfies Fact;
