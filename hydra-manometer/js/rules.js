G.systems.push((s) => {
  if (s.tanks.every((t) => t.sealed) && G.overlap(s.player, s.exit)) {
    s.mode = 'won';
    s.message = 'Aqueduct stabilised in ' + s.time.toFixed(1) + ' s.';
  }
});
G.control = () => {
  const p = G.input.pressed, s = G.state;
  if (s.mode === 'title') { if (p.Enter || p.Click) s.mode = 'play'; return; }
  if (p.KeyR) G.load(s.level);
  else if (p.Digit1) G.load(0);
  else if (p.Digit2 && G.levels[1]) G.load(1);
  else if (p.KeyP && (s.mode === 'play' || s.mode === 'paused')) s.mode = s.mode === 'play' ? 'paused' : 'play';
  else if ((p.Enter || p.Click) && s.mode === 'won') G.load((s.level + 1) % G.levels.length);
  else if ((p.Enter || p.Click) && s.mode === 'lost') G.load(s.level);
};
G.layers.push((ctx, s) => {
  if (!s) return;
  const e = s.exit, ready = s.tanks.every((t) => t.sealed);
  ctx.fillStyle = ready ? '#80ed99' : '#52796f'; ctx.fillRect(e.x, e.y, e.w, e.h);
  ctx.fillStyle = '#081c1a'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('EXIT', e.x + e.w / 2, e.y + e.h / 2);
});
