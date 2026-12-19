// v0.2 checks: attract/demo mode, QR code, reduced motion, per-zone platform patterns, titled screens.
// Every browser context is a fresh in-memory profile, so no real save data is read or written.
const { chromium } = require('playwright-core'); const { launchOptions } = require('./chrome-path.js'); const path = require('path'); const { execFileSync } = require('child_process');
const URL = require('url').pathToFileURL(path.resolve(__dirname, '../game/index.html')).href, OUT = path.resolve(__dirname, '../screenshots-review');
const logs = [], fails = []; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails.push(m); };
async function open(name, vp, opts, query) {
  const browser = await chromium.launch(launchOptions({ headless: true, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--use-gl=swiftshader'] }));
  const ctx = await browser.newContext(Object.assign({ viewport: vp }, opts || {})); const page = await ctx.newPage();
  page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') logs.push(name + ' ' + m.type() + ': ' + m.text()); });
  page.on('pageerror', e => logs.push(name + ' pageerror: ' + e.message));
  await page.goto(URL + (query || '')); await page.waitForFunction(() => window.SH && SH.debug.ready(), null, { timeout: 15000 }); await page.waitForTimeout(700);
  return { browser, page, ctx, shot: n => page.screenshot({ path: OUT + '/v02-' + name + '-' + n + '.png' }).then(() => OUT + '/v02-' + name + '-' + n + '.png') };
}
const cur = page => page.evaluate(() => SH.debug.cur());
function decodeQR(file) {
  return execFileSync('python3', ['-c', 'import cv2,sys\nim=cv2.imread(sys.argv[1]);d=cv2.QRCodeDetector();v,p,_=d.detectAndDecode(im)\nif not v:\n  for s in (0.5,0.75,1.5,2):\n    v,p,_=d.detectAndDecode(cv2.resize(im,None,fx=s,fy=s))\n    if v: break\nprint(v)', file]).toString().trim();
}
(async () => {
  // ---------- booth: title with QR panel, demo mode, attract cycle
  let { browser, page, shot } = await open('booth', { width: 1600, height: 900 });
  const f1 = await shot('01-title'); ok(decodeQR(f1) === 'https://arthur1134.github.io/test-4nrqgz4ne2/skyehop/', 'QR on the booth title screen decodes to the phone test link (' + decodeQR(f1) + ')');
  const before = await page.evaluate(() => JSON.stringify({ g: SH.store.settings.games, s: localStorage.getItem('skyClimber_v1_scores') }));
  await page.evaluate(() => { SH.input.last = performance.now() - 31000; }); await page.waitForTimeout(900);
  ok(await cur(page) === 'demo', 'idle 31 s on the title starts the demo (got ' + await cur(page) + ')');
  await page.waitForTimeout(7000);
  const d = await page.evaluate(() => { const G = SH.screens.demo.G; return { m: G.meters, st: G.state, flips: G.flips, bounces: G.bounces }; });
  ok(d.m > 150 && d.flips > 5, 'demo bot is climbing by itself: ' + JSON.stringify(d)); await shot('02-demo');
  await page.waitForTimeout(8000); const d2 = await page.evaluate(() => ({ cur: SH.debug.cur(), m: SH.screens.demo.G && SH.screens.demo.G.meters })); console.log('demo after 15s', JSON.stringify(d2)); await shot('03-demo-later');
  const after = await page.evaluate(() => JSON.stringify({ g: SH.store.settings.games, s: localStorage.getItem('skyClimber_v1_scores') }));
  ok(before === after, 'demo does not touch the saved scores or the games counter');
  await page.keyboard.press('Space'); await page.waitForTimeout(700); ok(await cur(page) === 'play', 'pressing a key during the demo starts a real game (got ' + await cur(page) + ')');
  ok(await page.evaluate(() => SH.session.G && SH.session.G.flips === 0 && SH.session.G.meters < 80 && SH.session.G !== SH.session.demoG), 'that real game starts fresh');
  await page.evaluate(() => { SH.go('title'); }); await page.waitForTimeout(700);
  await page.evaluate(() => { SH.input.last = performance.now() - 31000; }); await page.waitForTimeout(900);
  await page.mouse.click(800, 450); await page.waitForTimeout(700); ok(await cur(page) === 'play', 'a click during the demo starts a game');
  await page.evaluate(() => { SH.go('title'); }); await page.waitForTimeout(700);
  await page.evaluate(() => { SH.input.last = performance.now() - 31000; }); await page.waitForTimeout(900);
  await page.keyboard.press('Escape'); await page.waitForTimeout(700); ok(await cur(page) === 'title', 'Esc during the demo goes back to the title');
  // demo ends (bot dies) -> attract leaderboard -> title
  await page.evaluate(() => { SH.input.last = performance.now() - 31000; }); await page.waitForTimeout(900);
  await page.evaluate(() => { const G = SH.screens.demo.G; G.fx.shield = false; G.kill('fall'); }); await page.waitForTimeout(3000);
  ok(await cur(page) === 'board', 'when the demo run ends the attract leaderboard shows (got ' + await cur(page) + ')');
  await page.evaluate(() => { SH.input.last = performance.now() - 11000; }); await page.waitForTimeout(900); ok(await cur(page) === 'title', 'attract leaderboard returns to the title');
  // game over screen with QR panel
  await page.evaluate(() => { SH.go('play'); }); await page.waitForTimeout(900);
  await page.evaluate(() => { const G = SH.session.G; G.fx.shield = false; G.kill('fall'); }); await page.waitForFunction(() => SH.debug.cur() === 'over', null, { timeout: 8000 }); await page.waitForTimeout(1700);
  const f2 = await shot('04-gameover'); ok(decodeQR(f2) === 'https://arthur1134.github.io/test-4nrqgz4ne2/skyehop/', 'QR on the game-over screen decodes');
  // credits -> phone QR screen
  await page.evaluate(() => SH.go('credits')); await page.waitForTimeout(800); await shot('05-credits');
  await page.keyboard.press('Space'); await page.waitForTimeout(800); ok(await cur(page) === 'qr', 'credits button opens the QR screen');
  const f3 = await shot('06-qr-screen'); ok(decodeQR(f3) === 'https://arthur1134.github.io/test-4nrqgz4ne2/skyehop/', 'QR screen decodes');
  await browser.close();

  // ---------- reduced motion: toggle in the options menu, persists, effects off
  ({ browser, page, shot } = await open('reduce', { width: 1280, height: 800 }));
  ok(await page.evaluate(() => SH.store.settings.reduce) === false, 'reduced motion is off by default');
  await page.evaluate(() => { SH.go('options'); }); await page.waitForTimeout(800);
  for (let i = 0; i < 4; i++) await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Space'); await page.waitForTimeout(300);
  ok(await page.evaluate(() => SH.store.settings.reduce) === true, 'options toggle turns reduced motion on'); await shot('01-options');
  const saved = await page.evaluate(() => localStorage.getItem('skyClimber_v1_settings')); ok(/"reduce":true/.test(saved) && !Object.keys(JSON.parse(saved)).some(k => k.includes('.')), 'saved in skyClimber_v1_settings with no dotted keys');
  await page.reload(); await page.waitForFunction(() => window.SH && SH.debug.ready()); ok(await page.evaluate(() => SH.store.settings.reduce) === true, 'setting survives a reload');
  await page.waitForTimeout(600); await shot('02-title-reduced');
  await page.evaluate(() => SH.go('play')); await page.waitForTimeout(800);
  const rm = await page.evaluate(() => { const G = SH.session.G; G.fx.shield = false; G.kill('gull'); G.hero.y += 0; return { ts: G.timeScale, shake: G.shake }; });
  await page.waitForTimeout(100); const rm2 = await page.evaluate(() => ({ shake: SH.session.G.shake, flash: SH.session.G.flash }));
  ok(rm.ts === 1 && rm2.shake === 0 && rm2.flash === 0, 'reduced motion: no slow-mo, shake or flash on death ' + JSON.stringify([rm, rm2]));
  await page.evaluate(() => { SH.store.settings.reduce = false; SH.store.save(); }); await page.evaluate(() => SH.go('play')); await page.waitForTimeout(800);
  const nm = await page.evaluate(() => { const G = SH.session.G; G.fx.shield = false; G.kill('gull'); return { ts: G.timeScale, shake: G.shake }; });
  ok(nm.ts < 1 && nm.shake > 0, 'normal mode still has slow-mo and shake ' + JSON.stringify(nm));
  await browser.close();

  // ---------- phone portrait: title (no side panels) and QR screen via touch
  ({ browser, page, shot } = await open('phone', { width: 390, height: 844 }, { hasTouch: true, isMobile: true, deviceScaleFactor: 2 }));
  await shot('01-title');
  await page.evaluate(() => SH.go('credits')); await page.waitForTimeout(800); await shot('02-credits');
  const bt = await page.evaluate(() => { const r = SH.screens.credits.menu.rects[0], v = SH.view; return { x: (r.x + r.w / 2 + v.ox) * v.scale, y: (r.y + r.h / 2) * v.scale }; });
  await page.touchscreen.tap(bt.x, bt.y); await page.waitForTimeout(800); ok(await cur(page) === 'qr', 'tapping SCAN TO PLAY opens the QR screen on a phone');
  const f4 = await shot('03-qr'); ok(decodeQR(f4) === 'https://arthur1134.github.io/test-4nrqgz4ne2/skyehop/', 'phone QR screen decodes');
  await browser.close();

  // ---------- zone pattern screenshots (booth), seeded
  ({ browser, page, shot } = await open('zones', { width: 1280, height: 720 }, null, '?seed=2027&screen=play'));
  for (const [m, nm] of [[120, 'sunny'], [520, 'golden'], [1000, 'twilight'], [1500, 'strato'], [2100, 'space']]) {
    await page.evaluate((m) => { const G = SH.session.G; G.fx.shield = true; G.hero.y = -m * 10; G.hero.vy = -200; G.camY = G.hero.y - 540; G.platforms.forEach(p => { if (p.y > G.hero.y + 100) p.dead = true; }); }, m);
    await page.waitForTimeout(700);
    const pats = await page.evaluate(() => { const G = SH.session.G, c = {}; G.platforms.filter(p => p.y > G.camY && p.y < G.camY + 1280 && p.pat).forEach(p => c[p.pat] = (c[p.pat] || 0) + 1); return c; });
    console.log('zone', nm, 'patterns on screen', JSON.stringify(pats)); await shot('zone-' + nm);
  }
  await browser.close();
  console.log('console problems:', logs.length ? '\n' + logs.join('\n') : '(none)');
  ok(logs.length === 0, 'no console errors or warnings');
  console.log(fails.length ? 'FAILED: ' + fails.length : 'ALL PASSED'); process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error('CRASH', e); console.log(logs.join('\n')); process.exit(1); });
