# ASSETS.md - Skye Hop (working folder: cloud9-sky-climber)

Every asset in the game, where it came from and its license. Keep this file up to date whenever an asset changes.
Because the hackathon needs a PUBLIC, OPEN-SOURCE repo, only assets we are allowed to redistribute may live in the repo.

## Code
| File | Source | License |
|---|---|---|
| game/src/*.js, game/index.html | Written for this project (AI-assisted, see AI-WORKFLOW-NOTES.md). No third-party libraries (plain JS + Canvas 2D + WebAudio). | MIT (see LICENSE) |

## Images (all AI-generated, then processed with tools/process-art.py)
| File | Source | License / ownership |
|---|---|---|
| game/assets/img/hero-jump.png, hero-fall.png, hero-rocket.png | AI image generation (Grok Bot image tool) - original mascot "Skye"; raw files in art-src/hero_*.jpg; green background removed by tools/process-art.py | Generated for Arthur; original character, no third-party IP. Released under the repo license. Note: ownership of AI-generated art is a gray area, see GAME-DESIGN-DOC.md section 11. |
| game/assets/img/gull.png | AI image generation - original "storm gull" enemy (art-src/gull.jpg) | same as above |
| game/assets/img/cloud-white.png, cloud-storm.png, cloud-spring.png | AI image generation, green background removed (art-src/cloud_*.jpg) | same as above |
| game/assets/img/bg1.jpg ... bg5.jpg | AI image generation - painted sky zones (sunny, golden hour, twilight, stratosphere, space) (art-src/bg*.jpg) | same as above |
| game/icons/icon-*.png, apple-touch-icon.png | Composed by tools/make-icons.py from the images above + the title text in Lilita One | same as above |
| Stars, power-up icons, glows, sparks | Drawn in code (game/src/art.js) | MIT |

Prompt style used for every image: "polished modern 3D-rendered cartoon style like a premium mobile game, soft painterly lighting, rich saturated colors, smooth shapes (not pixel art)". No Cloud9, JetBrains, Riot or other third-party logos, names or characters were requested or used.

## Fonts
| File | Source URL | License |
|---|---|---|
| game/assets/fonts/LilitaOne-Regular.ttf | https://fonts.google.com/specimen/Lilita+One (Juan Montoreano) | SIL Open Font License 1.1 (https://openfontlicense.org) |

## Sound effects and music
| What | Source | License |
|---|---|---|
| All sound effects (flip, bounce, perfect, star, power-up, rocket, gull, crash, UI...) | Synthesized live with WebAudio oscillators and noise in game/src/audio.js. No sample files. | MIT (original code; effectively CC0) |
| Music (menu + game loop; key rises with each sky zone) | Generated live by the same synth (pad + arpeggio + bass + light drums + pentatonic lead). No sample files. | MIT (original code; effectively CC0) |

No downloaded CC0 music file was used in v0.1, because the synth music has no redistribution risk. Planned: Arthur may swap in tracks from his own packs from his own sound packs (Humble "Ultimate Game Audio Bundle"). IMPORTANT: check the bundle license first - tracks we are not allowed to redistribute must NOT be committed to the public repo (the build must still run without them). If a pack track is used, add a row here: file, pack name, license text/URL.

## Log of changes
- 2026-12-14 v0.1.0: first playable. All assets above created today.
- 2026-12-14 v0.1.1: no asset changes (popup text fix only).
