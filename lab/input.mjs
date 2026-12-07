const bindings = {
  ArrowLeft: 'left', KeyA: 'left',
  ArrowRight: 'right', KeyD: 'right',
  ArrowUp: 'up', KeyW: 'up',
  ArrowDown: 'down', KeyS: 'down',
  Space: 'jump', KeyJ: 'attack', KeyK: 'guard',
  KeyL: 'dodge', ShiftLeft: 'dodge', ShiftRight: 'dodge',
  KeyQ: 'swap', KeyR: 'reset',
  KeyH: 'heavy', KeyE: 'interact', KeyB: 'bafo',
};

const horizontal = new Set(['left', 'right']);
const vertical = new Set(['up', 'down']);

export function createInput(root) {
  const keys = new Set();
  const pointers = new Map();
  const taps = new Set();
  const actions = [...new Set(Object.values(bindings))];
  const buttons = [...root.querySelectorAll('[data-action]')];
  const direction = root.querySelector('.direction');
  const heldActions = new Set();
  let suspended = false;

  function held(action) {
    return heldActions.has(action);
  }

  function updateButtons() {
    const previous = new Set(heldActions);
    heldActions.clear();
    for (const code of keys) heldActions.add(bindings[code]);
    for (const { action } of pointers.values()) if (action) heldActions.add(action);
    for (const button of buttons) {
      const action = button.dataset.action;
      if (previous.has(action) !== held(action)) button.classList.toggle('held', held(action));
    }
  }

  function reset() {
    const captured = [...pointers.entries()];
    keys.clear();
    pointers.clear();
    taps.clear();
    updateButtons();
    for (const [id, { owner }] of captured) {
      if (owner.hasPointerCapture(id)) owner.releasePointerCapture(id);
    }
  }

  function releasePointer(event) {
    const pointer = pointers.get(event.pointerId);
    if (!pointer) return;
    pointers.delete(event.pointerId);
    updateButtons();
    if (event.type !== 'pointerup' && !held(pointer.action)) taps.delete(pointer.action);
  }

  function movePointer(event) {
    const pointer = pointers.get(event.pointerId);
    if (!pointer?.slides) return;
    const target = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-action]');
    const overDirection = target?.parentElement === direction && pointer.slides.has(target.dataset.action);
    const next = overDirection ? target.dataset.action : null;
    if (pointer.action === next) return;
    const previous = pointer.action;
    pointer.action = next;
    updateButtons();
    if (!held(previous)) taps.delete(previous);
  }

  window.addEventListener('keydown', event => {
    if (suspended) return;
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
  window.addEventListener('pagehide', reset);
  window.addEventListener('orientationchange', reset);
  window.addEventListener('pointermove', movePointer);
  window.addEventListener('pointerup', releasePointer);
  window.addEventListener('pointercancel', releasePointer);
  root.addEventListener('lostpointercapture', releasePointer);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) reset();
  });

  for (const button of buttons) {
    const action = button.dataset.action;
    button.addEventListener('pointerdown', event => {
      if (suspended) return;
      if (event.button !== 0 && event.pointerType === 'mouse') return;
      event.preventDefault();
      if (!held(action)) taps.add(action);
      const axis = horizontal.has(action) ? horizontal : vertical.has(action) ? vertical : null;
      pointers.set(event.pointerId, { owner: button, action, slides: button.parentElement === direction ? axis : null });
      button.setPointerCapture(event.pointerId);
      updateButtons();
    });
    button.addEventListener('contextmenu', event => event.preventDefault());
    button.addEventListener('click', event => {
      if (!suspended && event.detail === 0) taps.add(action);
    });
  }

  return {
    reset,
    suspend(value) {
      if (value !== suspended) reset();
      suspended = value;
    },
    sample() {
      const input = Object.fromEntries(actions.map(action => [action, held(action) || taps.has(action)]));
      input.pressed = Object.fromEntries([...taps].map(action => [action, true]));
      taps.clear();
      return input;
    },
  };
}
