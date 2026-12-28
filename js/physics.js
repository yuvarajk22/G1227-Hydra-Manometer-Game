// Axis-separated AABB collision. One-way platforms only catch a falling player.
G.solids = (s) => s.platforms.filter((p) => !p.oneWay).concat(G.closed ? G.closed(s) : []);
G.systems.push((s, dt) => {
  const p = s.player;
  p.x = G.clamp(p.x + p.vx * dt, 0, G.W - p.w);
  for (const r of G.solids(s)) {
    if (!G.overlap(p, r)) continue;
    if (p.vx > 0) p.x = r.x - p.w; else if (p.vx < 0) p.x = r.x + r.w;
  }
  const feet = p.y + p.h;
  p.y += p.vy * dt;
  p.ground = false;
  for (const r of s.platforms) {
    if (r.oneWay && (p.drop > 0 || p.vy < 0 || feet > r.y + 0.5)) continue;
    if (!G.overlap(p, r)) continue;
    if (p.vy > 0) { p.y = r.y - p.h; p.ground = true; } else p.y = r.y + r.h;
    p.vy = 0;
  }
  if (p.y < G.TOP) { p.y = G.TOP; p.vy = 0; }
});
