import assert from 'node:assert/strict';
import { createServer, type RequestListener } from 'node:http';
import type { AddressInfo } from 'node:net';
import { test, type TestContext } from 'node:test';
import { page } from '../page.ts';
import { readGame } from '../readGame.ts';

const MANIFEST = {
  name: 'Mau & Mau',
  icons: [
    { src: '/icon-512.png', type: 'image/png' },
    { src: '/cards.svg', type: 'image/svg+xml' },
  ],
};

async function startGame(t: TestContext, listener: RequestListener): Promise<string> {
  const server = createServer(listener).listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  t.after(() => server.close());
  const { port } = server.address() as AddressInfo;
  return `http://127.0.0.1:${port}`;
}

/** Like many websites, it answers with its start page when a file is missing. */
const serve =
  (files: Record<string, string>): RequestListener =>
  ({ url = '' }, response) => {
    const type = url.endsWith('.svg') && url in files ? 'image/svg+xml' : 'text/html';
    response.writeHead(200, { 'content-type': type }).end(files[url] ?? '<!doctype html>');
  };

test('shows a game the way it presents itself', async (t) => {
  const address = await startGame(
    t,
    serve({ '/manifest.webmanifest': JSON.stringify(MANIFEST), '/cards.svg': '<svg/>' }),
  );
  const game = await readGame(address);
  const html = page([game]);

  assert.equal(game.icon, '<svg/>');
  assert.match(html, new RegExp(`<a href="${address}">`));
  assert.match(html, /Mau &amp; Mau/);
});

test('refuses a game that is not there', async (t) => {
  const down = await startGame(t, (_, response) => response.writeHead(502).end());
  const withoutIcon = await startGame(
    t,
    serve({ '/manifest.webmanifest': JSON.stringify(MANIFEST) }),
  );
  const withoutName = await startGame(
    t,
    serve({
      '/manifest.webmanifest': JSON.stringify({ ...MANIFEST, name: undefined }),
      '/cards.svg': '<svg/>',
    }),
  );

  for (const address of [down, withoutIcon, withoutName]) {
    await assert.rejects(readGame(address), { message: `${address} cannot be on the page.` });
  }
});
