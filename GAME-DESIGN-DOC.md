# Skye Hop - Game Design Document (v0.2)

Working title was "Sky's The Limit Climber"; the game is now called **Skye Hop** (tagline: "The Sky's The Limit"). The mascot is **Skye**.
Made by Retrogamingdad (Arthur McConnell). Built for the Cloud9 x JetBrains "Sky's The Limit" Hackathon, **Category 3: Event Mini Game** (fans play it at a Cloud9 booth).

## 1. One-line pitch
A one-button vertical jumper you can learn in 10 seconds: Skye bounces up through the clouds on his own, you only choose when to turn around, and every run is a 1 to 2 minute climb from sunny sky to outer space with a booth-friendly arcade leaderboard.

## 2. Hackathon rules (read from the Devpost Overview, Official Rules and Resources pages on 2026-12-14)
| Topic | What the rules say | What it means for us |
|---|---|---|
| Dates | Submit by **Tue Jan 12, 2027, 11:00 AM PT** (registration since Nov 17, 2026). Judging Jan 27 - Feb 3. Winners ~Feb 8. | Project must be new or significantly updated after Nov 17: fine, it is brand new. |
| Categories | 1 VALORANT scouting tool, 2 League of Legends macro/draft tool, **3 Event Mini Game** ("use a JetBrains tool (Rider recommended) to build a mini game playable at a Cloud9 booth or event. Any data may be used; GRID data optional"). Plus a bonus prize **Best AI-Powered Workflow Story** ($1,000 + $100 gift card + JetBrains pack). | We enter Category 3 and also submit the bonus write-up. A project can win one category prize and one bonus. |
| Category 3 prizes | Best: $6,000 + $100 Cloud9 store gift card + JetBrains All Products Pack (1 yr) + GRID package + GDC ticket + GDC trip. Runner-up: $2,000 + gift card + JetBrains pack. | |
| Judging | Stage 1 pass/fail: "reasonably fits the theme and reasonably applies the required JetBrains tools". Stage 2, five EQUAL criteria: **Technological Implementation** (how thoroughly/skillfully JetBrains tools are used, non-trivial working implementation), **Design** (complete, coherent product experience), **Potential Impact** (credible case for a real audience), **Quality of the Idea** (creative, novel), **Presentation** (video shows it working end-to-end; clear pitch). The Devpost inspiration text says: "simple controls, quick gameplay, and a fun end-screen showing a score or result". | Booth-fit pitch = Potential Impact. Polished look + full flow = Design. Original mascot/idea = Idea. Good video = Presentation. JetBrains usage must be REAL and documented = Technological Implementation and Stage 1. |
| JetBrains requirement | Must use at least one JetBrains tool: a JetBrains IDE (IntelliJ IDEA, PyCharm, **WebStorm**, Rider, DataGrip), **JetBrains Air**, or the AI coding agent **Junie**. Each registrant gets 1 All Products Pack code + 1 AI Ultimate code (email within ~5 business days of registering). Proof: the text description must say which tools were used and what each did; committing the `.idea`, `.junie` or `.air` folders is encouraged as evidence. | **v0.1 was written on a headless Linux box WITHOUT any JetBrains tool, so it does not satisfy this yet.** Arthur must register, install WebStorm (best fit for plain JS/HTML5) and/or JetBrains Air/Junie on his PC, open this project, and do real work in it (v0.2+), then commit `.idea` / `.junie`. Never claim JetBrains use we did not do. |
| Submission items | (1) public code repo on GitHub/GitLab/Bitbucket with ALL source, assets and run instructions, plus an **open-source license file** visible in the repo's About section; (2) text description of features and which JetBrains tools did what; (3) working demo link if a website (or any judge-accessible build: itch.io page, download); (4) **demo video under 3 minutes, public on YouTube**, showing the project working on its device; (5) methodology write-up (short); (6) category; (7) optional bonus link (written doc, blog/social post, short video, or a file in the repo such as AI_SHOWCASE.md). | MIT license added. Need: public GitHub repo, hosted web demo (GitHub Pages or itch.io), YouTube video, write-ups. Free to play for judges until judging ends. |
| Video rules | Under 3 min, YouTube public, must not contain third-party trademarks or copyrighted music unless permitted. | Use only our synth music or music we own the rights to. No Cloud9 logos in our own video. |
| Eligibility | Age of majority in your country of residence (individuals, teams or organizations); not open to residents of sanctioned places (Brazil, Quebec, Russia, Cuba, Iran, North Korea, ...) or Sponsor/Judge/JetBrains/GRID employees and their families. US residents may be asked for a W-9 if they win. Winners are verified. | Arthur (US) is eligible. Nobody in his household works for Cloud9, JetBrains, GRID or Devpost (Arthur to confirm). |
| Branding / IP | Hackathon IP (logos, trademarks, designs...) belongs to Sponsor/Administrator; "unauthorized copying or use ... without express written consent is strictly prohibited". Submissions must be original and not infringe trademarks. Riot-inspired games must use original names/art/assets and follow Riot developer policies. The Sponsor/Devpost/JetBrains may use the entry to promote the hackathon. | **We use no Cloud9 or JetBrains logos or marks** in the game, art or video. We may name the hackathon in plain text. Our game is not based on any Riot title. |
| AI policy | **There is no ban on AI.** AI coding agents are encouraged (JetBrains Air with Junie, Codex or Claude); the bonus prize is literally for an AI workflow story. The sponsor may use "automated AI-driven analysis" when judging. Submission must be your original work, solely owned by you, not violating anyone's IP. | AI use is fine and is our bonus story, but it must be described honestly. See section 11 about AI-generated art ownership. |
| Misc | Language: English. Must be free for judges until judging ends. Multiple submissions allowed if substantially different. Must not have received funding/support from the sponsor. | OK. |

