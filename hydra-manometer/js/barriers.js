// A barrier is open only while the cycle shows its colour. It never shuts on the player.
G.inits.push((s) => {
  s.phase = 0; s.phaseLeft = s.def.phaseTime;
  s.barriers = s.def.barriers.map((b) => ({ ...b, open: b.color === G.PHASES[0] }));
});
G.closed = (s) => s.barriers.filter((b) => !b.open);
G.systems.unshift((s, dt) => {
  s.phaseLeft -= dt;
  if (s.phaseLeft <= 0) { s.phase = (s.phase + 1) % 3; s.phaseLeft += s.def.phaseTime; }
  for (const b of s.barriers) {
    const match = b.color === G.PHASES[s.phase];
    if (match) b.open = true;
    else if (!G.overlap(s.player, b)) b.open = false;
  }
});
G.layers.push((ctx, s) => {
  if (!s) return;
  for (const b of s.barriers) {
    ctx.fillStyle = G.COLORS[b.color]; ctx.strokeStyle = G.COLORS[b.color];
    ctx.globalAlpha = b.open ? 0.15 : 0.85; ctx.fillRect(b.x, b.y, b.w, b.h);
    ctx.globalAlpha = 1; ctx.lineWidth = 2; ctx.strokeRect(b.x, b.y, b.w, b.h);
    ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillStyle = '#f1faee'; ctx.fillText(b.color.toUpperCase(), b.x + b.w / 2, b.y + 14);
  }
});
