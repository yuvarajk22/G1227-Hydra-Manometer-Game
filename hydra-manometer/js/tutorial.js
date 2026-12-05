G.hint = (s) => {
  const t = s.tanks.find((x) => !x.sealed && G.near(s, x));
  if (t && Math.abs(t.diff) <= G.CFG.balance) return 'Balanced! Release the valve and stand still to seal.';
  if (t) return t.diff > 0 ? 'Left column is high: hold Q.' : 'Right column is high: hold E.';
  if (s.tanks.every((x) => x.sealed)) return 'All tanks sealed. Head for the exit!';
  return 'Barriers open on their colour. Jump the silt. Visit each U-tube.';
};
G.layers.push((ctx, s) => {
  if (!s || s.level !== 0 || s.mode !== 'play') return;
  ctx.fillStyle = 'rgba(8, 28, 26, 0.85)'; ctx.fillRect(200, 90, 560, 34);
  ctx.fillStyle = '#f1faee'; ctx.font = '14px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText(G.hint(s), 480, 112);
});
