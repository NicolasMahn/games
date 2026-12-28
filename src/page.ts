import type { Game } from './readGame.ts';

export const iconFile = (game: Game) => `${new URL(game.address).host.split('.')[0]}.svg`;

export const page = (games: Game[]) => `<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <meta name="theme-color" content="${games[0]?.felt}" />
    <meta name="description" content="Kartenspiele mit Freunden, jeder am eigenen Handy." />
    <title>Spiele</title>
    <link rel="icon" href="icon.svg" type="image/svg+xml" />
    <link rel="apple-touch-icon" href="apple-touch-icon.png" />
    <link rel="preload" href="font.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="stylesheet" href="theme.css" />
    <link rel="stylesheet" href="page.css" />
  </head>
  <body>
    <main>${games.map(tile).join('')}
    </main>
  </body>
</html>
`;

const tile = (game: Game) => `
      <a href="${escape(game.address)}" style="--felt: ${game.felt}">
        <img src="${iconFile(game)}" alt="" />
        <div>
          <strong>${escape(game.name)}</strong>
          <p>${escape(game.about)}</p>
          <p>${escape(game.players)}</p>
        </div>
      </a>`;

const escape = (text: string) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
