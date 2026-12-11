import type { Fact } from '../../types';

export default {
  id: "bigler-asing",
  type: 'fact',
  title: "Governor Bigler's message and Norman Asing's reply",
  start: 1852,
  end: 1852,
  places: [
    { name: "San Francisco, CA", lat: 37.7941, lon: -122.4078 },
  ],
  body: "In 1852, the year about twenty thousand Chinese arrived for the Gold Rush, Governor John Bigler sent a special message to the California legislature calling for measures to \"check the tide of Asiatic immigration.\" He argued that racial and cultural differences meant the Chinese could never fit into American society. San Francisco business owner Norman Asing answered him in a petition printed in the *Daily Alta California*, using the Declaration of Independence to argue that Chinese immigrants belonged in America.",
  sources: [
    { title: "Norman Asing, Petition to California Governor John Bigler (1852), National Constitution Center", url: "https://constitutioncenter.org/the-constitution/historic-document-library/detail/norman-asing-petition-to-california-governor-john-bigler" },
    { title: "John Bigler, Wikipedia", url: "https://en.wikipedia.org/wiki/John_Bigler" },
  ],
} satisfies Fact;
