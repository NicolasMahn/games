export interface Game {
  address: string;
  name: string;
  /** The SVG itself. */
  icon: string;
}

interface Manifest {
  name?: string;
  icons?: { src: string; type?: string }[];
}

/**
 * Asks the live game for its name and icon. So the page never links to a game that does not answer,
 * and never holds an outdated copy of what a game looks like.
 */
export async function readGame(address: string): Promise<Game> {
  try {
    const manifest = (await (await get('/manifest.webmanifest', address)).json()) as Manifest;
    const icon = manifest.icons?.find(({ type }) => type === 'image/svg+xml');
    if (!manifest.name || !icon) throw new Error('Its manifest needs a name and an SVG icon.');

    const picture = await get(icon.src, address);
    // Many websites answer with their start page when a file is missing.
    if (!picture.headers.get('content-type')?.startsWith('image/svg+xml')) {
      throw new Error(`${icon.src} is not an SVG.`);
    }
    return { address, name: manifest.name, icon: await picture.text() };
  } catch (cause) {
    throw new Error(`${address} cannot be on the page.`, { cause });
  }
}

async function get(path: string, address: string): Promise<Response> {
  const response = await fetch(new URL(path, address), { signal: AbortSignal.timeout(10_000) });
  if (!response.ok) throw new Error(`${path} answers with ${response.status}.`);
  return response;
}
