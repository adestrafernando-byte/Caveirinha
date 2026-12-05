import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ARENA, ATTACKS, DODGE_TICKS, WEAPONS, createSimulation, step } from './simulation.mjs';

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

test('running reaches full pace promptly, reverses, and brakes without drift', () => {
  const sim = createSimulation();
  setDistantEnemies(sim);
  advance(sim, 4, { right: true });
  assert.ok(sim.player.vx >= 4.8);
  advance(sim, 3, { left: true });
  assert.ok(sim.player.vx < 0);
  advance(sim, 5);
  assert.equal(sim.player.vx, 0);
  const stopped = sim.player.x;
  advance(sim, 5);
  assert.equal(sim.player.x, stopped);
});

test('the grounded jump clears the first platform height and a tap is shorter', () => {
  function apex(hold) {
    const sim = createSimulation();
    setDistantEnemies(sim);
    let top = sim.player.y;
    for (let tick = 0; tick < 30; tick++) {
      step(sim, { jump: tick < hold });
      top = Math.min(top, sim.player.y);
    }
    return top;
  }
  assert.ok(apex(30) < ARENA.platforms[0].y);
  assert.ok(apex(1) - apex(30) >= 30);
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

test('an early combo tap survives until the first valid link without repeating itself', () => {
  const sim = createSimulation();
  setDistantEnemies(sim);
  step(sim, { attack: true });
  step(sim);
  step(sim, { attack: true });
  const first = ATTACKS['f-01'];
  advance(sim, first.startup + first.active + first.cancel[0] - 3);
  assert.equal(sim.player.attackId, 'f-02');
  advance(sim, 30);
  assert.equal(sim.player.attackId, null);
});

test('a short dive lands and hits once without waiting for the full startup', () => {
  const sim = createSimulation();
  const { player, enemies: [enemy] } = sim;
  Object.assign(player, { y: ARENA.floor - 3, vy: 2, grounded: false, state: 'fall' });
  enemy.x = player.x + 37;
  enemy.cooldown = 60;
  const events = [];
  for (let tick = 0; tick < 27; tick++) {
    step(sim, tick === 0 ? { attack: true, down: true } : {});
    events.push(...sim.events);
  }
  assert.equal(events.filter(event => event.type === 'swing' && event.attackId === 'f-06').length, 1);
  assert.equal(events.filter(event => event.type === 'hit' && event.attackId === 'f-06').length, 1);
  assert.ok(events.some(event => event.type === 'land' && event.attackId === 'f-06' && event.speed > 0));
  assert.ok(player.grounded);
});

test('a roll evades one overlapping eligible swing and can exit early to a buffered jump', () => {
  const sim = createSimulation();
  const { player, enemies: [enemy] } = sim;
  Object.assign(enemy, {
    x: player.x + 59, attackId: 'q-lunge', state: 'telegraph', stateTick: 23, facing: -1,
  });
  step(sim, { dodge: true });
  assert.equal(player.state, 'dodge');
  step(sim);
  step(sim);
  assert.ok(sim.events.some(event => event.type === 'evade'));
  advance(sim, DODGE_TICKS - 7);
  step(sim, { jump: true });
  assert.equal(player.state, 'jump');
  assert.equal(player.hp, player.maxHp);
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

test('tap and charge release use weapon-specific heavy attacks, with one charged contact', () => {
  for (const weapon of ['foice', 'daga']) {
    const settings = WEAPONS[weapon];
    for (const [hold, charged] of [[1, false], [settings.chargeMax + 1, true]]) {
      const sim = createSimulation({ player: { weapon } });
      const target = sim.enemies[0];
      target.x = sim.player.x + 38;
      target.cooldown = 150;
      const events = [];
      for (let tick = 0; tick < hold + 30; tick++) {
        step(sim, { heavy: tick < hold });
        events.push(...sim.events);
      }
      const contacts = events.filter(event => event.type === 'hit' && event.id === target.id);
      assert.equal(contacts.length, 1);
      assert.equal(contacts[0].attackId, settings.heavy);
      assert.equal(contacts[0].charged, charged);
      assert.equal(contacts[0].weight, settings.weight);
      assert.equal(contacts[0].damage, Math.round(ATTACKS[settings.heavy].damage * (charged ? settings.maxPower : 1)));
      assert.equal(events.filter(event => event.type === 'charge-ready').length, Number(charged));
    }
  }
});

test('roll cancels charging without spending or releasing a heavy attack', () => {
  const sim = createSimulation();
  setDistantEnemies(sim);
  advance(sim, 10, { heavy: true });
  assert.equal(sim.player.state, 'charge');
  assert.ok(sim.player.chargeRatio > 0);
  step(sim, { heavy: true, dodge: true });
  assert.equal(sim.player.state, 'dodge');
  assert.equal(sim.player.chargeRatio, 0);
  advance(sim, DODGE_TICKS + 5);
  assert.equal(sim.player.attackId, null);
});

test('foice branches to upward and weighted hits, and daga branches to its advancing strike', () => {
  const branches = [
    ['foice', 'f-01', { up: true }, 'f-04'],
    ['foice', 'f-01', { down: true }, 'f-08'],
    ['daga', 'd-01', { right: true }, 'd-04'],
  ];
  for (const [weapon, opening, direction, followup] of branches) {
    const sim = createSimulation({ player: { weapon } });
    setDistantEnemies(sim);
    step(sim, { attack: true });
    step(sim);
    step(sim, { attack: true, ...direction });
    const move = ATTACKS[opening];
    advance(sim, move.startup + move.active + move.cancel[0] - 3);
    assert.equal(sim.player.attackId, followup);
  }
});

test('a custom campaign room retains player loadout and control after its clear', () => {
  const sim = createSimulation({
    arena: { floor: 380, right: 500, platforms: [] }, spawnX: 90,
    enemies: [], player: { hp: 53, maxHp: 80, weapon: 'daga' }, campaign: true,
  });
  step(sim);
  assert.ok(sim.cleared);
  assert.equal(sim.outcome, 'playing');
  assert.equal(sim.events.filter(({ type }) => type === 'victory').length, 1);
  advance(sim, 100, { right: true });
  assert.equal(sim.events.filter(({ type }) => type === 'victory').length, 0);
  assert.equal(sim.player.x, 500 - sim.player.w / 2);
  assert.equal(sim.player.y, 380);
  assert.equal(sim.player.hp, 53);
  assert.equal(sim.player.weapon, 'daga');
});

test('the campaign can unlock double jump while the simulation is live', () => {
  const sim = createSimulation({ player: { canDoubleJump: false }, enemies: [], campaign: true });
  advance(sim, 5, { jump: true });
  step(sim);
  step(sim, { jump: true });
  assert.equal(sim.player.jumps, 1);
  assert.ok(!sim.events.some(({ type }) => type === 'jump'));
  step(sim);
  sim.player.canDoubleJump = true;
  step(sim, { jump: true });
  assert.equal(sim.player.jumps, 2);
});

test('Sombra attacks sooner and Golem telegraphs a heavier unblockable strike', () => {
  const enemies = ['sombra', 'golem'].map(kind => ({ id: kind, kind, x: 177, width: 36, height: 44, hp: 50 }));
  const sim = createSimulation({ enemies });
  step(sim);
  const [shadow, golem] = sim.enemies;
  assert.equal(shadow.attackId, 'shadow-rush');
  assert.equal(golem.attackId, 'golem-slam');
  assert.equal(golem.unblockable, true);
  advance(sim, 17);
  assert.equal(shadow.state, 'attack');
  assert.equal(golem.state, 'telegraph');
});

test('a braced Golem absorbs light damage while heavy damage passes', () => {
  const create = () => createSimulation({
    enemies: [{ id: 'vigia', kind: 'golem', x: 163, width: 54, height: 77, hp: 100 }],
  });
  const light = create();
  const contact = [];
  step(light, { attack: true });
  for (let tick = 0; tick < 14; tick++) {
    step(light);
    contact.push(...light.events.filter(event => event.type === 'hit'));
  }
  assert.equal(contact[0]?.absorbed, true);
  assert.equal(contact[0].damage, Math.round(ATTACKS['f-01'].damage * 0.45));
  const heavy = create();
  step(heavy, { heavy: true });
  for (let tick = 0; tick < 24; tick++) {
    step(heavy);
    contact.push(...heavy.events.filter(event => event.type === 'hit'));
  }
  assert.equal(contact[1]?.absorbed, false);
  assert.equal(contact[1].damage, ATTACKS['f-08'].damage);
});

test('down plus heavy targets a nearby staggered minor foe for a single finisher', () => {
  const sim = createSimulation({
    enemies: [
      { id: 'finishable', kind: 'sombra', x: 160, width: 35, height: 44, hp: 35 },
      { id: 'protected', kind: 'golem', x: 165, width: 39, height: 48, hp: 44 },
    ],
  });
  const [target, other] = sim.enemies;
  Object.assign(target, { hp: 6, state: 'hurt', hurtTicks: 18 });
  Object.assign(other, { hp: 7, state: 'hurt', hurtTicks: 18 });
  step(sim, { heavy: true, down: true });
  assert.equal(sim.player.attackId, WEAPONS.foice.finish);
  advance(sim, ATTACKS[WEAPONS.foice.finish].startup);
  assert.equal(target.hp, 0);
  assert.equal(other.hp, 7);
  assert.equal(sim.events.filter(event => event.type === 'hit' && event.reaction === 'finish').length, 1);
});
