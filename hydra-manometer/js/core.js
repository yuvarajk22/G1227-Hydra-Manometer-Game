G.load = function (index) {
  G.state = { level: index, def: G.levels[index], mode: 'play', time: 0, message: '' };
  G.inits.forEach((init) => init(G.state));
};
G.step = function (dt, input) {
  const s = G.state;
  if (!s || s.mode !== 'play') return;
  s.time += dt;
  for (const system of G.systems) {
    system(s, dt, input);
    if (s.mode !== 'play') break;
  }
};
G.lose = (s, why) => { s.mode = 'lost'; s.message = why; };
G.start = function () {
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  if (G.bind) G.bind(canvas);
  if (G.levels.length) G.load(0);
  if (G.state) G.state.mode = 'title';
  canvas.focus();
  let last = performance.now();
  function frame(now) {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    if (G.control) G.control();
    G.step(dt, G.input);
    G.layers.forEach((draw) => draw(ctx, G.state));
    G.input.pressed = {};
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
};
if (typeof document !== 'undefined') window.addEventListener('load', () => G.start());
