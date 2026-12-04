const bindings = {
  ArrowLeft: 'left', KeyA: 'left',
  ArrowRight: 'right', KeyD: 'right',
  ArrowUp: 'up', KeyW: 'up',
  ArrowDown: 'down', KeyS: 'down',
  Space: 'jump', KeyJ: 'attack', KeyK: 'guard',
  KeyL: 'dodge', KeyQ: 'swap', KeyR: 'reset',
};

export function createInput(root) {
  const keys = new Set();
  const pointers = new Map();
  const taps = new Set();
  const actions = [...new Set(Object.values(bindings))];
  const buttons = [...root.querySelectorAll('[data-action]')];

  function held(action) {
    return [...keys].some(code => bindings[code] === action)
      || [...pointers.values()].includes(action);
  }

  function updateButtons() {
    for (const button of buttons) {
      button.classList.toggle('held', held(button.dataset.action));
    }
  }

  function reset() {
    keys.clear();
    pointers.clear();
    taps.clear();
    updateButtons();
  }

  window.addEventListener('keydown', event => {
    const action = bindings[event.code];
    if (!action || event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.code === 'Space' && event.target instanceof HTMLButtonElement) return;
    event.preventDefault();
    if (!keys.has(event.code) && !event.repeat) {
      if (!held(action)) taps.add(action);
      keys.add(event.code);
      updateButtons();
    }
  });
  window.addEventListener('keyup', event => {
    keys.delete(event.code);
    updateButtons();
  });
  window.addEventListener('blur', reset);
  window.addEventListener('orientationchange', reset);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) reset();
  });

  for (const button of buttons) {
    const action = button.dataset.action;
    button.addEventListener('pointerdown', event => {
      if (event.button !== 0 && event.pointerType === 'mouse') return;
      event.preventDefault();
      if (!held(action)) taps.add(action);
      pointers.set(event.pointerId, action);
      button.setPointerCapture(event.pointerId);
      updateButtons();
    });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      button.addEventListener(type, event => {
        const canceled = type !== 'pointerup' && pointers.has(event.pointerId);
        pointers.delete(event.pointerId);
        if (canceled && !held(action)) taps.delete(action);
        updateButtons();
      });
    }
    button.addEventListener('contextmenu', event => event.preventDefault());
    button.addEventListener('click', event => {
      if (event.detail === 0) taps.add(action);
    });
  }

  return {
    reset,
    sample() {
      const input = Object.fromEntries(actions.map(action => [action, held(action) || taps.has(action)]));
      input.pressed = Object.fromEntries([...taps].map(action => [action, true]));
      taps.clear();
      return input;
    },
  };
}
