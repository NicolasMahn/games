import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { GAMES } from './games.ts';
import { iconFile, page } from './page.ts';
import { readGame } from './readGame.ts';

const FONT =
  '@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2';

const local = (path: string) => fileURLToPath(import.meta.resolve(path));
const dist = (file = '') => local(`../dist/${file}`);

const games = await Promise.all(GAMES.map(readGame));

await rm(dist(), { recursive: true, force: true });
await mkdir(dist());
await Promise.all([
  cp(local('../public'), dist(), { recursive: true }),
  cp(local('../assets/icon.svg'), dist('icon.svg')),
  cp(local('./theme.css'), dist('theme.css')),
  cp(local('./page.css'), dist('page.css')),
  cp(local(FONT), dist('font.woff2')),
  writeFile(dist('index.html'), page(games)),
  ...games.map((game) => writeFile(dist(iconFile(game)), game.icon)),
]);
