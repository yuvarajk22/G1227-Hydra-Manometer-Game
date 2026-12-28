G.systems.push((s) => {
  if (s.tanks.some((t) => !t.sealed && Math.abs(t.diff) >= G.CFG.blowout)) {
    G.lose(s, 'Pressure blowout! A linked tank burst.');
  }
});
