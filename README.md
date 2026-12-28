<img src="assets/icon.svg" width="64" height="64" alt="">

# Games

The page that links to all my games, at [games.nicolas-mahn.de](https://games.nicolas-mahn.de), and the place for whatever concerns more than one of them. Each game lives in its own repository and ships itself. `src/games.ts` lists them.

## Add a game

1. Give it a repository of its own. A card game starts as a copy of the closest one there is: replace `src/game`, pick a dark felt colour no other game has, and draw the icon as cards on that felt. Rename the copy everywhere before its first deploy, or `deploy/` would overwrite the game it came from.
2. Put it live: its own container on the network `edge`, and one site file in [devops](https://github.com/NicolasMahn/devops), whose README says how.
3. Add its address to `src/games.ts`, commit, and run `npm run deploy`.

The page asks the game itself for the rest. For that, `/manifest.webmanifest` needs a `name` and an icon of the type `image/svg+xml` that fills its square. The page rounds the corners by 22 %, so an icon may already be round up to that.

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
