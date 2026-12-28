/** What a game's page cannot tell somebody who has never heard of the game. */
export interface Entry {
  address: string;
  about: string;
  players: string;
}

/** Every game on the page, in this order. The rest of what it shows comes from the game itself. */
export const GAMES: Entry[] = [
  {
    address: 'https://kanaster.nicolas-mahn.de',
    about: 'Canasta nach Familienregeln',
    players: 'zu dritt, viert oder sechst',
  },
  {
    address: 'https://durak.nicolas-mahn.de',
    about: 'Angreifen, abwehren, notfalls schummeln',
    players: 'zu zweit bis zu sechst',
  },
  {
    address: 'https://shithead.nicolas-mahn.de',
    about: 'Wer zuletzt Karten hat, verliert',
    players: 'zu zweit bis zu sechst',
  },
];
