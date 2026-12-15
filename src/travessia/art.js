const canvas = document.querySelector("canvas"),
  ctx = canvas.getContext("2d");
let c = ctx;
const ink = "#100e1c",
  gold = "#ffcf85",
  ice = "#a8f4ff",
  bone = "#fff0cf",
  red = "#fa6554";
function box(x, y, w, h, color) {
  c.fillStyle = color;
  c.fillRect(Math.round(x), Math.round(y), w, h);
}
function dot(x, y, r, color) {
  for (let i = -r; i <= r; i++) {
    let w = Math.round(Math.sqrt(r * r - i * i));
    box(x - w, y + i, 2 * w + 1, 1, color);
  }
}
function glow(x, y, r, color) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, "transparent");
  box(x - r, y - r, r * 2, r * 2, g);
}
function line(x, y, u, v, color, w = 1) {
  c.beginPath();
  c.strokeStyle = color;
  c.lineWidth = w;
  c.moveTo(x, y);
  c.lineTo(u, v);
  c.stroke();
}
function label(s, x, y, color = bone, size = 10, align = "center") {
  c.font = "bold " + size + "px Georgia,serif";
  c.textAlign = align;
  c.fillStyle = ink;
  c.fillText(s, x + 1, y + 1);
  c.fillStyle = color;
  c.fillText(s, x, y);
}
function layer(width, draw) {
  const surface = document.createElement("canvas");
  surface.width = width;
  surface.height = 236;
  c = surface.getContext("2d");
  draw();
  c = ctx;
  return surface;
}
let scenery = -1,
  sky,
  ruins,
  ground;
