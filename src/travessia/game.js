let audio, storage;
try {
  storage = localStorage;
} catch {}
function tone(freq, duration, type = "sine") {
  if (!audio) return;
  const o = audio.createOscillator(),
    gain = audio.createGain(),
    now = audio.currentTime;
  o.type = type;
  o.frequency.value = freq;
  o.frequency.exponentialRampToValueAtTime(freq * 0.72, now + duration);
  gain.gain.value = type === "sine" ? 0.09 : 0.032;
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  o.connect(gain).connect(audio.destination);
  o.start();
  o.stop(now + duration);
}
function unlock() {
  if (!window.AudioContext) return;
  if (audio) {
    audio.resume();
    return;
  }
  audio = new AudioContext();
  const buffer = audio.createBuffer(1, audio.sampleRate * 3, audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() - 0.5) * 0.17;
  const source = audio.createBufferSource(),
    filter = audio.createBiquadFilter();
  source.buffer = buffer;
  source.loop = true;
  filter.frequency.value = 340;
  source.connect(filter).connect(audio.destination);
  source.start();
}
const w = new World(storage, tone),
  keys = new Map(),
  edges = new Set();
const controls = [
  ["ArrowLeft", "◀"],
  ["ArrowRight", "▶"],
  ["m", "Mapa"],
  ["p", "Pausa"],
  ["q", "Troca"],
  ["e", "Ação"],
  ["l", "Rolar"],
  ["k", "Defesa"],
  [" ", "Pular"],
  ["j", "Golpe"],
];
const buttons = new Map();
function clearInput() {
  keys.clear();
  edges.clear();
  for (const b of buttons.values()) b.classList.remove("on");
}
function change(mode) {
  w.mode = mode;
  clearInput();
  if (mode === "pause") audio?.suspend();
}
function press(id, k) {
  if (keys.has(id)) return;
  unlock();
  if (k === "p" || k === "m") {
    if (w.mode === "play") change(k === "p" ? "pause" : "map");
    else if (["pause", "map"].includes(w.mode)) change("play");
    return;
  }
  if (w.mode !== "play") {
    if (k === "q" && ["menu", "end", "pause"].includes(w.mode)) {
      if (!w.confirmUntil || performance.now() > w.confirmUntil) {
        w.confirmUntil = performance.now() + 3000;
        return;
      }
      w.confirmUntil = 0;
      w.start(true);
      clearInput();
      return;
    }
    if (k !== "e" && k !== "j") return;
    if (w.mode === "menu") w.start();
    else if (w.mode === "intro") {
      change("escort");
      tone(740, 0.22);
    } else if (w.mode === "dead") {
      w.p = null;
      w.enter(w.data.checkpoint);
      change("play");
    } else if (["escort", "map", "pause"].includes(w.mode)) change("play");
    return;
  }
  keys.set(id, k);
  edges.add(k);
  buttons.get(k)?.classList.add("on");
}
function release(id) {
  const k = keys.get(id);
  keys.delete(id);
  if (![...keys.values()].includes(k)) buttons.get(k)?.classList.remove("on");
}
for (const [k, name] of controls) {
  const b = document.createElement("button");
  b.textContent = name;
  b.title = k === " " ? "Espaço" : k;
  b.setAttribute("aria-keyshortcuts", k === " " ? "Space" : k);
  b.onpointerdown = (e) => {
    e.preventDefault();
    b.setPointerCapture(e.pointerId);
    press(e.pointerId, k);
  };
  b.onlostpointercapture =
    b.onpointercancel =
    b.onpointerup =
      (e) => release(e.pointerId);
  b.onclick = (e) => {
    if (e.detail === 0) {
      press("access", k);
      release("access");
    }
  };
  document.querySelector("nav").append(b);
  buttons.set(k, b);
}
const code = (e) =>
  ({
    KeyJ: "j",
    KeyK: "k",
    KeyL: "l",
    KeyE: "e",
    Enter: "e",
    KeyQ: "q",
    KeyM: "m",
    Space: " ",
    Escape: "p",
    KeyP: "p",
    KeyA: "ArrowLeft",
    KeyD: "ArrowRight",
  })[e.code] || e.code;
