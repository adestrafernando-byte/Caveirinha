const { World, rooms, restore } = require("./world.js");
const assert = require("node:assert/strict");
const store = {
  getItem() {
    return this.raw;
  },
  setItem(k, v) {
    this.raw = v;
  },
};
function play() {
  const g = new World(store);
  g.mode = "play";
  return g;
}
function frames(g, n, held = [], edges = []) {
  for (let i = 0; i < n; i++) g.step(new Set(held), new Set(i ? [] : edges));
}
const g = play();
g.p.x = 175;
frames(g, 12, [], [" "]);
frames(g, 6, [], [" "]);
const vy = g.p.vy;
frames(g, 1, [], [" "]);
assert(g.p.vy > vy);
frames(g, 50);
assert.equal(g.p.y, 164);
g.enter(0, 330);
frames(g, 20, [], ["j"]);
assert.equal(g.foes[0].hp, 6);
g.p.guard = 4;
g.hurt(g.foes[0]);
assert.equal(g.p.hp, 12);
assert(g.p.counter);
g.p.inv = 0;
g.p.dir = -1;
g.hurt(g.foes[0]);
assert.equal(g.p.hp, 9);
g.enter(1, 175);
frames(g, 1, [], ["e"]);
assert.equal(play().id, 1);
store.raw = "{";
assert.equal(restore(store).checkpoint, 0);
g.enter(4, 840);
g.foes = [];
frames(g, 5, ["ArrowRight"]);
assert.equal(g.id, 4);
g.enter(5);
g.p.hp = 1;
frames(g, 500);
assert.equal(g.mode, "dead");
const side = play();
side.enter(2, 375);
frames(side, 1, [], ["e"]);
assert(side.reveal);
frames(side, 18, [], [" "]);
frames(side, 36, [], [" "]);
assert.equal(side.p.y, 72);
frames(side, 1, [], ["e"]);
assert.equal(play().maxHp, 14);
side.enter(4, 743);
side.foes = [];
frames(side, 1, [], ["e"]);
frames(side, 1, [], ["e"]);
assert.equal(side.id, 1);
frames(side, 1, [], ["e"]);
assert.equal(side.id, 4);
side.enter(0);
frames(side, 1, [], ["q", "j"]);
assert.equal(side.p.attack.reach, 29);
frames(side, 16);
frames(side, 6, [], ["l"]);
assert(side.p.inv > 0);
side.enter(0);
side.p.weapon = 0;
frames(side, 16, [], ["j"]);
frames(side, 2, [], ["j"]);
assert.equal(side.p.combo, 1);
frames(side, 15);
frames(side, 2, [], ["j"]);
assert.equal(side.p.combo, 2);
store.raw = "{}";
const run = play();
run.start();
assert.equal(run.mode, "intro");
run.mode = "play";
const seen = new Set(),
  phases = new Set();
for (let i = 0; i < 12000 && run.mode !== "end"; i++) {
  const { id, p, foes, room } = run;
  seen.add(id);
  const e = foes
    .slice()
    .sort((a, b) => Math.abs(p.x - a.x) - Math.abs(p.x - b.x))[0];
  if (e?.type === 2) phases.add(e.phase);
  const dx = e?.x - p.x;
  const edges = [],
    held = [];
  let move = 1;
  if (
    run.prompt &&
    !run.prompt.includes("Voltar") &&
    !(id === 1 && run.data.checkpoint)
  )
    edges.push("e");
  if (e && Math.abs(dx) < 53) {
    move = Math.abs(dx) > 30 || dx * p.dir < 0 ? Math.sign(dx) : 0;
    if ((e.state === "wind" && e.time <= 5) || (p.guard && e.state === "live"))
      held.push("k");
    else if (!p.attack && !(e.state === "wind" && e.time < 28)) edges.push("j");
  } else if (!e && run.missing) {
    const d = room[4][0] - p.x;
    move = Math.abs(d) < 3 ? 0 : Math.sign(d);
    if (Math.abs(d) < 65 && (!p.vy || (p.jumps === 1 && p.vy > -0.6)))
      edges.push(" ");
  }
  if (move) held.push(move > 0 ? "ArrowRight" : "ArrowLeft");
  frames(run, 1, held, edges);
  assert.notEqual(run.mode, "dead", "room " + id);
}
console.log([...seen], run.mode, run.p, run.data);
assert.equal(seen.size, 7);
assert.equal(phases.size, 2);
assert.equal(run.mode, "end");
assert.equal(play().data.done, true);