### Changes to the plan caused by the rules
1. **JetBrains tool is mandatory and must be shown.** The game was started outside JetBrains; Arthur needs to install/use WebStorm (or Air/Junie) on his PC and keep working in it. Plan: import this folder as a WebStorm project, do the v0.2 polish pass there (music, attract mode, bug fixes) using Junie / JetBrains Air, commit the `.idea` / `.junie` / `.air` folders, and document each use in AI-WORKFLOW-NOTES.md.
2. **Public repo + open-source license means every file in the repo must be redistributable.** Arthur's AudioHero/Humble sound-pack tracks probably cannot be published in an open repo. Plan: keep the synthesized music/SFX in the repo build (already done). Only add pack tracks if their license allows redistribution; otherwise keep them out of the repo and only use them in a private/itch build.
3. **Demo video <= 3 min on YouTube with no copyrighted music** -> record gameplay with our own synth music.
4. **A web demo link is needed** (GitHub Pages or itch.io HTML5). Publishing is a decision for Arthur; nothing has been published.
5. "Cloud9 booth" flavor: keep the vibe generic (esports/sky); no Cloud9 logo. Do not use the Cloud9 cloud logo.

## 3. Target players and booth flow
Strangers walking up to a big screen (landscape monitor/TV) with one big arcade button or a keyboard, or fans playing on a phone.
1. **Title screen** with attract mode: after 30 s idle it flips to the leaderboard for 10 s, then back.
2. Press the button: the run starts immediately (no menu fiddling).
3. Run lasts about 1 to 2 minutes (typical), shorter for first-timers.
4. **Game over card** with score, altitude, stars, perfects, best combo.
5. If the score makes the top 10: **arcade initials entry**. One-button friendly: each letter auto-cycles, press the button to lock it (3 presses), or type letters on a keyboard, or use up/down.
6. **Leaderboard** with the new score highlighted, then PLAY AGAIN.
7. **Booth auto-reset** (OPTIONS toggle, on by default): idle 22 s on game over / initials / 25 s on the leaderboard returns to the title; initials auto-submit as "SKY" for unfilled letters. Nothing ever waits for a staff member.

## 4. Core loop and rules
- The world is a tall column (logical 1280 high). On wide screens the column is centered (up to 780 wide) with "How to play" and "Top Skyhoppers" side panels; on phones the column fills the screen.
- Skye **bounces automatically** on every cloud and always moves sideways at a constant speed (320 to 380 px/s). He **bounces off the side walls**.
- The **only input** turns Skye around (reverses sideways direction), any time, in the air.
- Landing: Skye lands on a cloud when falling onto its top (clouds are one-way; you pass through them going up).
- **Falling below the bottom of the screen ends the run.**
- The camera only moves up. Score is altitude plus bonuses.

### Physics numbers (v0.1)
| Value | Setting |
|---|---|
| Gravity | 2300 px/s^2 (x0.95 in the stratosphere, x0.75 in outer space) |
| Bounce speed | 1300 px/s (+14 per combo step, max +8 steps) = about 367 px jump height, 1.13 s per bounce |
| Spring cloud | 1.5x bounce |
| Rocket | 1500 px/s upward for 1.9 s, invincible |
| Cloud gap | 145 to 255 px (ramps up with height), never above 280 px |
| Cloud width | 235 (easy) to 165 (hard) px |

