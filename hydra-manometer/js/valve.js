G.near = (s, t) => {
  const p = s.player;
  return Math.abs(p.x + p.w / 2 - t.x) < 45 && Math.abs(p.y + p.h - t.y) < 12;
};
// Q pushes fluid out of the left column, E pushes it back into the left column.
G.systems.push((s, dt, input) => {
  const k = input.keys, flow = (k.KeyE ? 1 : 0) - (k.KeyQ ? 1 : 0);
  for (const t of s.tanks) {
    if (t.sealed) continue;
    const near = G.near(s, t);
    if (near) t.diff += flow * G.CFG.valve * dt;
    if (near && Math.abs(t.diff) <= G.CFG.balance) {
      t.hold += dt;
      if (t.hold >= G.CFG.sealTime) { t.sealed = true; t.diff = 0; }
    } else t.hold = 0;
  }
});
