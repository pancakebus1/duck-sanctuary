# Duck Sanctuary: project guide

## What’s in the folder
- `docs/` is the whole game (the name is what GitHub Pages expects).
  - `index.html`: the page layout.
  - `css/styles.css`: colors, layout, animations.
  - `js/`: loaded in this order, sharing one set of variables:
    `art.js`, `state.js`, `ducks.js`, `ui.js`, `games.js`, `extras.js`, `cloud.js`, `scenery.js`, `collection.js`, `backdrop.js`, `goals.js`, `hold.js`, `decor.js`, `artlooks.js`, `alerts.js`, `pond.js`, `polish.js`, `story.js`, `online.js`, `main.js`.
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
| Analytics address | `stats` in docs/config.js |

Keep the `duck-v1` key and existing `S` names, or players lose progress.

## Run it
Open `docs/index.html` in a browser.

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


## Update GitHub from Terminal (Mac)
First time only (replace YOURNAME):

    cd ~
    git clone https://github.com/YOURNAME/duck-sanctuary.git

Every update, after downloading the new zip:

    cd ~/duck-sanctuary
    git pull
    rm -rf /tmp/duck-new
    unzip -q ~/Downloads/duck-sanctuary.zip -d /tmp/duck-new
    cp -R /tmp/duck-new/duck-sanctuary/. .
    git add -A
    git status
    git commit -m "Update game"
    git push

- If Safari unzipped the download already, replace the unzip and cp lines with `cp -R ~/Downloads/duck-sanctuary/. .`
- A newer download may be named `duck-sanctuary (1).zip`; delete old ones first.
- If Git asks for a password, run `gh auth login` (GitHub CLI) once.
- Once only: `cp docs/config.example.js docs/config.js`, fill it in, then add, commit and push.
- Pages setting: branch `main`, folder `/docs`. Wait a few minutes, then reload with Cmd+Shift+R.

## Turn on accounts, leaderboard and visits (free Supabase project)
1. Create a project at supabase.com. Open SQL Editor, paste `server/schema.sql`, run it once.
2. Authentication → Sign In / Providers → Email: turn off “Confirm email” while testing.
3. Copy the project URL and the publishable (anon) key into `url` and `key` in docs/config.js. Never use the secret or service_role key.
4. Commit and push, then use Shop → Account.

Scores are reported by each player’s browser, so they can be faked. Add server checks before a public launch, plus name moderation and a privacy policy.
