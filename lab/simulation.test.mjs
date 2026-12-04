import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ARENA, ATTACKS, createSimulation, step } from './simulation.mjs';

function advance(sim, frames, input = {}) {
  for (let frame = 0; frame < frames; frame += 1) step(sim, input);
}

function setDistantEnemies(sim) {
  for (const enemy of sim.enemies) enemy.x = ARENA.right - enemy.w;
}

test('direction changes facing and sustained movement respects the walls', () => {
  const sim = createSimulation();
  const { player } = sim;
  const start = player.x;

  advance(sim, 8, { right: true });
  assert.ok(player.x > start);
  assert.equal(player.facing, 1);

  advance(sim, 180, { left: true });
  assert.equal(player.facing, -1);
  assert.equal(player.x, ARENA.left + player.w / 2);
});

test('a second jump needs a new press and the next press gets no third jump', () => {
  const sim = createSimulation();
  const { player } = sim;
  setDistantEnemies(sim);
  advance(sim, 90);
  assert.equal(player.y, ARENA.floor);
  assert.ok(player.grounded);

  advance(sim, 10, { jump: true });
  assert.ok(player.y < ARENA.floor);
  assert.equal(player.grounded, false);
  const heldVelocity = player.vy;
  step(sim, { jump: true });
  assert.ok(player.vy > heldVelocity);

  advance(sim, 4);
  const firstVelocity = player.vy;
  step(sim, { jump: true });
  assert.ok(player.vy < firstVelocity);

  advance(sim, 4);
  const secondVelocity = player.vy;
  step(sim, { jump: true });
  assert.ok(player.vy > secondVelocity);
  advance(sim, 120);
  assert.ok(player.grounded);
});

test('whiff leaves distant target HP unchanged, while close foice hits', () => {
  const sim = createSimulation();
  const [target] = sim.enemies;
  const hp = target.hp;
  const { player } = sim;

  step(sim, { attack: true });
  advance(sim, 50);
  assert.equal(target.hp, hp);

  target.x = player.x + 34;
  target.y = player.y;
  player.facing = 1;
  step(sim, { attack: true });
  const attackId = player.attackId;
  assert.ok(ATTACKS[attackId]);
  advance(sim, 24);
  assert.equal(target.hp, hp - ATTACKS[attackId].damage);
});

test('buffered foice presses select the three authored links in order', () => {
  const sim = createSimulation();
  for (const enemy of sim.enemies) enemy.cooldown = 100;
  step(sim, { attack: true });
  assert.equal(sim.player.attackId, 'f-01');

  for (const id of ['f-01', 'f-02']) {
    const move = ATTACKS[id];
    advance(sim, move.startup + move.active + move.cancel[0] - 1);
    step(sim, { attack: true });
    assert.equal(sim.player.attackId, move.next);
  }
});

test('launch starts the airborne reaction on Quiumba but not the Guardian', () => {
  for (const [targetIndex, launches] of [[0, true], [1, false]]) {
    const sim = createSimulation();
    const target = sim.enemies[targetIndex];
    const other = sim.enemies[1 - targetIndex];
    target.x = sim.player.x + 36;
    target.cooldown = 60;
    other.x = ARENA.right - other.w;
    other.cooldown = 60;
    step(sim, { up: true, attack: true });
    assert.equal(sim.player.attackId, 'f-04');

    advance(sim, ATTACKS['f-04'].startup);
    const hit = sim.events.find(event => event.id === target.id && event.type === 'hit');
    assert.equal(hit?.launched, launches);
    assert.equal(target.grounded, !launches);
  }
});

test('guard timing distinguishes chip damage, perfect defense and an unblockable attack', () => {
  for (const [wait, unblockable, expected] of [
    [0, false, 'guard'],
    [2, false, 'parry'],
    [2, true, 'hurt'],
  ]) {
    const sim = createSimulation();
    const enemy = sim.enemies[unblockable ? 1 : 0];
    advance(sim, wait + 1, { guard: true });
    enemy.x = sim.player.x + 39;
    enemy.facing = -1;
    enemy.attackId = unblockable ? 'boss-fissure' : 'q-lunge';
    enemy.state = 'telegraph';
    enemy.stateTick = unblockable ? 36 : 25;

    step(sim, { guard: true });
    assert.ok(sim.events.some(event => event.type === expected));
    assert.equal(sim.player.hp === sim.player.maxHp, expected === 'parry');
    if (expected === 'parry') assert.ok(sim.player.counterTicks > 0);
  }
});

test('swap selects daga on a fresh press and reset restores initial state', () => {
  const sim = createSimulation();
  setDistantEnemies(sim);
  assert.equal(sim.player.weapon, 'foice');

  advance(sim, 45, { swap: true });
  assert.equal(sim.player.weapon, 'daga');
  advance(sim, 10, { right: true });
  assert.notEqual(sim.player.x, createSimulation().player.x);

  step(sim, { reset: true });
  const initial = createSimulation();
  assert.equal(sim.player.weapon, initial.player.weapon);
  assert.equal(sim.player.hp, initial.player.hp);
  assert.equal(sim.player.x, initial.player.x);
  assert.equal(sim.outcome, initial.outcome);
});