## 5. Scoring
- Altitude: **10 points per meter** (10 px = 1 m).
- Star: **25**. Perfect landing (center of the cloud): **50 x combo** (combo capped at 10 for points). Gull smashed with the rocket: **150**.
- **x2 power-up** doubles everything earned while active.
- A normal landing resets the combo.
- Balance sim (see tests/balance-sim.js): a sloppy bot reaches about 1,000 m (score ~14k) in ~48 s, a decent bot ~1,800 m (score ~22k) in ~60 s, a very good bot lasts 3+ minutes. The seeded leaderboard (26,000 / 18,000 / 12,000 / 7,500 / 4,000) is tuned to those numbers.

## 6. Clouds, hazards and power-ups
| Thing | Behavior | Appears |
|---|---|---|
| Fluffy cloud | Normal bounce. | always |
| Moving cloud (wind streaks) | Slides left and right. | from 250 m |
| Pink/gold spring cloud | Big boing, shakes the screen. | from 60 m, ~6% |
| Gray storm cloud | Crumbles half a second after you land; never two in a row. | from 650 m |
| Storm gull | Flies across after a blinking "!" warning (1.4 s). Touching it ends the run (unless shielded/rocket). | from 650 m, every ~9 s down to ~5 s |
| Star | +25, pitch rises with the chain. | ~40% of clouds |
| Rocket | Blasts upward ~250 m, invincible, smashes gulls. | power-up |
| Shield | Pops to absorb one gull hit or save one fall (bounces you back up). | power-up |
| Star magnet | Pulls stars within ~420 px for 10 s. | power-up |
| x2 | Double points for 12 s. | power-up |
Power-ups appear roughly every 700+ px of height, never more often than that.

## 7. Zones (art and music progression)
| Zone | From | Look |
|---|---|---|
| Sunny Skies | 0 m | bright blue, painted clouds, floating islands |
| Golden Hour | 350 m | warm orange/pink sunset |
| Twilight | 800 m | purple and magenta clouds |
| Stratosphere | 1,300 m | deep blue, Earth's curve below, stars appear; gravity 0.95 |
| Outer Space | 1,900 m | nebula, moon, ringed planet; low gravity 0.75 |
Backgrounds crossfade across a 140 m band, with three parallax cloud layers, twinkling stars in the high zones, and a banner on entry. The music key rises with each zone and the drums come in from Golden Hour.

## 8. Controls
| Device | Controls |
|---|---|
| Keyboard | Turn around: SPACE (rebindable) and ENTER (rebindable). Pause: ESC (rebindable) or P. Menus: arrows/WASD + the action key. F = fullscreen, M = mute. In the options menu click a "Turn around" row, press a new key (ESC cancels; conflicts swap). RESET KEYS restores defaults. |
| Mouse / touch | Click or tap anywhere to turn around (pause button top right). Menu buttons are tappable. Full touch support, no scrolling or zooming. |
| Gamepad | A (also X/Y) = turn around, Start = pause, B = back, D-pad / left stick = menus. |

## 9. Screens
Title (sunburst, sparkles, drifting clouds, logo shine, passing storm gull; QR panel on wide screens), Demo (attract mode, see section 13), Play (HUD: score, altitude, stars, power-up timers with bars, combo, zone banner, pause button, "top score" line on the wall), Pause (resume, music/sound sliders, quit), Game Over, Initials, Leaderboard (top 10 in localStorage), Options (music, sound, booth auto-reset, screen shake, reduced motion, fullscreen, key rebinding, reset keys, clear leaderboard with confirm), How To Play, Credits ("Made by Retrogamingdad", plus a button to the Scan-to-play QR screen). The title screen and the icon both show the name "SKYE HOP".

## 10. Art, audio and tech
- **Art direction:** modern, polished, smooth 3D-cartoon / painterly look like Arthur's Bigfoot HTML5 games (glossy orange-gradient title, glossy buttons, painted backgrounds). NOT pixel art.
- **Parallax and juice:** 3 cloud parallax layers, squash and stretch, particles (puffs, sparks, rocket flames), screen shake (can be turned off), slow-mo on death, white flash, floating score text, combo pop.
- **Sound:** all SFX and music are synthesized live with WebAudio (no sample files); see ASSETS.md.
- **Tech:** plain JavaScript + Canvas 2D, no libraries, no build step, works offline from file:// . Fixed physics sub-stepping (max 1/90 s). Resolution independent (logical 1280 height, DPR up to 2). Saves: `skyClimber_v1_scores`, `skyClimber_v1_settings` in localStorage (no dots in keys).
- **Never used:** cassette tape or lighthouse/lantern themes. No ads in this build.

