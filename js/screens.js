G.layers.push((ctx, s) => {
  if (!s || s.mode === 'play') return;
  const text = {
    title: ['HYDRA MANOMETER', 'Equalize every U-tube before it blows, then reach the exit.',
      'Move A/D   Jump W/Space   Drop S   Valve Q/E or left/right mouse', 'Press Enter or click to start'],
    paused: ['PAUSED', '', '', 'Press P to resume'],
    won: ['FLOW RESTORED', s.message, '', 'Enter / click: next level    R: replay'],
    lost: ['SYSTEM FAILURE', s.message, '', 'Enter / click / R: restart'],
  }[s.mode];
  ctx.fillStyle = 'rgba(8, 28, 26, 0.92)'; ctx.fillRect(160, 190, 640, 220);
  ctx.textAlign = 'center';
  text.forEach((line, i) => {
    ctx.fillStyle = i === 0 ? '#ffb703' : '#f1faee';
    ctx.font = i === 0 ? 'bold 30px sans-serif' : '15px sans-serif';
    ctx.fillText(line, 480, 240 + i * 46);
  });
});
