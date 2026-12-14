# AI-WORKFLOW-NOTES.md - how AI was used (running log for the "Best AI-Powered Workflow Story" bonus)

Rules for this bonus prize (from the Official Rules): judged on "how clearly and completely they show the team's use of JetBrains IDEs, AI Coding Agent Junie or JetBrains Air to build the Project". Provide a direct URL to a write-up, post, video, or a file in the public repo (e.g. `AI_SHOWCASE.md`).
**Honesty rule for this file:** only write what really happened. v0.1 was NOT built with a JetBrains tool (see section "JetBrains usage" at the bottom); that part must be filled in with real usage later.

## Who did what
- **Arthur McConnell (Retrogamingdad):** chose the hackathon, the game idea (a one-button sky climber), the modern (not pixel) look like his Bigfoot games, the rules he wants kept (touch, controller, rebindable keys, "Made by Retrogamingdad" credit, no ads in this build), and approves anything that gets published.
- **Grok Bot (AI agent running on a Linux box):** read the rules, designed the game, generated the art, wrote all the code, wrote the tests, ran them, and documented the work.

## Log
### 2026-12-14 - v0.1.0 (first playable)
1. **Rules research (AI web reading).** The agent fetched the Devpost overview, official rules and resources pages and extracted categories, judging criteria, JetBrains requirement, submission list, branding/IP and AI policy. Finding that changed the plan: a JetBrains tool is a pass/fail requirement and the repo must be public + open source, so music from private packs may not be committable. Result is in GAME-DESIGN-DOC.md section 2.
2. **Design.** The agent turned the one-line idea into physics numbers (bounce height 367 px, 1.13 s per bounce, side-to-side speed 320 px/s), cloud types, power-ups, zones and the booth flow.
3. **Art generation (AI image model).** Mascot "Skye" in three poses, a storm gull, three cloud platforms and five painted sky zones were generated with the same style prompt ("polished modern 3D-rendered cartoon style ... not pixel art"). Pose 2 and 3 used pose 1 as a reference image to keep the character consistent. Sprites were generated on a green screen and cut out with a small script (tools/process-art.py). A first title "key art" image was thrown away because its mascot did not match the sprite.
4. **Code (AI-written).** About 1,500 lines of plain JS split into core, store, audio, input, art, ui, world, screens and main. Audio is fully synthesized (no sample files).
5. **Headless testing (AI-driven).**
   - `tests/balance-sim.js` runs the real gameplay code in Node with bots of different skill. First numbers: a sloppy bot died after 28 s on average and an OK bot after 45 s, shorter than the 1-2 minute target. The agent widened clouds, shrank gaps, delayed crumbling clouds and gulls (650 m) and lengthened the gull warning; the sloppy bot now lasts ~48 s and the OK bot ~62 s.
   - `tests/e2e.js` drives Chrome (Playwright) through title -> play -> power-ups -> pause -> game over -> initials -> leaderboard -> options -> key rebinding -> how to play -> credits, with a keyboard, a mocked gamepad and a touch phone viewport, and saves screenshots to screenshots-review/. `tests/t2.js` checks touch taps, window resize, pause on blur, booth idle timeouts and audio start.
6. **Bugs the tests caught and the agent fixed:** script tags written with a stray backslash so nothing loaded; background drawn shifted on wide screens; ESC on menus was treated as "pause" instead of "back"; "You made the leaderboard!" text overlapped a button; a new player who did nothing died in 3 s (start cloud made much wider); typed initials flow; zone banner covered the hero.

## What a good video/case study can show (plan)
- The prompt -> rules summary -> design doc -> playable build in a single session, with the balance-sim numbers before/after tuning.
- The test harness catching real bugs.
- (Later) the same loop inside JetBrains tools: see below.


### 2026-12-14 (from 9:54 AM PT) - v0.1.1 and moving the project to Arthur's PC
Arthur said his PC was online and to get started. The AI agent did the following:
7. **v0.1.1 popup fix.** Floating popup text (for example "SAVED!") could be cut off at the left or right edge of the play column on wide screens. Popup text is now clamped so it always stays inside the play column. Checked with a new headless test (`tests/popup.js`) that puts "SAVED!" and "DOUBLE POINTS!" at the left and right walls on a booth screen and a phone screen; screenshots `screenshots-review/popup-*.png`. The earlier tests (`e2e.js`, `t2.js`, `balance-sim.js`) were rerun with no console errors.
8. **WebStorm installed** on Arthur's PC with winget (`winget install --id JetBrains.WebStorm -e`): WebStorm 2026.3.1 (build 263.8311.213) (default install location). It was NOT launched, signed in or activated, and the project has NOT been opened in it. So there is still no JetBrains usage to claim.
9. **Project copied to Arthur's PC** (game, docs, LICENSE, tests, tools, raw art). A local git repository was created there with a first commit. There is no remote and nothing was pushed. `.idea` is not in `.gitignore`, so it can be committed later as evidence.
10. **My Library Launcher:** added one new entry "Skye Hop" (cover and icon made from the titled icon). No Desktop shortcut, because the other HTML games do not have one.
11. **Phone tester list:** added Skye Hop to the local TesterLinks page and to the local checkout of the GitHub Pages repo, with a web test copy in `test-4nrqgz4ne2/skyehop/`. Committed locally only, not pushed.
12. **Asset library:** copied the generated art (raw generations, cut-out game assets, icons) to the Retro Gaming Dad asset library and added 30 rows to `ASSET-INDEX.csv` (BOM and CRLF kept, backup made first).

