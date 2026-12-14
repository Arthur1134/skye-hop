# Skye Hop - "The Sky's The Limit"

A one-button vertical jumper made for the **Cloud9 x JetBrains "Sky's The Limit" Hackathon** (Category 3: Event Mini Game).
Made by Retrogamingdad.

You are **Skye**, a fluffy sky-climber who bounces up through the clouds by himself. You only get **one button**: turn around in mid-air.
Land in the middle of clouds for PERFECT combos, grab stars and power-ups, dodge storm gulls, and climb from the sunny sky all the way to outer space.

## Play it
Open `game/index.html` in any modern browser (works offline, no build step), or serve the folder:

    npx http-server game -p 8080

- Keyboard: SPACE / ENTER (rebindable in OPTIONS), P or ESC = pause, F = fullscreen, M = mute
- Mouse / touch: click or tap anywhere
- Gamepad: A = turn around, Start = pause, B = back, D-pad / stick = menus
- Booth mode (on by default): auto-returns to the title after the player walks away. After 30 s idle on the title, Skye plays by itself (demo), then the attract leaderboard shows. Any key or tap starts a real game.
- QR code on the title/game-over screens (wide screens) and under CREDITS to play on a phone: https://arthur1134.github.io/test-4nrqgz4ne2/skyehop/
- Options: reduced motion (no shake/flash/slow-mo, calmer title and background).

## Develop / test
    npm install              # only needed for the tests (playwright-core)
    npm run sim              # headless balance simulation using the real game code
    npm run e2e              # headless browser test + screenshots (needs Google Chrome; CHROME_PATH to override)
    npm run smoke            # touch, resize, booth idle timeouts
    npm run v02              # v0.2: demo mode, QR decode, reduced motion, per-zone screenshots (needs python3 + opencv for the QR decode)

## Docs
- GAME-DESIGN-DOC.md - design + hackathon rules summary
- AI-WORKFLOW-NOTES.md - how AI and JetBrains tools were used (for the AI-Powered Workflow Story bonus)
- ASSETS.md - every asset, its source and license

License: MIT (see LICENSE).
