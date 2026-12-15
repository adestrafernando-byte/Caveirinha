const rooms = [
  // nome, largura, plataformas [x,y,largura], inimigos, chama
  [
    "Alameda",
    960,
    [
      [155, 164, 100],
      [555, 150, 92],
    ],
    [[370, 0]],
  ],
  ["Cruzeiro", 520, [[295, 145, 85]], []],
  [
    "Jazigos",
    1000,
    [
      [260, 151, 98],
      [415, 103, 95],
      [560, 62, 95],
      [720, 122, 92],
    ],
    [
      [180, 0],
      [788, 1],
    ],
    [610, 62],
  ],
  [
    "Ossário",
    1080,
    [
      [260, 127, 82],
      [460, 54, 80],
      [645, 120, 94],
      [847, 68, 100],
    ],
    [
      [205, 1],
      [693, 0],
    ],
    [900, 68],
  ],
  [
    "Pátio das Grades",
    850,
    [
      [120, 135, 80],
      [305, 98, 85],
      [504, 136, 86],
    ],
    [
      [380, 0],
      [575, 1],
    ],
    [345, 98],
  ],
  ["Arena", 480, [], [[358, 2]]],
  ["Portão Dourado", 550, [], []],
];
const floor = 193,
  key = "bluewolf.travessia.1";
