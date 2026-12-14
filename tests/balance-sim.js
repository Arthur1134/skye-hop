// Headless balance simulation: runs the real gameplay code (src/core.js + src/world.js + src/bot.js) in Node.
const fs = require('fs'), path = require('path'), vm = require('vm');
const base = path.resolve(__dirname, '../game/src/');
const win = {}; win.window = win; win.addEventListener = () => {}; win.localStorage = { getItem() { return null; }, setItem() {} };
const sandbox = Object.assign(win, { console, Math, performance: { now: () => 0 } });
vm.createContext(sandbox);
for (const f of ['core.js', 'world.js', 'bot.js']) vm.runInContext(fs.readFileSync(path.join(base, f), 'utf8'), sandbox, { filename: f });
const SH = sandbox.SH;
function run(seed, skill, maxT, PW) {
  const G = new SH.Game(PW || 720, seed); let t = 0; const bot = skill > 0 ? new SH.Bot(seed, skill) : null;
  const dt = 1 / 60; G.onEvent = () => {};
  while (G.state !== 'dead' && t < maxT) { if (bot) bot.step(G, dt); G.update(dt); t += dt; }
  return { t, m: G.meters, score: Math.floor(G.score), cause: G.cause, state: G.state, perf: G.perfects, stars: G.starCount, G };
}
function stats(name, arr) {
  const f = k => arr.map(a => a[k]).sort((x, y) => x - y); const q = (a, p) => a[Math.floor(p * (a.length - 1))];
  const T = f('t'), M = f('m'), S = f('score');
  console.log(name.padEnd(14), 'time p10/50/90:', q(T, .1).toFixed(0), q(T, .5).toFixed(0), q(T, .9).toFixed(0), ' meters:', q(M, .1), q(M, .5), q(M, .9), ' score p50/90:', q(S, .5), q(S, .9), ' dead%', (100 * arr.filter(a => a.state === 'dead').length / arr.length).toFixed(0));
}
const maxT = +process.argv[2] || 300;
let failed = 0;
for (const [name, skill] of [['no input', 0], ['sloppy bot', 0.6], ['ok bot', 1], ['great bot', 2.2]]) {
  const arr = []; for (let s = 1; s <= 60; s++) arr.push(run(s, skill, maxT)); stats(name, arr);
  if (name === 'ok bot') { const c = {}; arr.forEach(a => c[a.cause || 'alive'] = (c[a.cause || 'alive'] || 0) + 1); console.log('   causes', JSON.stringify(c)); }
  if (name === 'great bot') {
    // pattern coverage per zone, and which patterns the bot died in
    const gen = {}; for (let s = 1; s <= 60; s++) { const G = new SH.Game(720, s); G.gen(-24000); G.platforms.forEach(p => { if (!p.pat) return; const z = SH.zoneAt(-p.y / 10); const k = z + ':' + p.pat; gen[k] = (gen[k] || 0) + 1; }); }
    const byZone = {}; Object.keys(gen).sort().forEach(k => { const [z, n] = k.split(':'); (byZone[z] = byZone[z] || []).push(n); });
    console.log('   patterns seen per zone:', JSON.stringify(byZone));
    for (let z = 0; z < SH.PATTERNS.length; z++) { for (const n of SH.PATTERNS[z]) if (!gen[z + ':' + n]) { console.log('   MISSING pattern', z, n); failed++; } }
  }
}
// static reachability: consecutive platforms (by height) must be within the physics reach
(function () {
  let worst = { dy: 0 }, bad = 0, n = 0;
  for (let s = 1; s <= 80; s++) {
    const G = new SH.Game(720, s); G.gen(-24000);
    const ps = G.platforms.slice().sort((a, b) => b.y - a.y);
    for (let i = 1; i < ps.length; i++) {
      const dy = ps[i - 1].y - ps[i].y; if (dy < 1) continue; n++;
      const z = SH.zoneAt(-ps[i].y / 10), g = 2300 * SH.ZONES[z].grav, reach = 1300 * 1300 / (2 * g) - 30; // plain bounce height
      const cap = (ps[i - 1].type === 'spring') ? reach * 2.1 : reach;
      if (dy > cap) { bad++; if (dy > worst.dy) worst = { dy, z, pat: ps[i].pat, type: ps[i - 1].type }; }
    }
  }
  console.log('reachability: checked', n, 'gaps, too-high gaps:', bad, bad ? JSON.stringify(worst) : '');
  if (bad) failed++;
})();
process.exit(failed ? 1 : 0);
