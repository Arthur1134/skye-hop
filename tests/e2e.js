
const { chromium } = require('playwright-core'); const { launchOptions } = require('./chrome-path.js');
const path = require('path');
const URL = require('url').pathToFileURL(path.resolve(__dirname, '../game/index.html')).href;
const OUT = path.resolve(__dirname, '../screenshots-review');
const logs = [];
function botScript() {
  window.__bot = setInterval(() => {
    const G = SH.session.G; if (!G || G.state !== 'play' || SH.debug.cur() !== 'play') return;
    const h = G.hero; let tgt = null, best = 1e9;
    for (const p of G.platforms) { if (p.dead) continue; const dy = p.y - h.y;
      if (h.vy > 0) { if (dy > 0 && dy < best) { best = dy; tgt = p; } } else { if (dy < 0 && -dy < best && -dy > 40) { best = -dy; tgt = p; } } }
    if (tgt && (tgt.x - h.x + (Math.random() - 0.5) * 100) * h.dir < -18) window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Space', key: ' ' })) , window.dispatchEvent(new KeyboardEvent('keyup', { code: 'Space' }));
  }, 90);
}
async function run(name, vp, opts) {
  const browser = await chromium.launch(launchOptions({ headless: true, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--use-gl=swiftshader'] }));
  const ctx = await browser.newContext(Object.assign({ viewport: vp }, opts || {}));
  const page = await ctx.newPage();
  page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') logs.push(name + ' ' + m.type() + ': ' + m.text()); });
  page.on('pageerror', e => logs.push(name + ' pageerror: ' + e.message));
  await page.goto(URL);
  await page.waitForFunction(() => window.SH && SH.debug.ready(), null, { timeout: 15000 });
  await page.waitForTimeout(800);
  return { browser, page, shot: (n) => page.screenshot({ path: OUT + '/' + name + '-' + n + '.png' }) };
}
const press = (page, code) => page.keyboard.press(code);
(async () => {
  // ---------- booth (landscape) run with keyboard
  let { browser, page, shot } = await run('booth', { width: 1600, height: 900 });
  await shot('01-title');
  await press(page, 'Space'); await page.waitForTimeout(400);
  await page.evaluate(botScript);
  console.log('after space ->', await page.evaluate(() => SH.debug.cur()));
  await page.waitForTimeout(300); await shot('02-play-start');
  await page.waitForTimeout(9000); console.log('state after 9s', await page.evaluate(() => SH.debug.cur() + ' ' + SH.session.G.meters + 'm ' + Math.floor(SH.session.G.score))); await shot('03-play-9s');
  // teleport through zones for screenshots
  for (const [m, nm] of [[500, 'golden'], [1000, 'twilight'], [1500, 'strato'], [2200, 'space']]) {
    await page.evaluate((m) => { const G = SH.session.G; G.fx.shield = true; G.hero.y = -m * 10; G.hero.vy = -300; G.camY = G.hero.y - 540; }, m);
    await page.waitForTimeout(1600); await shot('04-zone-' + nm);
  }
  // grab a power-up shot: spawn a rocket
  await page.evaluate(() => { clearInterval(window.__bot); const G = SH.session.G; G.fx.shield = true; G.grab('rocket', G.hero.x, G.hero.y - 60); });
  await page.waitForTimeout(700); await shot('05-rocket');
  await page.waitForTimeout(2500);
  await page.evaluate(() => { const G = SH.session.G; G.fx.shield = false; G.fx.magnet = 8; G.fx.double = 8; G.fx.shield = true; G.combo = 4; });
  await page.waitForTimeout(500); await shot('06-hud-powerups');
  // pause
  await press(page, 'Escape'); await page.waitForTimeout(400); await shot('07-pause');
  await press(page, 'Escape'); await page.waitForTimeout(300);
  // kill and go to game over
  await page.evaluate(() => { const G = SH.session.G; G.fx.shield = false; G.kill('fall'); });
  await page.waitForFunction(() => SH.debug.cur() === 'over', null, { timeout: 8000 });
  await page.waitForTimeout(1600); await shot('08-gameover');
  const st = await page.evaluate(() => ({ score: SH.screens.over.score, m: SH.screens.over.meters, qual: SH.screens.over.qual }));
  console.log('over', JSON.stringify(st));
  await page.waitForTimeout(600); await press(page, 'Space'); await page.waitForTimeout(500);
  console.log('->', await page.evaluate(() => SH.debug.cur()));
  await page.waitForTimeout(1200); await shot('09-initials');
  await press(page, 'KeyS'); await press(page, 'KeyK'); await press(page, 'KeyY'); // typed letters
  await page.waitForFunction(() => SH.debug.cur() === 'board', null, { timeout: 5000 });
  await page.waitForTimeout(900); await shot('10-leaderboard');
  console.log('scores', await page.evaluate(() => localStorage.getItem('skyClimber_v1_scores')));
  await press(page, 'Escape'); await page.waitForTimeout(500);
  await press(page, 'ArrowDown'); await press(page, 'ArrowDown'); await press(page, 'Space'); await page.waitForTimeout(600);
  console.log('->', await page.evaluate(() => SH.debug.cur()));
  await shot('11-options');
  // rebind: focus the first key row (index 7) with clicks via intents
  await page.evaluate(() => { SH.screens.options.menu.focus = 7; });
  await press(page, 'Space'); await page.waitForTimeout(200);
  await press(page, 'KeyJ'); await page.waitForTimeout(200); await shot('12-options-rebound');
  console.log('keys', await page.evaluate(() => JSON.stringify(SH.store.settings.keys)));
  await page.evaluate(() => { SH.go('howto'); }); await page.waitForTimeout(800); await shot('13-howto');
  await page.evaluate(() => { SH.go('credits'); }); await page.waitForTimeout(800); await shot('14-credits');
  // new game using rebound key J
  await page.evaluate(() => { SH.go('play'); }); await page.waitForTimeout(900);
  const d0 = await page.evaluate(() => SH.session.G.hero.dir);
  await press(page, 'KeyJ'); await page.waitForTimeout(100);
  const d1 = await page.evaluate(() => SH.session.G.hero.dir);
  console.log('rebound key flips:', d0 !== d1);
  // gamepad mock
  await page.evaluate(() => { window.__pad = { connected: true, buttons: Array.from({ length: 16 }, () => ({ pressed: false, value: 0 })), axes: [0, 0, 0, 0] }; navigator.getGamepads = () => [window.__pad]; });
  const d2 = await page.evaluate(() => SH.session.G.hero.dir);
  await page.evaluate(() => { window.__pad.buttons[0].pressed = true; }); await page.waitForTimeout(150);
  await page.evaluate(() => { window.__pad.buttons[0].pressed = false; }); await page.waitForTimeout(100);
  const d3 = await page.evaluate(() => SH.session.G.hero.dir);
  console.log('gamepad A flips:', d2 !== d3);
  await browser.close();

  // ---------- phone portrait with touch
  ({ browser, page, shot } = await run('phone', { width: 390, height: 844 }, { hasTouch: true, isMobile: true, deviceScaleFactor: 2 }));
  await shot('01-title');
  await page.touchscreen.tap(195, 520); // PLAY region?
  await page.waitForTimeout(900);
  console.log('phone after tap ->', await page.evaluate(() => SH.debug.cur()));
  if (await page.evaluate(() => SH.debug.cur()) !== 'play') { await page.evaluate(() => SH.go('play')); await page.waitForTimeout(900); }
  const e0 = await page.evaluate(() => SH.session.G.flips);
  await page.touchscreen.tap(195, 400); await page.waitForTimeout(120);
  const e1 = await page.evaluate(() => SH.session.G.flips);
  console.log('touch flips:', e0 !== e1);
  await page.evaluate(botScript); await page.waitForTimeout(7000); await shot('02-play');
  await page.evaluate(() => { const G = SH.session.G; G.fx.shield = true; G.fx.double = 9; G.hero.y = -9000; G.hero.vy = -300; G.camY = G.hero.y - 540; });
  await page.waitForTimeout(1800); await shot('03-play-high');
  await page.evaluate(() => { clearInterval(window.__bot); SH.session.G.fx.shield = false; SH.session.G.kill('gull'); });
  await page.waitForFunction(() => SH.debug.cur() === 'over', null, { timeout: 8000 }); await page.waitForTimeout(1600); await shot('04-gameover');
  await browser.close();
  console.log('LOGS:\n' + (logs.join('\n') || '(none)'));
})().catch(e => { console.error('FAIL', e); console.log(logs.join('\n')); process.exit(1); });
