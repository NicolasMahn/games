<img src="assets/icon.svg" width="64" height="64" alt="">

# Games

The page that links to all my games, at [games.nicolas-mahn.de](https://games.nicolas-mahn.de), and the place for whatever concerns more than one of them. Each game lives in its own repository and ships itself. `src/games.ts` lists them.

## Add a game

1. Give it a repository of its own. A card game starts as a copy of the closest one there is: replace `src/game`, pick a dark felt colour no other game has, and draw the icon as cards on that felt. Rename the copy everywhere, also in `deploy/` and in the deploy job of its `ci.yml`.
2. Put it live: its own container on the network `edge`, and one site file in [devops](https://github.com/NicolasMahn/devops), whose README says how. Its `site-deploys/grant.sh` gives the game's CI a key for the server.
3. Its CI ends with a call to [`deploy.yml`](.github/workflows/deploy.yml) from this repository, so every merge goes live. Its pull requests call [`test-gap.yml`](.github/workflows/test-gap.yml), which comments the changed lines no test reached.
4. Add its address to `src/games.ts` and merge.

The page asks the game itself for the rest. For that, `/manifest.webmanifest` needs a `name` and an icon of the type `image/svg+xml` that fills its square. The page rounds the corners by 22 %, so an icon may already be round up to that.

A game that does not answer, or lacks one of these, stops the build. A game that changes its look shows up here with the next deploy of this page, which `gh workflow run CI` starts.

## Working on it

```sh
npm install
npm run build      # asks the live games and writes dist/, open dist/index.html
npm run check      # types, lint, formatting
npm test           # reading a game, and refusing one that is not there
```

Every merge to `main` goes live once its checks have passed. `gh workflow run CI --ref <branch>` puts a branch live to try it there, until the next merge.

The page is static and has no scripts. A small Caddy serves it, and its headers forbid everything that would come from another site.
