import type { Game } from './readGame.ts';

export const iconFile = (game: Game) => `${new URL(game.address).host.split('.')[0]}.svg`;

export const page = (games: Game[]) => `<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <meta name="description" content="Kleine Spiele, allein oder mit Freunden." />
    <title>Spiele</title>
    <link rel="icon" href="icon.svg" type="image/svg+xml" />
    <link rel="apple-touch-icon" href="apple-touch-icon.png" />
    <link rel="preload" href="font.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="stylesheet" href="theme.css" />
    <link rel="stylesheet" href="page.css" />
  </head>
  <body>
    <main>${games.map(launcher).join('')}
    </main>
  </body>
</html>
`;

const launcher = (game: Game) => `
      <a href="${escape(game.address)}">
        <img src="${iconFile(game)}" alt="" />
        ${escape(game.name)}
      </a>`;

const escape = (text: string) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
