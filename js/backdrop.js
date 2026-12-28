G.layers.push((ctx) => {
  ctx.fillStyle = '#0f3331'; ctx.fillRect(0, 0, G.W, G.H);
  ctx.strokeStyle = 'rgba(120, 200, 190, 0.14)'; ctx.lineWidth = 14;
  for (let i = 0; i < 4; i++) { // braided delta channels
    ctx.beginPath();
    for (let x = 0; x <= G.W; x += 20) ctx.lineTo(x, 180 + i * 100 + Math.sin(x / 90 + i * 2) * 45);
    ctx.stroke();
  }
});