### 2026-12-14 (afternoon) - v0.2 (attract demo, QR, zone patterns, reduced motion)
Arthur reported that he activated WebStorm and opened the project folder in it, and the resulting `.idea` files (project settings only) were committed locally as 049a884. Then he asked for v0.2. **Honest note: the v0.2 code was NOT written in, with, or by any JetBrains tool.** The AI agent (Grok Bot) wrote and tested it on its own Linux box and then copied the files into the project folder that WebStorm has open. Nobody has used Junie, Air or WebStorm's AI features on this project yet.
13. **Reduced motion first.** Added a `reduce` setting (no dotted keys) and wired it into shake, flash, slow-mo, particles, parallax, cloud sway and the title animation.
14. **Platform patterns.** Rewrote the generator so each zone mixes in set-pieces (stairs, zigzag, fork, moving chain, spring tower, crumble bridge, narrow path, drift). `tests/balance-sim.js` now also checks that every pattern shows up in the zone it belongs to and that every gap is within the bounce height (9,404 gaps, 0 problems), and re-measured difficulty (OK bot about 58 s median, was about 66 s).
15. **Attract/demo mode.** The balance-sim bot was moved into the game as `src/bot.js` so the booth can show Skye playing by itself. Test: 31 s idle on the title starts the demo, the bot climbs by itself (about 450 m in 7 s), any key or click starts a real game, Esc returns, scores and the games counter are untouched.
16. **QR code.** The agent first checked what tools were on the box (segno and OpenCV), pre-computed the QR matrix with segno into `src/qr-data.js`, and verified by decoding it with OpenCV, both from the raw matrix and from real browser screenshots of the title, game-over, and phone QR screens (all decode to the phone test URL).
17. **Key art and title polish (AI image model).** Generated 16:9 and 9:16 key art using the Skye sprite as a reference image so the mascot matches (first try worked this time; v0.1's first attempt had been thrown away). Added sunburst, sparkles, logo shine, a passing gull and zone-tinted clouds in code.
18. **Music.** Still synthesized in code; added a second chord section and repeating lead phrases. No music files or sample packs were added (the repo will be public).
19. **Tests rerun:** `balance-sim.js`, `e2e.js`, `t2.js`, `popup.js` and the new `tests/v02.js` (about two dozen checks plus zone screenshots), all headless Chrome on the box in fresh in-memory profiles, so no real save data was touched. No console errors or warnings.
20. **Bugs found while testing v0.2 and fixed:** side-panel tips text overlapped on the title (spacing), credits text overflowed on a phone, the QR screen's link was clipped on a phone, and one test assumed a new game starts at less than 10 m (it is about 37 m after the first bounce).

## JetBrains usage (MUST be filled in with real usage - currently NOTHING to claim)
- [ ] Arthur registers at https://cloud9.devpost.com/ and claims the JetBrains trial codes (email within ~5 business days).
- [x] Install WebStorm on Arthur's PC (done 2026-12-14 ~10:00 AM PT: WebStorm 2026.3.1).
- [x] Arthur activated WebStorm (as he reported to the agent on 2026-12-14; the agent did not see the sign-in or the license type).
- [x] Project folder opened in WebStorm by Arthur (reported 2026-12-14); the `.idea` files were committed locally as 049a884. This is only evidence that the IDE opened the project, not evidence of AI-tool use.
- [ ] Run the game and the tests from the IDE (not done yet).
- [ ] Do real work in it (for example the v0.2 list in the design doc) using Junie / Air, and write here what each tool did, with dates and screenshots.
- [x] `.idea` committed (049a884). [ ] `.junie` / `.air` folders: none exist yet.
- [ ] Turn this file into `AI_SHOWCASE.md` (or a blog post / short video) and link it as the bonus entry.