function prepare(w) {
  scenery = w.id;
  let seed = w.id + 21;
  const rnd = (n) => {
    seed = (seed * 16807) % 2147483647;
    return seed % n;
  };
  const tint = [
    "#917074",
    "#a68c78",
    "#6597a8",
    "#867fa0",
    "#b3514b",
    "#933f53",
    "#eab675",
  ][w.id];
  sky = layer(420, () => {
    const g = c.createLinearGradient(0, 0, 0, 188);
    g.addColorStop(0, "#100f23");
    g.addColorStop(0.77, tint);
    g.addColorStop(1, "#403245");
    box(0, 0, 420, 236, g);
    for (let i = 0; i < 130; i++) box(rnd(420), rnd(130), 1, 1, "#ffdaba77");
    glow(282, 72, 99, "#ffe7b677");
    dot(282, 72, 29, "#f9d99f");
    dot(279, 70, 25, "#efc799");
    for (let i = 0; i < 44; i++)
      box(262 + rnd(37), 54 + rnd(35), rnd(8), 2, "#bc817430");
    for (let i = 0; i < 90; i++)
      box(rnd(420), 40 + rnd(98), rnd(108), 1 + rnd(4), "#291f3a22");
    for (let x = 0; x < 420; x += 10) {
      let h = 17 + rnd(38);
      box(x, 166 - h, 12, h + 20, "#382e4366");
      for (let j = 0; j < 7; j++)
        box(x + j, 166 - h - j * 2, 13 - 2 * j, 2, "#382e4366");
    }
  });
  ruins = layer(740, () => {
    for (let x = 0; x < 740; x += 54) {
      const y = 57 + rnd(82),
        col = "#282338";
      box(x, y, 43, 185 - y, col);
      for (let i = 0; i < 22; i++) box(x + i, y - i, 44 - i * 2, 1, col);
      box(x + 21, y - 35, 2, 24, col);
      box(x + 16, y - 31, 12, 2, col);
      for (let j = 7; j < 40; j += 12) {
        dot(x + j, y + 10, 4, "#514056");
        box(x + j - 4, y + 10, 9, 31, "#514056");
        box(x + j - 2, y + 10, 5, 30, "#19192c");
        box(x + j, y + 12, 1, 23, tint);
      }
      for (let j = 0; j < 4; j++) box(x + 1, y + 44 + j * 3, 41, 1, "#171625");
    }
    for (let x = 0; x < 740; x += 7) {
      box(x, 133, 2, 59, "#191525");
      dot(x, 132, 2, "#191525");
      box(x, 126, 1, 6, "#191525");
    }
    for (let y of [141, 145, 164]) box(0, y, 740, 2, "#191525");
  });
  ground = layer(w.room[1], () => {
    for (let x = 0; x < w.room[1]; x += 36 + rnd(54)) {
      let y = 154 + rnd(27);
      dot(x, y, 12, "#524356");
      box(x - 12, y, 25, 194 - y, "#524356");
      dot(x, y + 1, 10, "#211b30");
      box(x - 10, y + 1, 21, 194 - y, "#211b30");
      box(x, y - 6, 2, 14, "#544457");
      box(x - 4, y - 2, 10, 2, "#544457");
      for (let j = 0; j < 3; j++)
        box(x - 5, y + 11 + j * 3, 11 - rnd(5), 1, "#574456");
      box(x - 16, 185, 33, 8, "#151326");
    }
    for (let x = 91; x < w.room[1]; x += 243) {
      const branch = (x, y, angle, len) => {
        let u = x + Math.sin(angle) * len,
          v = y - Math.cos(angle) * len;
        line(x, y, u, v, "#161323", Math.ceil(len / 8));
        if (len > 6) {
          branch(u, v, angle - 0.21 - rnd(52) / 100, len * 0.69);
          branch(u, v, angle + 0.46, len * 0.73);
        }
      };
      branch(x, 193, -0.09, 52);
    }
    for (let i = 0; i < 900; i++)
      box(rnd(w.room[1]), 186 + rnd(8), 1 + rnd(4), rnd(8), "#110f1c");
    box(0, 193, w.room[1], 43, ink);
    for (const [x, y, width] of [...w.room[2], [0, 193, w.room[1]]]) {
      for (let j = 0; j < (y === 193 ? 4 : 1); j++) {
        for (let k = 0; k < width; k += 22) {
          let u = x + k,
            v = y + j * 11,
            b = Math.min(width - k, 21);
          box(u, v, b, 11, ink);
          box(u, v, b, 9, ["#342b40", "#453649", "#282438"][rnd(3)]);
          box(u, v, b, 1, j ? "#534352" : "#b89982");
          box(u, v + 2, b, 1, "#6b5358");
          for (let f = 0; f < 7; f++)
            box(u + rnd(b), v + 3 + rnd(6), 2, 1, "#17142b77");
          if (y < 193) box(u + 3, v + 10, 3, rnd(10), ink);
        }
      }
    }
  });
}
function candle(x, y, t, color = gold) {
  glow(x, y - 6, 28, color + "88");
  box(x - 1, y - 6, 3, 6, "#da9870");
  dot(x, y - 8, 2, color);
  box(x, y - 10 + Math.sin(t / 5), 1, 4, bone);
}
function skull(x, y, color = bone) {
  box(x - 6, y - 4, 13, 9, ink);
  box(x - 4, y - 6, 9, 13, ink);
  box(x - 5, y - 3, 11, 7, color);
  box(x - 3, y - 5, 8, 9, color);
  box(x - 2, y + 3, 6, 3, color);
  box(x - 3, y, 3, 3, ink);
  box(x + 3, y, 3, 3, ink);
  box(x + 1, y + 3, 1, 2, ink);
}
function soul(x, y, col, angel = false) {
  glow(x, y - 16, 38, col + "88");
  if (angel)
    for (let d of [-1, 1])
      for (let j = 0; j < 8; j++)
        line(
          x + d * 5,
          y - 20 + j * 2,
          x + d * (28 - j),
          y - 42 + j * 5,
          bone,
          3,
        );
  for (let i = 0; i < 19; i++)
    box(x - 3 - i / 4, y - 19 + i, 6 + Math.floor(i / 2), 1, col);
  dot(x, y - 22, 6, ink);
  box(x - 6, y - 22, 4, 11, ink);
  box(x - 2, y - 23, 7, 7, bone);
  box(x + 2, y - 21, 1, 2, ink);
  if (angel) {
    box(x - 9, y - 32, 18, 2, gold);
    glow(x, y - 26, 17, gold + "88");
  }
}
function hero(p, t) {
  c.save();
  c.translate(Math.round(p.x), Math.round(p.y));
  c.scale(p.dir, 1);
  if (p.roll) {
    c.translate(0, -13);
    c.rotate(-p.roll * 0.29);
    c.translate(0, 13);
  }
  const a = p.attack,
    bob = p.vy ? 2 : Math.round(Math.sin(t / 13)),
    s = p.vy ? 4 : p.running ? Math.round(5 * Math.sin(t * 0.34)) : 0;
  if (p.inv && t % 6 < 2) c.globalAlpha = 0.55;
  for (let d of [-1, 1]) {
    line(0, -12, d * (3 + s), -2, ink, 5);
    box(d * (3 + s) - 2, -3, 7, 3, "#755048");
  }
  box(-7, -21 + bob, 14, 15, ink);
  box(-4, -18 + bob, 3, 10, "#382e44");
  for (let i = 0; i < 15; i++)
    box(
      -7 - i,
      -19 + i * 0.55 + Math.sin(i / 3 + t * 0.14) * 2,
      2,
      5,
      "#ab273a",
    );
  box(-7, -21 + bob, 15, 4, "#dc4941");
  box(-6, -10, 13, 2, gold);
  skull(1, -27 + bob);
  box(-10, -32 + bob, 21, 3, ink);
  box(-6, -40 + bob, 13, 9, ink);
  box(-6, -35 + bob, 13, 2, "#af3742");
  let angle = p.guard ? 0.2 : 0.44;
  if (a)
    angle =
      a.age < a.wind
        ? (-0.8 * a.age) / a.wind
        : a.age < a.wind + a.live
          ? 0.65 + (1.58 * (a.age - a.wind)) / a.live
          : 2.2 - (1.76 * (a.age - a.wind - a.live)) / a.rest;
  const length = a ? a.reach - 8 : p.weapon ? 12 : 28;
  c.save();
  c.translate(6, -15);
  c.rotate(angle);
  box(-1, -length, 3, length + 12, "#9a6c47");
  box(0, -length, 1, length + 9, gold);
  if (!p.weapon) {
    for (let i = 0; i < 21; i++)
      box(i, -length - 3 + i * i * 0.025, 1, 5 - i * 0.18, ice);
  } else box(-2, -length - 3, 5, length, ice);
  c.restore();
  dot(6, -15, 2, bone);
  if (p.guard) {
    glow(11, -18, 21, "#86edff77");
    box(12, -32, 2, 27, p.guard <= 7 ? bone : ice);
  }
  if (a && a.age >= a.wind && a.age < a.wind + a.live) {
    c.beginPath();
    c.ellipse(0, -17, a.reach, 20, 0, -1.5, 1.25);
    c.strokeStyle = ice;
    c.lineWidth = 3;
    c.stroke();
  }
  c.restore();
}
function enemyArt(e, t) {
  const x = Math.round(e.x),
    b = e.type === 2,
    h = b ? 61 : e.type ? 33 : 22;
  const wind = e.state === "wind",
    live = e.state === "live",
    col = e.flash
      ? bone
      : e.phase === 2
        ? red
        : e.type === 1
          ? "#c19ed6"
          : "#a77977";
  if (wind || live) {
    let left = e.kind === 1 ? e.target - 30 : x,
      width = [102, 60, b ? 160 : 99][e.kind];
    if (e.kind === 2 && live) {
      width = b ? 64 : 38;
      left = x - (e.dir * width) / 2;
    }
    if (e.kind !== 1 && e.dir < 0) left -= width;
    box(left, 190, width, 3, wind ? gold : red);
    if (live)
      box(
        left,
        193 - [39, 22, 29][e.kind],
        width,
        [39, 22, 29][e.kind],
        "#ff574a88",
      );
    label(["VARREDURA", "FISSURA", "AVANÇO"][e.kind], x, 175 - h, gold, 9);
  }
  c.save();
  c.translate(x, 193);
  c.scale(e.dir, 1);
  if (wind) c.scale(1.2, 0.82);
  if (b) c.scale(2, 2);
  const y = b ? -30 : -h;
  for (let i = -10; i <= 10; i++)
    box(
      i,
      y + 6 + Math.abs(i) * 0.55,
      1,
      -y - 7 - Math.abs(i) * 0.55 + Math.sin(i + t * 0.14) * 3,
      ink,
    );
  for (let i = -8; i <= 8; i += 4) line(i / 2, y + 10, i, -3, col, 1);
  if (b)
    for (let j = -4; j <= 4; j++)
      line(j, y + 3, j * 3, y - 7 - Math.abs(j), gold, 1);
  skull(1, y + 4, col);
  box(3, y + 4, 4, 2, red);
  line(6, y + 12, live ? 25 : 14, wind ? y - 6 : -5, col, 4);
  c.restore();
  if (!b) {
    box(x - 12, 182 - h, 24, 2, ink);
    box(x - 12, 182 - h, (24 * e.hp) / e.max, 2, red);
  }
}
function draw(w) {
  if (scenery !== w.id) prepare(w);
  const t = w.tick,
    p = w.p,
    x = Math.round(w.camera);
  c.drawImage(sky, 0, 0);
  c.drawImage(ruins, -Math.round(x * 0.38), 0);
  for (let i = 0; i < 9; i++)
    glow(
      ((i * 78 + t * 0.19) % 650) - 90,
      163 + Math.sin(i + t * 0.01) * 18,
      94,
      "#b7bcc32c",
    );
  c.save();
  c.translate(-x, 0);
  c.drawImage(ground, 0, 0);
  for (let u = 66; u < w.room[1]; u += 156) candle(u, 193, t + u);
  if (w.id === 0) {
    soul(21, 193, "#825266");
    candle(39, 193, t);
    candle(44, 193, t);
  }
  if (w.id === 1 || w.id === 4) {
    let u = w.id === 1 ? 175 : 743;
    box(u - 5, 99, 10, 94, ink);
    box(u - 28, 118, 56, 10, ink);
    box(u - 2, 102, 2, 85, gold);
    box(u - 23, 121, 47, 2, gold);
    glow(u, 121, 57, gold + "66");
    candle(u - 17, 193, t);
    if (w.id === 1 && w.shortcut) label("↪ Pátio", 337, 134, gold);
  }
  if (w.id === 6) {
    for (let i = -6; i <= 6; i++) {
      let h = 125 - i * i;
      box(425 + i * 10, 193 - h, 3, h, gold);
    }
    glow(425, 122, 104, "#ffdf8dcc");
    soul(444, 176, gold, true);
  }
  if (w.secret && w.reveal) {
    const [u, v] = w.secret;
    glow(u, v, 38, "#77ffee99");
    box(u - 32, v, 64, 3, ice);
    box(u - 30, v + 3, 60, 5, "#425069");
    label("♥", u, v - 9, bone, 16);
  }
  if (w.room[4]) {
    let [u, v] = w.room[4];
    glow(u, v - 12, 39, w.missing ? "#74ecff99" : "#ffbf5799");
    candle(u, v, t, w.missing ? ice : gold);
    if (w.missing) label("✦", u, v - 21, ice, 14);
  }
  for (let i = 0; i < 49; i++)
    box(
      x + ((i * 113 + t * 0.16) % 420),
      193 - ((t * 0.28 + i * 47) % 155),
      1,
      2,
      i % 3 ? gold : ice,
    );
  if (!w.data.done) soul(w.girl, 182 + Math.sin(t / 19) * 4, ice);
  for (const e of w.foes) enemyArt(e, t);
  const cat = Math.round(w.cat),
    y = 193;
  box(cat - 8, y - 9, 14, 8, ink);
  box(cat + 1, y - 14, 9, 10, ink);
  for (let j of [1, 8]) {
    box(cat + j, y - 17, 2, 5, ink);
    box(cat + j + 1, y - 11, 2, 2, gold);
  }
  for (let i = 0; i < 12; i++)
    box(cat - 8 - Math.sin(i * 0.22) * 6, y - 6 - i, 2, 2, ink);
  if (w.alert) label("!", cat, y - 20, gold, 13);
  hero(p, t);
  for (const s of w.dust) box(s.x, s.y, 2, 2, s.color);
  c.restore();
  box(0, 0, 420, 25, "#0d0c19dc");
  for (let i = 0; i < w.maxHp; i++)
    box(10 + i * 8, 7, 6, 5, i < p.hp ? "#ee6556" : "#453545");
  label(
    (p.weapon ? "Daga" : "Foice") + (p.attack ? "  × " + (p.combo + 1) : ""),
    10,
    22,
    bone,
    9,
    "left",
  );
  label(w.room[0], 210, 17, gold, 13);
  label(
    "Chamas   " +
      [1, 2, 4].map((v) => (w.data.flames & v ? "◆" : "◇")).join(" "),
    408,
    16,
    gold,
    11,
    "right",
  );
  if (w.unsaved) label("Sem gravação local", 210, 53, red);
  if (w.id === 5 && w.foes.length) {
    let e = w.foes[0];
    box(110, 39, 200, 4, ink);
    box(110, 39, (200 * e.hp) / e.max, 4, red);
    label("Guardião do Esquecimento  •  " + e.phase, 210, 36);
  }
  const msg =
    w.prompt ||
    (w.timer
      ? w.msg
      : w.id === 0
        ? "→   Caminhe    •    J   Golpe    •    K   Defesa    •    L   Esquiva"
        : w.missing
          ? "Siga o Gato   •   Salte duas vezes até a luz"
          : w.id === 6
            ? "Conduza a garota até o anjo"
            : w.id === 5 && !w.data.boss
              ? "Garota abrigada    •    Salte sobre a fissura"
              : "Siga à direita   →");
  box(0, 205, 420, 31, "#100e1ce0");
  label(msg, 210, 224, w.prompt ? ice : bone, 11);
  overlay(w);
}
