G.bind = (canvas) => {
  const block = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'];
  const down = (code, repeat) => { if (!repeat) G.input.pressed[code] = true; G.input.keys[code] = true; };
  window.addEventListener('keydown', (e) => {
    if (block.includes(e.code)) e.preventDefault();
    down(e.code, e.repeat);
  });
  window.addEventListener('keyup', (e) => { G.input.keys[e.code] = false; });
  window.addEventListener('blur', () => { G.input.keys = {}; });
  // Mouse: hold left button = Q valve, right button = E valve.
  const button = (e) => (e.button === 2 ? 'KeyE' : 'KeyQ');
  canvas.addEventListener('mousedown', (e) => { canvas.focus(); G.input.pressed.Click = true; down(button(e)); });
  window.addEventListener('mouseup', (e) => { G.input.keys[button(e)] = false; });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
};
