G.levels[0] = {
  name: 'Level 1: Calm Reach',
  start: { x: 40, y: 530 },
  platforms: [{ x: 0, y: 560, w: 960, h: 40 }],
  exit: { x: 900, y: 500, w: 36, h: 60 },
  tanks: [{ x: 260, y: 560, diff: 40, surge: 1.5 }, { x: 640, y: 560, diff: -50, surge: 1.5 }],
  barriers: [{ x: 420, y: 70, w: 18, h: 490, color: 'amber' }, { x: 760, y: 70, w: 18, h: 490, color: 'cyan' }],
  silt: [{ x: 528, y: 560, w: 55 }], phaseTime: 3.5,
};
G.inits.push((s) => {
  s.platforms = s.def.platforms;
  s.exit = s.def.exit;
});
G.layers.push((ctx, s) => {
  if (!s) return;
  for (const p of s.platforms) {
    ctx.fillStyle = p.oneWay ? '#b08968' : '#6f5643';
    ctx.fillRect(p.x, p.y, p.w, p.h);
    ctx.fillStyle = '#ddb892'; ctx.fillRect(p.x, p.y, p.w, 3);
  }
});
