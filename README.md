# Skye Hop - "The Sky's The Limit"

![Skye Hop key art](key-art/skye-hop-keyart-1280x720.jpg)

**Skye Hop** is a one-button vertical jumper made for the **Cloud9 x JetBrains "Sky's The Limit" Hackathon** (Category 3: Event Mini Game). Made by Retrogamingdad (Arthur McConnell). Current version: **v0.2.2**.

You are **Skye**, a fluffy sky-climber who bounces up through the clouds by himself. You only get **one button**: turn around in mid-air. Land in the middle of clouds for PERFECT combos, grab stars and power-ups, dodge storm gulls, and climb from the sunny sky all the way to outer space.

## Play it now
- **In a browser (phone or desktop):** https://arthur1134.github.io/test-4nrqgz4ne2/skyehop/
- **From this repo:** open `game/index.html` in any modern browser. It works offline and needs no build step. Or serve the folder:

      npm start          # runs: npx http-server game -p 8080

## Made for an event booth
- **Quick to learn:** one button, explained on the title screen's HOW TO PLAY panel. A run usually lasts 1 to 2 minutes.
- **Booth layout:** on a wide screen the game sits in the middle, with HOW TO PLAY on the left and the live **TOP SKYHOPPERS** leaderboard and a "Play on your phone" QR code on the right.
- **Clean reset between players:** Game Over leads to initials entry and the leaderboard, then back to the title. If a player walks away, booth mode returns to the title by itself.
- **Attract mode:** after 14 seconds idle on the title, Skye plays a demo run by itself, then the leaderboard is shown. Any key or tap starts a real game.
- **Local leaderboard:** the top 10 scores are saved in the browser on that machine, so it works without Wi-Fi.
- **Phone play:** the QR code opens the game on a phone, where it fills the screen and is played by tapping.
- **Works offline:** no server, no network and no ads.

## Controls
| Action | Keyboard | Mouse / touch | Gamepad |
|---|---|---|---|
| Turn around | SPACE or ENTER (rebindable in OPTIONS) | Click or tap anywhere | A |
| Pause | P or ESC | Pause button | Start |
| Menus / initials | Arrow keys, SPACE / ENTER to choose | Tap | D-pad / stick, A |
| Back | ESC | Tap BACK / MENU | B |
| Fullscreen | F | | |
| Mute | M | Speaker button | |

Options also include music and sound volume, screen shake, booth mode and **reduced motion** (no shake, flash or slow-mo, and a calmer title and background).

## Features
- Five sky zones (sunny sky, Golden Hour, twilight, stratosphere, outer space), each with its own look, music key and platform patterns.
- Cloud types: normal, moving, spring, and storm (crumble) clouds that zap you if you bonk them from below or land on top.
- Power-ups: rocket, shield, star magnet and double points. Stars and PERFECT-bounce combos raise your score.
- Storm gulls that warn you before they fly across.
- Arcade-style initials entry, a top-10 local leaderboard, and a "New Top Score" end screen.
- All sound effects and music are synthesized in code (WebAudio), so there are no audio files.

## Screenshots
| Booth title screen | Gameplay | Game Over |
|---|---|---|
| ![Title](screenshots-review/v02-booth-01-title.png) | ![Play](screenshots-review/booth-03-play-9s.png) | ![Game over](screenshots-review/booth-08-gameover.png) |

| Leaderboard initials (v0.2.2) | Leaderboard | Phone |
|---|---|---|
| ![Initials](screenshots-review/booth-09-initials.png) | ![Leaderboard](screenshots-review/booth-10-leaderboard.png) | ![Phone](screenshots-review/phone-02-play.png) |

## Version history
- **v0.2.2** - The down arrow on the initials screen now sits fully below the letter box on a round touch pad, and both arrows are bigger with larger tap zones. Game Over shows the exact final score right away.
- **v0.2.1** - Attract demo starts after 14 seconds idle. Zone banners and power-up messages no longer overlap. Storm clouds show zap feedback. The QR link is easier to read. A shield pop gives a mercy bounce. Initials no longer auto-scroll. Phone-width screens get adjusted side-to-side speed. Score popups no longer stack.
- **v0.2.0** - Attract demo mode, QR code to play on a phone, platform patterns for each zone, reduced-motion option, title polish, key art and more music variety.
- **v0.1.x** - First playable version.

## Project layout
    game/            the game (plain HTML5 Canvas + JavaScript, no frameworks)
    game/src/        core, store, audio, input, art, ui, world, bot (attract demo), screens, main
    .idea/           JetBrains WebStorm project files
    tests/           headless balance simulation and browser tests (Playwright)
    tools/           scripts that made the icons, the QR data and the cut-out art
    art-src/         raw generated art before cut-out
    key-art/         key art (16:9 and 9:16)
    screenshots-review/  screenshots from the test runs

## Develop / test
    npm install              # only needed for the tests (playwright-core)
    npm run sim              # headless balance simulation using the real game code
    npm run e2e              # headless browser test + screenshots (needs Google Chrome; CHROME_PATH to override)
    npm run smoke            # touch, resize, booth idle timeouts
    npm run v02              # demo mode, QR decode, reduced motion, per-zone screenshots (needs python3 + opencv for the QR decode)

The browser tests use CHROME_PATH if it is set; otherwise they look for Google Chrome or Microsoft Edge (Windows, macOS) or Chrome/Chromium (Linux), and fall back to Playwright's default browser.

To open it in WebStorm: **File > Open** and choose this folder. `game/index.html` can be opened with WebStorm's built-in browser preview. The project was checked with WebStorm 2026.3.1 code inspections, and the inspection fixes are in commit 17398e5 (`game/src/main.js`, `game/src/ui.js`). `npm run sim` can be run from `package.json` in WebStorm's Run panel.

## Docs
- [GAME-DESIGN-DOC.md](GAME-DESIGN-DOC.md) - design and a summary of the hackathon rules
- [AI-WORKFLOW-NOTES.md](AI-WORKFLOW-NOTES.md) - how AI tools were used while building the game
- [ASSETS.md](ASSETS.md) - every asset, its source and its license

## Credits
Game design, code, art direction and audio: Retrogamingdad (Arthur McConnell), built with AI assistance. Font: Lilita One by Juan Montoreano (SIL Open Font License 1.1).

## License
MIT (c) 2026 Arthur McConnell (Retro Gaming Dad / "Retrogamingdad"). See [LICENSE](LICENSE).
