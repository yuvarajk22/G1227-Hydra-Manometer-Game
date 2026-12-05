const G = {
  W: 960, H: 600, TOP: 70, FLOOR: 560,
  systems: [], layers: [], inits: [], levels: [], state: null,
  input: { keys: {}, pressed: {} },
};
G.CFG = {
  run: 190, jump: 480, gravity: 1100, w: 20, h: 30,
  valve: 30,        // pressure difference moved per second
  balance: 8,       // |difference| that counts as equalized
  sealTime: 0.8, blowout: 100,
};
G.PHASES = ['red', 'amber', 'cyan'];
G.COLORS = { red: '#ef476f', amber: '#ffb703', cyan: '#4cc9f0' };
G.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
G.overlap = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
