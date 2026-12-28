<img src="assets/icon.svg" width="64" height="64" alt="">

# Games

The page that links to all my games, at [games.nicolas-mahn.de](https://games.nicolas-mahn.de), and the place for whatever concerns more than one of them. Each game lives in its own repository and ships itself. `src/games.ts` lists them.

## Add a game

1. Give it a repository of its own. The three card games share one structure, so copy the one that is closest and replace `src/game`. Rename it everywhere before the first deploy, or `deploy/` would overwrite the game it came from. Pick a dark felt colour no other game has, and draw the icon as cards on that felt.
2. Put it live: its own container on the network `edge`, and one site file in [devops](https://github.com/NicolasMahn/devops), whose README says how.
3. Add its address to `src/games.ts`, with what kind of game it is and for how many, commit, and run `npm run deploy`.

The page asks the game itself for everything else. For that, `/manifest.webmanifest` needs:

- `name`
- `background_color`, the felt, as `#rrggbb`. The text on it is light.
- an icon of the type `image/svg+xml` whose background is the same colour, so that only the cards show

A game that does not answer, or lacks one of these, stops the build. A game that changes its look shows up here with the next deploy of this page.

## Working on it

```sh
npm install
npm run build      # asks the live games and writes dist/, open dist/index.html
npm run check      # types, lint, formatting
npm test           # reading a game, and refusing one that is not there
npm run deploy     # checks, builds, ships, and confirms the new version answers
```

The page is static and has no scripts. A small Caddy serves it, and its headers forbid everything that would come from another site.