onkeydown = (e) => {
  if (buttons.has(code(e))) {
    e.preventDefault();
    if (!e.repeat) press(e.code, code(e));
  }
};
onkeyup = (e) => release(e.code);
oncontextmenu = (e) => e.preventDefault();
onblur = () => {
  clearInput();
  if (w.mode === "play") change("pause");
  audio?.suspend();
};
document.onvisibilitychange = () => {
  if (document.hidden) onblur();
};
canvas.onpointerdown = () => {
  if (w.mode !== "play") press("screen", "e");
};
function overlay(w) {
  const m = w.mode;
  if (m === "play") return;
  if (["intro", "escort", "delivery"].includes(m)) {
    box(14, 143, 392, 83, "#0e0c19f5");
    box(14, 143, 392, 1, gold);
    c.save();
    c.translate(58, 205);
    c.scale(1.7, 1.7);
    if (m === "escort") hero({ ...w.p, x: 0, y: 14 }, 0);
    else soul(0, 0, m === "intro" ? "#a24561" : gold, m === "delivery");
    c.restore();
    label(
      m === "intro"
        ? "Joana  •  A oferenda"
        : m === "escort"
          ? "Caveirinha  •  Ao Gato"
          : "Anjo de luz",
      102,
      166,
      gold,
      13,
      "left",
    );
    label(
      m === "intro"
        ? "Se puder me ouvir… preciso de ajuda."
        : m === "escort"
          ? "Primeiro vamos levá-la ao portão."
          : "Pode vir. Eu recebo você daqui.",
      102,
      189,
      bone,
      12,
      "left",
    );
    if (m !== "delivery") label("E   /   Ação    ›", 360, 215, ice);
    return;
  }
  box(0, 0, 420, 236, "#0b0816c9");
  if (m === "map") {
    label("Cemitério da Travessia", 210, 40, gold, 17);
    for (let i = 0; i < 7; i++) {
      let x = 57 + 102 * (i < 4 ? i : 7 - i),
        y = i < 4 ? 84 : 152;
      if (i < 3 || i === 4 || i === 5)
        line(x, y, x + (i < 3 ? 102 : -102), y, gold);
      if (i === 3 || (i === 4 && w.shortcut))
        line(x, y, x, y + (i === 3 ? 68 : -68), ice);
      box(x - 45, y - 11, 90, 22, i === w.id ? "#7d3343" : ink);
      label(
        w.data.seen & (1 << i) ? rooms[i][0] : "?",
        x,
        y + 4,
        i === w.id ? bone : gold,
      );
      if (i >= 2 && i <= 4)
        label(w.data.flames & (1 << (i - 2)) ? "◆" : "◇", x, y - 16, ice);
      if (w.data.checkpoint === i) label("Retorno", x, y + 23, ice);
    }
    label("◆   Chama acesa       •       M   Voltar", 210, 211);
    return;
  }
  label("B L U E    W O L F", 210, 38, gold, 10);
  label(
    {
      menu: "Exu Caveirinha e o Gato",
      pause: "Pausa",
      dead: "O silêncio te alcançou",
      end: "Alma entregue",
    }[m],
    210,
    82,
    bone,
    24,
  );
  label(
    m === "menu"
      ? "A   T R A V E S S I A"
      : m === "end"
        ? "Agora vamos ver o que está acontecendo com a Joana."
        : w.room[0],
    210,
    106,
    gold,
    13,
  );
  box(110, 121, 200, 1, "#976850");
  label(
    m === "end"
      ? "Q   /   Troca   •   Nova travessia"
      : m === "dead"
        ? "E   /   Ação   •   Retornar"
        : m === "menu" && !w.data.checkpoint
          ? "E   /   Toque para começar"
          : "E   /   Ação   •   Continuar",
    210,
    149,
    ice,
    13,
  );
  if (w.confirmUntil > performance.now()) {
    label("Q de novo para apagar o progresso", 210, 193, red, 13);
    return;
  }
  if (m === "menu" || m === "pause") {
    label(
      "← →   Andar     Espaço   Pular     J   Golpe     K   Defesa     L   Rolar",
      210,
      179,
    );
    label("Q   Troca     E   Ação     M   Mapa     P   Pausa", 210, 196);
    if (w.data.checkpoint || m === "pause" || w.data.done)
      label("Q nesta tela reinicia a jornada", 210, 219, gold);
  }
}
let last = 0,
  acc = 0;
function loop(now) {
  acc += Math.min(now - last, 100);
  last = now;
  while (acc >= 1000 / 60) {
    const tick = w.tick;
    w.p.running = Array.from(keys.values()).some((k) => k.startsWith("Arrow"));
    w.step(new Set(keys.values()), edges);
    edges.clear();
    if (tick !== w.tick && w.tick % (w.id === 5 ? 40 : 160) === 0)
      tone(w.id === 5 ? 54 : 110, 0.6, "triangle");
    acc -= 1000 / 60;
  }
  draw(w);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
