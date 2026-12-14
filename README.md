# Gridiron Dynasty

A text-and-menus college football coaching sim inspired by Football Coach: College Dynasty and NCAA 14 / EA College Football. It runs as a single HTML page with no build step and no server: open `index.html` in any browser. Saves are kept in the browser's local storage, and you can export a save code.

## What's in it

- **Every FBS and FCS school** in real conferences, with real school names, finances and academic standing.
- **Career mode** as head coach, offensive coordinator or defensive coordinator, with archetypes, coach XP, skill trees, contracts, buyouts, an alma mater and job offers.
- **Recruiting** with real star counts from Rivals, 247 or ESPN. Prospects commit year-round: summer camps and official visits, in-season commitments and flips, an early signing period and February signing day. Also scouting, visits tied to home games, NIL offers, promises, pipelines, hometown heroes, momentum and auto-recruit.
- **105-man rosters**, five-in-five eligibility, a transfer portal, players who follow a coach who changes jobs, position changes, personalities, 0–99 attributes, development traits and playing-time development.
- **Game sim** calibrated to the modern game, with play calling, schemes, depth charts, weather, travel and injuries.
- **Seasons**: a 12-team College Football Playoff, the FCS playoff, named bowls, rankings, rivalries and rivalry trophies, and an out-of-conference scheduler with FCS money games.
- **Program management**: revenue sharing, NIL budgets, facility upgrades, media deals, conference realignment and invitations, and team culture (Brotherhood vs. Mercenary).
- **AI programs** play by the same rules: they manage their money, recruit with the same budget, and hire and fire coaches who level up and build coaching trees.
- **History**: stats, awards including the Heisman and separate FCS awards, the Hall of Fame, retired numbers, captains and records.

## Files

- `index.html`: the playable game (built file).
- `src/game.js`: all game logic and UI.
- `src/head.html`: page markup and CSS.
- `build.sh`: rebuilds `index.html` from `src/`.

## Hosting

To play it from a link with GitHub Pages: Settings → Pages → Deploy from branch → `main`, folder `/ (root)`.
