
const { chromium } = require('playwright-core'); const { launchOptions } = require('./chrome-path.js'); const path = require('path');
const URL = require('url').pathToFileURL(path.resolve(__dirname, '../game/index.html')).href;
(async () => {
  const browser = await chromium.launch(launchOptions({ headless: true, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] }));
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  const page = await ctx.newPage(); const logs = [];
  page.on('console', m => { if (['error','warning'].includes(m.type())) logs.push(m.text()); }); page.on('pageerror', e => logs.push('PE ' + e.message));
  await page.goto(URL); await page.waitForFunction(() => window.SH && SH.debug.ready()); await page.waitForTimeout(600);
  // tap the PLAY button
  const r = await page.evaluate(() => { const s = SH.screens.title.menu.rects[0]; const v = SH.view; return { x: (s.x + s.w / 2 + v.ox) * v.scale, y: (s.y + s.h / 2) * v.scale }; });
  await page.touchscreen.tap(r.x, r.y); await page.waitForTimeout(900);
  console.log('tap PLAY ->', await page.evaluate(() => SH.debug.cur()));
  const f0 = await page.evaluate(() => SH.session.G.flips);
  await page.touchscreen.tap(195, 420); await page.waitForTimeout(100);
  await page.touchscreen.tap(195, 420); await page.waitForTimeout(100);
  console.log('flips from 2 taps:', (await page.evaluate(() => SH.session.G.flips)) - f0);
  console.log('audio ctx:', await page.evaluate(() => SH.audio.ctx && SH.audio.ctx.state));
  // resize mid-game (rotate to landscape)
  await page.setViewportSize({ width: 844, height: 390 }); await page.waitForTimeout(500);
  console.log('view after rotate', await page.evaluate(() => JSON.stringify({W: Math.round(SH.view.W), PW: Math.round(SH.view.PW), G: SH.session.G.PW})));
  await page.setViewportSize({ width: 390, height: 844 }); await page.waitForTimeout(300);
  // blur -> pause
  await page.evaluate(() => window.dispatchEvent(new Event('blur'))); await page.waitForTimeout(200);
  console.log('paused after blur:', await page.evaluate(() => SH.screens.play.paused));
  // booth idle: title -> attract board
  await page.evaluate(() => SH.go('title')); await page.waitForTimeout(700);
  await page.evaluate(() => { SH.input.last = performance.now() - 31000; }); await page.waitForTimeout(900);
  console.log('idle 31s on title ->', await page.evaluate(() => SH.debug.cur()), '(expect demo)');
  await page.evaluate(() => { SH.go('board', { from: 'attract' }); }); await page.waitForTimeout(700);
  await page.evaluate(() => { SH.input.last = performance.now() - 11000; }); await page.waitForTimeout(900);
  console.log('idle 11s on attract board ->', await page.evaluate(() => SH.debug.cur()));
  // name entry auto-submit
  await page.evaluate(() => { SH.go('name', { score: 123456, meters: 500 }); }); await page.waitForTimeout(700);
  await page.evaluate(() => { SH.input.last = performance.now() - 23000; }); await page.waitForTimeout(900);
  console.log('idle on name entry ->', await page.evaluate(() => SH.debug.cur()), await page.evaluate(() => SH.store.scores[0].n + ' ' + SH.store.scores[0].s));
  // Clear leaderboard needs two taps
  await page.evaluate(() => { localStorage.clear(); });
  console.log('errors:', JSON.stringify(logs), JSON.stringify(await page.evaluate(() => SH.errors)));
  await browser.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
