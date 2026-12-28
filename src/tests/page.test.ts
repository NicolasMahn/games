import assert from 'node:assert/strict';
import { createServer, type RequestListener } from 'node:http';
import type { AddressInfo } from 'node:net';
import { test, type TestContext } from 'node:test';
import type { Entry } from '../games.ts';
import { page } from '../page.ts';
import { readGame } from '../readGame.ts';

const MANIFEST = {
  name: 'Mau & Mau',
  background_color: '#402050',
  icons: [
    { src: '/icon-512.png', type: 'image/png' },
    { src: '/cards.svg', type: 'image/svg+xml' },
  ],
};

async function startGame(t: TestContext, listener: RequestListener): Promise<Entry> {
  const server = createServer(listener).listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  t.after(() => server.close());
  const { port } = server.address() as AddressInfo;
  return { address: `http://127.0.0.1:${port}`, about: 'Karten loswerden', players: 'zu zweit' };
}

/** Like the real games, it answers with its start page instead of a missing file. */
const serve =
  (files: Record<string, string>): RequestListener =>
  ({ url = '' }, response) => {
    if (url === '/') response.end('<!doctype html>');
    else if (url in files) response.end(files[url]);
    else response.writeHead(302, { location: '/' }).end();
  };

test('shows a game the way it presents itself', async (t) => {
  const entry = await startGame(
    t,
    serve({ '/manifest.webmanifest': JSON.stringify(MANIFEST), '/cards.svg': '<svg/>' }),
  );
  const game = await readGame(entry);
  const html = page([game]);

  assert.equal(game.icon, '<svg/>');
  assert.match(html, new RegExp(`<a href="${entry.address}" style="--felt: #402050">`));
  assert.match(html, /Mau &amp; Mau/);
  assert.match(html, /Karten loswerden/);
});

test('refuses a game that is not there', async (t) => {
  const down = await startGame(t, (_, response) => response.writeHead(502).end());
  const withoutIcon = await startGame(
    t,
    serve({ '/manifest.webmanifest': JSON.stringify(MANIFEST) }),
  );
  const withoutColour = await startGame(
    t,
    serve({
      '/manifest.webmanifest': JSON.stringify({ ...MANIFEST, background_color: undefined }),
      '/cards.svg': '<svg/>',
    }),
  );

  for (const entry of [down, withoutIcon, withoutColour]) {
    await assert.rejects(readGame(entry), { message: `${entry.address} cannot be on the page.` });
  }
});
