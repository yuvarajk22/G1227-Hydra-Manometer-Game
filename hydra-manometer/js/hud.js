G.layers.push((ctx, s) => {
  if (!s) return;
  ctx.fillStyle = '#081c1a'; ctx.fillRect(0, 0, G.W, G.TOP);
  ctx.textAlign = 'left'; ctx.font = 'bold 15px sans-serif'; ctx.fillStyle = '#ddb892';
  ctx.fillText(s.def.name, 16, 28);
  ctx.font = '13px sans-serif'; ctx.fillStyle = '#f1faee';
  ctx.fillText('Sealed ' + s.tanks.filter((t) => t.sealed).length + '/' + s.tanks.length, 16, 52);
  const now = G.PHASES[s.phase], next = G.PHASES[(s.phase + 1) % 3];
  ctx.fillStyle = G.COLORS[now];
  ctx.fillText('Open: ' + now.toUpperCase() + '  (' + s.phaseLeft.toFixed(1) + ' s)', 250, 28);
  ctx.fillStyle = G.COLORS[next]; ctx.fillText('Next: ' + next.toUpperCase(), 250, 52);
  const worst = Math.max(0, ...s.tanks.filter((t) => !t.sealed).map((t) => Math.abs(t.diff)));
  ctx.fillStyle = '#f1faee'; ctx.fillText('Peak pressure gap', 480, 28);
  ctx.strokeStyle = '#f1faee'; ctx.lineWidth = 1; ctx.strokeRect(480, 38, 200, 16);
  ctx.fillStyle = worst > 70 ? '#ef476f' : '#4895ef'; ctx.fillRect(482, 40, 196 * Math.min(worst, 100) / 100, 12);
  ctx.fillStyle = '#9ad1c9';
  ctx.fillText('R restart   P pause   1/2 level', 740, 40);
});
