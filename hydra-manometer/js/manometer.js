// A U-tube: diff = left column - right column. Surge grows the imbalance until the tank blows.
G.inits.push((s) => { s.tanks = s.def.tanks.map((t) => ({ ...t, hold: 0, sealed: false })); });
G.systems.push((s, dt) => {
  for (const t of s.tanks) {
    if (t.sealed) continue;
    t.diff += Math.sign(t.diff || 1) * t.surge * dt;
  }
});
G.layers.push((ctx, s) => {
  if (!s) return;
  for (const t of s.tanks) {
    const base = t.y - 8, left = 40 + t.diff * 0.35, right = 40 - t.diff * 0.35;
    const color = t.sealed ? '#80ed99' : Math.abs(t.diff) > 70 ? '#ef476f' : '#4895ef';
    ctx.fillStyle = color;
    ctx.fillRect(t.x - 24, base - left, 12, left);
    ctx.fillRect(t.x + 12, base - right, 12, right);
    ctx.fillRect(t.x - 24, base, 48, 8);
    ctx.strokeStyle = 'rgba(240, 250, 250, 0.8)'; ctx.lineWidth = 2;
    ctx.strokeRect(t.x - 24, base - 80, 12, 80); ctx.strokeRect(t.x + 12, base - 80, 12, 80);
    ctx.fillStyle = '#f1faee'; ctx.font = '12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(t.sealed ? 'SEALED' : 'Δ ' + Math.round(t.diff), t.x, base - 88);
    ctx.fillStyle = '#80ed99'; ctx.fillRect(t.x - 24, base - 84, 48 * t.hold / G.CFG.sealTime * (t.sealed ? 0 : 1), 3);
  }
});
