# Duck Sanctuary: project guide

## What’s in the folder
- `docs/` is the whole game (the name is what GitHub Pages expects).
  - `index.html`: the page layout.
  - `css/styles.css`: colors, layout, animations.
  - `js/`: loaded in this order, sharing one set of variables:
    `art.js`, `state.js`, `ducks.js`, `ui.js`, `games.js`, `extras.js`, `online.js`, `main.js`.
- `stats/stats-script.gs`: the Google Sheets analytics receiver.
- `package.json`, `capacitor.config.json`: for the iPhone app.

## How it works
- `S` (state.js) is the saved game, stored in the browser under `duck-v1`.
- `tick` (ui.js) runs twice a second and adds pebbles for ducks that have arrived at a station.
- `plan` and `act` (ducks.js) decide who works, rests or plays, changing every 45 seconds.
- `draw` (ui.js) redraws the screen after a change.
- Buttons carry `data-a="name"`; main.js and its click handler act on that name.

## Common changes
| To change | Edit |
|---|---|
| Station names and earnings | `ST` in art.js |
| Duck species and prices | `SP`, `COST` in art.js |
| Upgrade price curve | `cost` in state.js |
| Game rewards and cooldowns | `GAMES` in games.js (last two numbers: pay, minutes) |
| Sanctuary tiers | `TIERS` in main.js |
| Analytics address | `STATS_URL` in main.js |

Keep the `duck-v1` key and existing `S` names, or players lose progress.

## Run it
Open `docs/index.html` in a browser.

## Put it on GitHub Pages
1. Upload the contents of this folder to your repository (drag the folders in so they keep their structure).
2. Settings → Pages → Deploy from a branch → `main`, folder `/docs`.
3. If your old single `index.html` is in the repository root, delete it. The address stays the same, so saves remain.

## Analytics
Sheet → Extensions → Apps Script → paste the stats script → Deploy as web app (Execute as: Me, access: Anyone). Paste the `/exec` address into `STATS_URL`. Tell players you collect anonymous stats.

## Art handoff
Ask for transparent PNGs or SVGs: ducks per species (walk, work, rest, swim), 4 stations, nest, mushroom, coop, silo, decorations, background, app icon (1024×1024).
Stations are swapped in `ST`; ducks in the `duck()` function.

## TestFlight (needs a Mac with Xcode and an Apple Developer account)
Check Capacitor’s environment setup page for the Node and Xcode versions, then in this folder:

    npm install @capacitor/core @capacitor/ios
    npm install -D @capacitor/cli
    npx cap add ios
    npx cap sync
    npx cap open ios

Change `appId` in capacitor.config.json first. In Xcode pick your team, then Product → Archive → Distribute to App Store Connect, and add testers under TestFlight.

Before release:
- Move saves to Capacitor Preferences, because iOS can clear web storage.
- Turn Star Shells into real in-app purchases, or keep them earned only.
- Add a privacy note covering analytics, and declare it in App Store Connect.
- App progress starts fresh; use Shop → Save backup to move a pond over.

## Going online (not switched on yet)
1. Create a Supabase project, run `server/schema.sql`, and enable anonymous sign-ins.
2. Replace the three functions in `Online` (online.js) with calls to it.
3. Pay like rewards, race results, codes and purchases from server functions, never the browser.
4. Sell Golden Eggs through Apple in-app purchase in the iOS app, and verify receipts on the server.
5. Add name moderation, reporting and a privacy policy before strangers can visit.
6. Remove the browser admin and promo codes before public release.
