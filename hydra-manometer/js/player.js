G.inits.push((s) => {
  s.player = { x: s.def.start.x, y: s.def.start.y, w: G.CFG.w, h: G.CFG.h, vx: 0, vy: 0, ground: false, drop: 0 };
});
G.systems.push((s, dt, input) => {
  const p = s.player, k = input.keys;
  p.vx = ((k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0)) * G.CFG.run;
  if ((k.KeyW || k.ArrowUp || k.Space) && p.ground) { p.vy = -G.CFG.jump; p.ground = false; }
  p.drop = Math.max(0, p.drop - dt);
  if ((k.KeyS || k.ArrowDown) && p.ground) p.drop = 0.25;
  p.vy += G.CFG.gravity * dt;
});
G.layers.push((ctx, s) => {
  if (!s) return;
  const p = s.player;
  ctx.fillStyle = '#f1faee'; ctx.fillRect(p.x, p.y, p.w, p.h);
  ctx.fillStyle = '#e76f51'; ctx.fillRect(p.x, p.y, p.w, 8);
  ctx.fillStyle = '#081c1a'; ctx.fillRect(p.x + (p.vx < 0 ? 3 : 12), p.y + 11, 5, 5);
});