const clamp = (v, a, b) => Math.max(a, Math.min(v, b));
const secrets = {
  2: [375, 72, "Nicho das promessas"],
  3: [610, 70, "Terraço das cinzas"],
};
const fresh = () => ({
  v: 1,
  flames: 0,
  secrets: 0,
  checkpoint: 0,
  boss: false,
  done: false,
  seen: 1,
});
function restore(storage) {
  try {
    const d = JSON.parse(storage.getItem(key));
    if (
      d.v === 1 &&
      [0, 1, 4].includes(d.checkpoint) &&
      [0, 1, 2, 3].includes(d.secrets) &&
      Number.isInteger(d.flames) &&
      d.flames >= 0 &&
      d.flames <= 7 &&
      typeof d.done === "boolean" &&
      typeof d.boss === "boolean" &&
      (!d.done || d.boss) &&
      (!d.boss || d.flames === 7) &&
      Number.isInteger(d.seen)
    )
      return d;
  } catch {}
  return fresh();
}
const moves = [
  [
    [8, 4, 11, 48, 2],
    [7, 4, 10, 51, 2],
    [13, 5, 18, 62, 5],
  ],
  [
    [4, 3, 7, 29, 1],
    [3, 4, 9, 34, 3],
  ],
];
class World {
  constructor(storage, sound = () => {}) {
    this.storage = storage;
    this.sound = sound;
    this.data = restore(storage);
    this.tick = 0;
    this.mode = "menu";
    this.enter(this.data.checkpoint);
  }
  save() {
    try {
      this.storage.setItem(key, JSON.stringify(this.data));
    } catch {
      this.unsaved = true;
    }
  }
  say(msg, n = 120) {
    this.msg = msg;
    this.timer = n;
  }
  get maxHp() {
    return 12 + 2 * ((this.data.secrets & 1) + (this.data.secrets >> 1));
  }
  get secret() {
    return secrets[this.id] && !(this.data.secrets & (1 << (this.id - 2)))
      ? secrets[this.id]
      : null;
  }
  enter(
    id,
    x = id === 4 && this.shortcut
      ? 696
      : id === 1 && this.data.checkpoint === 1
        ? 175
        : 48,
  ) {
    this.id = id;
    this.room = rooms[id];
    this.data.seen |= 1 << id;
    this.p = {
      x,
      y: floor,
      hp: this.p?.hp ?? this.maxHp,
      dir: x > this.room[1] / 2 ? -1 : 1,
      vy: 0,
      jumps: 0,
      weapon: this.p?.weapon || 0,
      inv: 0,
      roll: 0,
      guard: 0,
      combo: 0,
      chain: 0,
      buffer: 0,
      jump: 0,
      coyote: 5,
    };
    this.camera = clamp(x - 210, 0, this.room[1] - 420);
    this.cat = x - 21;
    this.girl = x - 44;

    this.dust = [];
    this.stop = 0;
    this.alert = false;
    this.timer = 0;
    this.reveal = false;
    this.foes = this.room[3]
      .filter(() => id !== 5 || !this.data.boss)
      .map(([x, type]) => {
        const max = [8, 10, 68][type];
        return {
          x,
          type,
          max,
          hp: max,
          dir: -1,
          phase: 1,
          state: "walk",
          time: 32,
          cycle: 0,
          flash: 0,
        };
      });
    this.sound(330, 0.32);
  }
  start(restart = false) {
    if (restart) {
      this.data = fresh();
      this.p = null;
      this.enter(0);
      this.save();
    }
    this.mode = this.data.done
      ? "end"
      : this.data.checkpoint
        ? "play"
        : "intro";
  }
  get missing() {
    return this.room[4] && !(this.data.flames & (1 << (this.id - 2)));
  }
  get near() {
    return (
      this.missing &&
      Math.abs(this.p.x - this.room[4][0]) < 32 &&
      Math.abs(this.p.y - this.room[4][1]) < 23
    );
  }
  get shortcut() {
    return this.data.checkpoint === 4;
  }
  get prompt() {
    const x = this.p.x;
    if (this.secret && Math.abs(x - this.secret[0]) < 70) {
      if (!this.reveal) return "E   •   Ouvir o Gato";
      if (
        Math.abs(this.p.y - this.secret[1]) < 16 &&
        Math.abs(x - this.secret[0]) < 32
      )
        return "E   •   " + this.secret[2];
    }
    if (this.near) return "E   •   Acender chama";
    if (this.id === 1 && Math.abs(x - 175) < 50)
      return "E   •   Descansar no Cruzeiro";
    if (this.id === 1 && this.shortcut && Math.abs(x - 337) < 45)
      return "E   •   Atalho ao Pátio";
    if (this.id === 4 && Math.abs(x - 743) < 45 && !this.foes.length)
      return this.shortcut
        ? "E   •   Voltar ao Cruzeiro"
        : "E   •   Abrir atalho e salvar";
    if (this.id === 6 && x > 330) return "E   •   Entregar a alma";
    return "";
  }
  interact() {
    if (!this.prompt) return;
    if (this.secret && Math.abs(this.p.x - this.secret[0]) < 70) {
      if (!this.reveal) {
        this.reveal = true;
        this.say("O Gato revelou uma passagem acima.");
      } else {
        this.data.secrets |= 1 << (this.id - 2);
        this.p.hp = this.maxHp;
        this.say("Lembrança recuperada   •   Vida +2");
      }
    } else if (this.near) {
      this.data.flames |= 1 << (this.id - 2);
      this.say("Uma luz a mais no caminho.");
    } else if (this.id === 6) {
      this.mode = "delivery";
      this.arrival = 0;
    } else if (this.id === 1 && this.p.x > 250) this.enter(4, 696);
    else if (this.id === 4 && this.shortcut) this.enter(1, 337);
    else {
      this.p.hp = this.maxHp;
      this.data.checkpoint = Math.max(this.data.checkpoint, this.id);
      this.say(
        this.id === 1
          ? "Garota  ·  É por aqui?     Gato  ·  Miau…"
          : "Atalho aberto. A garota espera no abrigo.",
        180,
      );
    }
    this.save();
    this.sound(660, 0.7);
  }
  burst(x, y, color, n = 12) {
    for (let i = 0; i < n; i++)
      this.dust.push({
        x,
        y,
        color,
        vx: Math.cos(i * 4) * i * 0.22,
        vy: -Math.random() * 3,
        life: 22,
      });
  }
  strike() {
    const p = this.p;
    p.combo = p.chain ? (p.combo + 1) % moves[p.weapon].length : 0;
    const [wind, live, rest, reach, power] = moves[p.weapon][p.combo];
    const air = p.y < floor && p.vy !== 0;
    p.attack = {
      wind: air ? 5 : wind,
      live,
      rest,
      reach,
      power: power + (p.counter ? 4 : 0),
      age: 0,
      hits: new Set(),
      air,
    };
    p.chain = p.buffer = p.counter = 0;
  }
  combat() {
    const p = this.p,
      a = p.attack;
    if (!a) return;
    a.age++;
    if (a.age === a.wind) this.sound(p.weapon ? 320 : 130, 0.13, "triangle");
    if (a.age >= a.wind && a.age < a.wind + a.live) {
      for (const e of this.foes) {
        const dx = (e.x - p.x) * p.dir,
          r = e.type === 2 ? 19 : 9;
        if (
          dx < -r ||
          dx > a.reach + r ||
          p.y < floor - r * 2 - (a.air ? 16 : 6) ||
          a.hits.has(e)
        )
          continue;
        a.hits.add(e);
        const execution = e.hp <= 2 && Math.abs(dx) < 36;
        e.hp -= execution ? 8 : a.power;
        e.flash = 8;
        this.stop = execution ? 10 : a.power >= 4 ? 7 : 4;
        this.burst(e.x, floor - 18, "#ffd78c", execution ? 24 : 12);
        this.sound(execution ? 49 : 81, 0.19, "sawtooth");
        if (execution) this.say("Execução", 48);
        if (e.hp <= 0 && e.type === 2) {
          this.data.boss = true;
          this.save();
          this.say("O caminho está livre. Ao portão!", 180);
        }
      }
      this.foes = this.foes.filter((e) => e.hp > 0);
    }
    if (
      a.age >= a.wind + a.live + a.rest ||
      (p.buffer &&
        a.age >= a.wind + a.live + 3 &&
        p.combo < moves[p.weapon].length - 1)
    ) {
      p.attack = null;
      p.chain = 18;
    }
  }
  hurt(e) {
    const p = this.p;
    if (p.inv) return;
    const front = (e.x - p.x) * p.dir >= 0;
    if (front && p.guard >= 3 && p.guard <= 7) {
      e.state = "rest";
      e.time = 82;
      p.counter = 40;
      p.inv = 22;
      this.burst(p.x, p.y - 20, "#abffff");
      this.sound(990, 0.4);
      this.say("Defesa perfeita   ·   J contra-ataca", 52);
      return;
    }
    p.hp -= front && p.guard >= 3 ? 1 : e.type === 2 ? 4 : 3;
    p.inv = 55;
    p.attack = null;
    p.chain = 0;
    this.burst(p.x, p.y - 16, "#ff6359");
    this.sound(60, 0.3, "square");
    if (p.hp <= 0) this.mode = "dead";
  }
  enemy(e) {
    const p = this.p,
      boss = e.type === 2,
      dx = p.x - e.x,
      d = Math.abs(dx);
    if (e.flash) e.flash--;
    if (boss && e.hp <= 34 && e.phase === 1) {
      e.phase = 2;
      e.cycle = 2;
      e.state = "rest";
      e.time = 75;
      this.say("A terra vai se abrir…", 70);
      return;
    }
    e.time--;
    if (e.state === "rest") {
      if (e.time <= 0) e.state = "walk";
      return;
    }
    if (e.state === "walk") {
      e.dir = Math.sign(dx) || 1;
      if (d > 215 && !boss) return;
      if (d > (e.type === 1 ? 142 : boss ? 85 : 49))
        e.x += e.dir * (boss ? 1.02 : 0.72);
      else if (
        e.time <= 0 &&
        !this.foes.some((o) => o.state === "wind" || o.state === "live")
      ) {
        e.kind = boss
          ? [0, 1, 2, 1][e.cycle++ % (e.phase === 1 ? 2 : 4)]
          : e.type === 1
            ? 1
            : 2;
        e.state = "wind";
        e.time = (boss ? 52 : 39) - (e.phase - 1) * 12;
        e.target = p.x;
        this.sound([141, 210, 93][e.kind], 0.27);
      }
      return;
    }
    if (e.state === "wind") {
      if (e.time > 0) return;
      e.state = "live";
      e.time = e.kind === 2 ? 16 : 9;
      e.hit = false;
    }
    if (e.kind === 2)
      e.x = clamp(e.x + e.dir * (boss ? 8 : 5), 17, this.room[1] - 17);
    const contact =
      e.kind === 1
        ? Math.abs(p.x - e.target) < 30 && p.y > floor - 22
        : e.kind === 0
          ? dx * e.dir >= -10 && d < 102 && p.y > floor - 39
          : Math.abs(p.x - e.x) < (boss ? 32 : 19) && p.y > floor - 29;
    if (contact && !e.hit) {
      e.hit = true;
      this.hurt(e);
    }
    if (e.time <= 0) {
      e.state = "rest";
      e.time = boss && e.phase === 2 ? 25 : 48;
    }
  }
  step(held = new Set(), tap = new Set()) {
    if (this.mode === "delivery") {
      this.girl += (425 - this.girl) * 0.055;
      if (++this.arrival >= 110) {
        this.mode = "end";
        this.data.done = true;
        this.save();
      }
      return;
    }
    if (this.mode !== "play") return;
    const p = this.p,
      down = (k) => held.has(k),
      hit = (k) => tap.has(k);
    if (hit("j")) p.buffer = 10;
    if (hit(" ")) p.jump = 7;
    if (this.stop) {
      this.stop--;
      return;
    }
    this.tick++;
    if (this.timer) this.timer--;
    for (const k of ["inv", "chain", "counter", "roll", "coyote"])
      if (p[k]) p[k]--;
    const move = Number(down("ArrowRight")) - Number(down("ArrowLeft"));
    if (!p.roll && !p.attack) {
      if (move) p.dir = move;
      if (hit("q")) {
        p.weapon ^= 1;
        p.chain = 0;
      }
      if (hit("l")) {
        p.roll = 23;
        p.chain = 0;
        this.sound(99, 0.12);
      } else if (p.buffer) this.strike();
    }
    p.guard = down("k") && !p.roll && !p.attack ? p.guard + 1 : 0;
    if (p.buffer) p.buffer--;
    if (p.roll === 20) p.inv = Math.max(12, p.inv);
    if (p.jump && !p.roll && (p.coyote || p.jumps < 2)) {
      p.jumps = p.coyote ? 1 : 2;
      p.jump = p.coyote = 0;
      p.vy = -7.5;
      this.sound(260, 0.08);
      this.burst(p.x, p.y, "#aac4d6", 6);
    }
    if (p.jump) p.jump--;
    p.x += p.roll
      ? p.roll > 9 && p.roll <= 21
        ? p.dir * 4.5
        : 0
      : move * (p.guard ? 0.72 : p.attack ? 1.1 : 2.12);
    const before = p.y;
    p.vy += 0.4;
    p.y += p.vy;
    const ledges =
      this.reveal && this.secret
        ? [[this.secret[0] - 32, this.secret[1], 64]]
        : [];
    for (const [x, y, w] of [
      ...ledges,
      ...this.room[2],
      [-100, floor, this.room[1] + 200],
    ]) {
      if (p.x >= x - 6 && p.x <= x + w + 6 && before <= y && p.y >= y) {
        p.y = y;
        p.vy = 0;
        p.jumps = 0;
        p.coyote = 6;
        if (move && this.tick % 17 === 0) this.sound(72, 0.05);
      }
    }
    this.combat();
    for (const e of this.foes) this.enemy(e);
    if (this.mode !== "play") return;
    const danger = this.foes.some((e) => Math.abs(p.x - e.x) < 140);
    const clue = this.missing && Math.abs(this.room[4][0] - p.x) < 130;
    if ((danger || clue) && !this.alert) this.sound(760, 0.17);
    this.alert =
      danger || clue || !!(this.secret && Math.abs(p.x - this.secret[0]) < 85);
    this.cat +=
      ((clue ? this.room[4][0] : p.x + (danger ? 26 : -24) * p.dir) -
        this.cat) *
      0.09;
    this.girl +=
      ((this.id === 5 && !this.data.boss ? 22 : p.x - 45 * p.dir) - this.girl) *
      0.05;
    if (hit("e") && this.prompt) {
      this.interact();
      return;
    }
    if (p.x < 9 && this.id > 0 && !(this.id === 5 && !this.data.boss)) {
      this.enter(this.id - 1, rooms[this.id - 1][1] - 30);
      return;
    }
    if (p.x > this.room[1] - 9 && this.id < 6) {
      if (this.foes.length) this.say("Derrote os espíritos para prosseguir.");
      else if (this.id === 4 && this.data.flames !== 7)
        this.say("Ainda faltam chamas. Consulte o mapa.");
      else {
        this.enter(this.id + 1, 48);
        return;
      }
    }
    p.x = clamp(p.x, 9, this.room[1] - 9);
    this.camera +=
      (clamp(p.x - 210, 0, this.room[1] - 420) - this.camera) * 0.14;
    this.dust = this.dust.filter((s) => {
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.18;
      return --s.life;
    });
  }
}
if (typeof module !== "undefined") module.exports = { World, rooms, restore };
