// Headless test: an autopilot plays both levels using only game inputs.
const fs = require('fs'), vm = require('vm'), path = require('path'), assert = require('assert');
const root = path.join(__dirname, '..');
const files = [...fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/src="([^"]+)"/g)].map((m) => m[1]);
const ctx = vm.createContext({});
vm.runInContext(files.map((f) => fs.readFileSync(path.join(root, f), 'utf8')).join('\n') + '\nthis.G = G;', ctx);
const G = ctx.G, DT = 1 / 60;
 
const routes = [
  [['go', 260], ['seal', 0], ['go', 640], ['seal', 1], ['go', 915]],
  [['go', 300], ['seal', 0], ['go', 150], ['jump', 70], ['jump', 150], ['jump', 240], 
    ['go', 420], ['seal', 1], ['go', 760], ['seal', 3], ['drop'], ['go', 700], ['seal', 2],
    ['go', 820], ['jump', 890], ['jump', 810], ['jump', 810], ['go', 915]],
];
function play(level) {
  G.load(level);
  const s = G.state, p = s.player;
  const mid = () => p.x + p.w / 2;
  const tick = (keys) => G.step(DT, { keys, pressed: {} });
  const steer = (x, keys) => { if (x - mid() > 4) keys.KeyD = true; else if (mid() - x > 4) keys.KeyA = true; return keys; };
  for (const [act, arg] of routes[level]) {
    let left = false;
    for (let i = 0; i < 60 * 30 && s.mode === 'play'; i++) {
      if (act === 'go') {
        if (Math.abs(arg - mid()) <= 4 && p.ground) break;
        const keys = steer(arg, {}), dir = keys.KeyD ? 1 : -1;
        const edge = dir > 0 ? p.x + p.w : p.x;
        const hazard = s.silt.some((z) => Math.abs(z.y - (p.y + p.h)) < 2
          && (dir > 0 ? z.x - edge : edge - (z.x + z.w)) >= 0 && (dir > 0 ? z.x - edge : edge - (z.x + z.w)) < 20);
        if (hazard) keys.Space = true;
        tick(keys); 
      } else if (act === 'seal') {
        const t = s.tanks[arg];
        if (t.sealed) break;
        tick(Math.abs(t.diff) <= G.CFG.balance - 2 ? {} : { [t.diff > 0 ? 'KeyQ' : 'KeyE']: true });
      } else if (act === 'jump') {
        if (left && p.ground) break;
        const keys = steer(arg, {});
        if (!left) keys.Space = true;
        tick(keys);
        if (!p.ground) left = true;
      } else {
        if (left && p.ground) break;
        tick(left ? {} : { KeyS: true });
        if (!p.ground) left = true;
      }
    }
  }
  return s;
}
for (const level of [0, 1]) {
  const s = play(level);
  console.log(s.def.name, '->', s.mode, s.message, 'sealed', s.tanks.filter((t) => t.sealed).length,
    'at', Math.round(s.player.x), Math.round(s.player.y));
  assert.strictEqual(s.mode, 'won');
}
G.load(0);
for (let i = 0; i < 60 * 120; i++) G.step(DT, { keys: {}, pressed: {} });
assert.strictEqual(G.state.mode, 'lost', 'idle player must lose');
G.load(0);
assert.strictEqual(G.state.mode, 'play', 'restart');
console.log('All checks passed');