## 11. Risks and open questions
- **JetBrains proof** (see section 2) is the biggest risk. It is Stage 1 pass/fail.
- AI-generated art: the rules say the entry must be "solely owned" and original. The mascot and all art are original AI-generated images created for Arthur (no third-party characters). AI use is not banned, but it is a gray area legally; disclose it clearly in the write-ups.
- Music from Arthur's packs may not be redistributable in an open repo (section 2).
- Open-source license: v0.1 uses MIT as a placeholder; Arthur should confirm he is happy with MIT.
- Demo hosting and the YouTube video need Arthur's accounts and explicit approval before anything is published.

## 12. Roadmap
**v0.1 (done):** full flow (title, play, game over, initials, leaderboard, options, how to play, credits), touch, keyboard with rebinding, gamepad, booth auto-reset, synth audio, 5 zones, 4 power-ups, gulls, crumbling and spring clouds, tests.
**v0.2 (done 2026-12-14, see section 13):** attract-mode demo, QR code to play on a phone, per-zone platform patterns, reduced-motion option, title polish, key art, small music upgrade.
**v0.2.x / v0.3 candidates (do inside WebStorm / Air / Junie once they are really being used):** daily/session best on the side panel; tune with real players; more gull patterns; a real music pass if a CC0 track is found.
**v0.3:** polish video capture mode, final art pass, submission package (README, AI_SHOWCASE.md, demo hosting).

## 13. v0.2 additions (2026-12-14)
**Attract / demo mode (booth).** With booth auto-reset ON, after 30 s of nobody touching the title screen, Skye plays by itself: a small autopilot (src/bot.js, the same bot the balance simulation uses, skill 1.9) climbs a hand-picked seed with a shield so the run looks good. It is silent except for the menu music, shows a DEMO badge and a pulsing "TAP / PRESS SPACE / PRESS A TO PLAY!" bar, never saves a score and does not count as a game played. Any key, click, tap or pad button starts a real game; ESC/B goes back to the title. When the demo run ends (or after 38 s) the attract leaderboard shows for 10 s, then the title returns and the 30 s idle timer starts again.

**QR code.** A QR code for `https://arthur1134.github.io/test-4nrqgz4ne2/skyehop/` (the phone test copy) is drawn in a "PLAY ON YOUR PHONE / Scan with your camera" panel on the title and game-over screens when the window is wide enough for side panels (booth screens), and on its own full screen reachable from CREDITS ("SCAN TO PLAY ON YOUR PHONE"). The matrix is pre-computed by tools/make-qr.py (open-source segno library, error correction M, version 4) into src/qr-data.js, so the game needs no library. If the hosted link ever changes, rerun `python3 tools/make-qr.py <new-url>`. Tests decode the QR from real screenshots with OpenCV.

**Platform patterns per zone.** On top of the random clouds, set-pieces appear about every 4th platform after 40 m. Each is built to stay reachable (the balance sim checks every gap against the bounce height):
| Zone | Patterns |
|---|---|
| Sunny Skies | stairs, zigzag, column (rest stop with stars and sometimes a power-up) |
| Golden Hour | fork (two clouds per row, one is a spring), chain of moving clouds, spring tower, stairs |
| Twilight | crumble bridge, zigzag, spring tower, fork (spring or crumble) |
| Stratosphere | narrow path, moving chain, crumble bridge, spring tower |
| Outer Space | drift (wide moving clouds, long gaps for the low gravity), narrow path, fork (moving or crumbling), spring tower |
Clouds are also tinted per zone (warm gold, twilight purple, icy cyan, space teal) and glow in the two highest zones.

**Reduced motion.** New option "Reduced motion" (saved as `reduce` in `skyClimber_v1_settings`; the default follows the system "prefers-reduced-motion" setting). When on: no screen shake, no white flash, no slow-motion on death, no death spin, no speed lines, fewer particles, no cloud sway or strong parallax, no spring pulse, gentle title (small hop, no rotating rays, no logo shine or wobble, no passing gull) and calmer text pulses.

**Title and key art.** The title now has a rotating sunburst, rising sparkles, drifting side clouds, a glow behind Skye, a slow shine across the logo and an occasional storm gull flying past. New AI key art (Skye leaping off a cloud, matched to the sprite with a reference image) is saved in key-art/ (16:9 for the video thumbnail / Devpost, 9:16 for phones). The game itself does not load it, so the game folder stays small.

**Music.** Still 100% synthesized. Added a second chord section (every 4 bars) and short repeating lead phrases instead of a pure random walk so the tune is easier to remember.

**Balance (headless sim, 60 seeds each):** no input about 12 s, sloppy bot about 46 s, OK bot about 58 s, great bot about 130 s median. Same ballpark as v0.1.1 (50 s / 66 s), a little harder because of crumble bridges and narrow paths.
