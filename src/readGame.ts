import type { Entry } from './games.ts';

export interface Game extends Entry {
  name: string;
  felt: string;
  /** The SVG itself. */
  icon: string;
}

interface Manifest {
  name?: string;
  background_color?: string;
  icons?: { src: string; type?: string }[];
}

/**
 * Asks the live game for its name, felt colour and icon. So the page never links to a game that does
 * not answer, and never holds an outdated copy of what a game looks like.
 */
export async function readGame(entry: Entry): Promise<Game> {
  try {
    const manifest = (await (await get('/manifest.webmanifest', entry)).json()) as Manifest;
    const { name, background_color: felt } = manifest;
    const icon = manifest.icons?.find(({ type }) => type === 'image/svg+xml');
    if (!name || !icon || !felt || !/^#[0-9a-f]{6}$/i.test(felt)) {
      throw new Error(
        'Its manifest needs a name, an SVG icon and a background_color like #123f3a.',
      );
    }
    return { ...entry, name, felt, icon: await (await get(icon.src, entry)).text() };
  } catch (cause) {
    throw new Error(`${entry.address} cannot be on the page.`, { cause });
  }
}

async function get(path: string, { address }: Entry): Promise<Response> {
  const response = await fetch(new URL(path, address), {
    // The games send whoever asks for a missing file to their start page.
    redirect: 'error',
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`${path} answers with ${response.status}.`);
  return response;
}
