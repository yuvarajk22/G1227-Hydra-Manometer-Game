G.inits.push((s) => { s.silt = s.def.silt; });
G.systems.push((s) => {
  if (s.silt.some((z) => G.overlap(s.player, { x: z.x, y: z.y - 12, w: z.w, h: 12 }))) {
    G.lose(s, 'Stuck in a silted floodgate lock.');
  }
});
G.layers.push((ctx, s) => {
  if (!s) return;
  for (const z of s.silt) {
    ctx.fillStyle = '#a98467';
    for (let x = z.x; x < z.x + z.w; x += 11) {
      ctx.beginPath(); ctx.moveTo(x, z.y); ctx.lineTo(x + 5.5, z.y - 14); ctx.lineTo(x + 11, z.y); ctx.fill();
    }
  }
});
