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
7. **v0.1.1 popup fix.** Floating popup text (for example "SAVED!") could be cut off at the left or right edge of the play column on wide screens. Popup text is now clamped so it always stays inside the play column. Checked with a new headless test (\`tests/popup.js\`) that puts "SAVED!" and "DOUBLE POINTS!" at the left and right walls on a booth screen and a phone screen; screenshots \`screenshots-review/popup-*.png\`. The earlier tests (\`e2e.js\`, \`t2.js\`, \`balance-sim.js\`) were rerun with no console errors.
8. **WebStorm installed** on Arthur's PC with winget (\`winget install --id JetBrains.WebStorm -e\`): WebStorm 2026.3.1 (build 263.8311.213) (default install location). It was NOT launched, signed in or activated, and the project has NOT been opened in it. So there is still no JetBrains usage to claim.
9. **Project copied to Arthur's PC** (game, docs, LICENSE, tests, tools, raw art). A local git repository was created there with a first commit. There is no remote and nothing was pushed. \`.idea\` is not in \`.gitignore\`, so it can be committed later as evidence.
10. **My Library Launcher:** added one new entry "Skye Hop" (cover and icon made from the titled icon). No Desktop shortcut, because the other HTML games do not have one.
11. **Phone tester list:** added Skye Hop to the local TesterLinks page and to the local checkout of the GitHub Pages repo, with a web test copy in \`test-4nrqgz4ne2/skyehop/\`. Committed locally only, not pushed.
12. **Asset library:** copied the generated art (raw generations, cut-out game assets, icons) to the Retro Gaming Dad asset library and added 30 rows to \`ASSET-INDEX.csv\` (BOM and CRLF kept, backup made first).

## JetBrains usage (MUST be filled in with real usage - currently NOTHING to claim)
- [ ] Arthur registers at https://cloud9.devpost.com/ and claims the JetBrains trial codes (email within ~5 business days).
- [x] Install WebStorm on Arthur's PC (done 2026-12-14 ~10:00 AM PT: WebStorm 2026.3.1). Not launched or activated yet.
- [ ] Arthur activates WebStorm (Devpost trial code, or the free non-commercial license if he is eligible).
- [ ] Open this folder as a WebStorm project; run the game and the tests from the IDE.
- [ ] Do real work in it (for example the v0.2 list in the design doc) using Junie / Air, and write here what each tool did, with dates and screenshots.
- [ ] Commit the `.idea`, `.junie` and/or `.air` folders to the repo as evidence.
- [ ] Turn this file into `AI_SHOWCASE.md` (or a blog post / short video) and link it as the bonus entry.
