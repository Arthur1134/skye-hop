
const { chromium } = require('playwright-core'); const { launchOptions } = require('./chrome-path.js'); const path = require('path');
const URL = require('url').pathToFileURL(path.resolve(__dirname, '../game/index.html')).href;
const OUT = path.resolve(__dirname, '../screenshots-review');
(async () => {
  const browser = await chromium.launch(launchOptions({ headless: true, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--use-gl=swiftshader'] }));
  const logs = [];
  for (const [name, vp] of [['booth', { width: 1600, height: 900 }], ['phone', { width: 390, height: 844 }]]) {
    const ctx = await browser.newContext({ viewport: vp, hasTouch: name === 'phone' });
    const page = await ctx.newPage();
    page.on('console', m => { if (['error','warning'].includes(m.type())) logs.push(name + ': ' + m.text()); });
    page.on('pageerror', e => logs.push(name + ' PE ' + e.message));
    await page.goto(URL); await page.waitForFunction(() => window.SH && SH.debug.ready()); await page.waitForTimeout(500);
    await page.evaluate(() => SH.go('play')); await page.waitForTimeout(700);
    console.log(name, 'version', await page.evaluate(() => SH.VERSION), 'PW', await page.evaluate(() => Math.round(SH.view.PW)));
    for (const [side, label] of [['left', 'SAVED!'], ['right', 'DOUBLE POINTS!']]) {
      await page.evaluate(([side, label]) => {
        const G = SH.session.G; G.state = 'play'; G.hero.x = side === 'left' ? 58 : G.PW - 58;
        G.texts.length = 0; G.text(G.hero.x, G.camY + 900, label, '#8fe3ff', label.length > 8 ? 46 : 56);
        G.texts[0].life = 1.05;
      }, [side, label]);
      await page.waitForTimeout(60);
      const m = await page.evaluate(() => {
        const c = document.getElementById('c'), v = SH.view, G = SH.session.G;
        // find the popup pixels by scanning for its blue-outline colour is unreliable; instead re-measure via the same rule
        const ctx = c.getContext('2d');
        return { x: Math.round(G.texts[0].x), PW: Math.round(G.PW) };
      });
      console.log(name, side, JSON.stringify(m));
      await page.screenshot({ path: OUT + '/popup-' + name + '-' + side + '.png' });
    }
  }
  console.log('logs:', logs.join(' | ') || '(none)');
  await browser.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
