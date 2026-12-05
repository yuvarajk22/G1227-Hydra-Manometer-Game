const ledge = (x, y, w) => ({ x, y, w, h: 12, oneWay: true });
G.levels[1] = {
  name: 'Level 2: Split Lanes',
  start: { x: 230, y: 530 },
  platforms: [
    { x: 0, y: 560, w: 960, h: 40 },
    ledge(190, 320, 750),                    // upper lane
    ledge(20, 480, 90), ledge(110, 400, 90), // west stairs
    ledge(850, 480, 90), ledge(760, 400, 90), // east stairs
  ],
  exit: { x: 900, y: 260, w: 36, h: 60 },
  tanks: [
    { x: 300, y: 560, diff: 40, surge: 1.8 }, { x: 420, y: 320, diff: -35, surge: 1.8 },
    { x: 700, y: 560, diff: -30, surge: 1.8 }, { x: 760, y: 320, diff: 30, surge: 1.8 },
  ],
  barriers: [
    { x: 500, y: 332, w: 18, h: 228, color: 'amber' },
    { x: 600, y: 70, w: 18, h: 250, color: 'cyan' },
  ],
  silt: [{ x: 390, y: 560, w: 55 }, { x: 500, y: 320, w: 50 }],
  phaseTime: 2.4,
};
