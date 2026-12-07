import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  ARENA, ATTACKS, BAFO_ATTACK_ID, BAFO_COOLDOWN_TICKS, DODGE_TICKS, WEAPONS,
  createSimulation, masteryLevel, step,
} from './simulation.mjs';

function advance(sim, frames, input = {}) {
  for (let frame = 0; frame < frames; frame += 1) step(sim, input);
}

function setDistantEnemies(sim) {
  for (const enemy of sim.enemies) enemy.x = ARENA.right - enemy.w;
}

test('an early swap input links on contact, but a whiff or closed guard does not', () => {
  for (const [kind, x, expected] of [['quiumba', 160, 'd-04'], ['quiumba', 800, null], ['golem', 160, null]]) {
    const sim = createSimulation({ enemies: [{ id: 'target', kind, x, width: 36, height: 44, hp: 100 }] });
    step(sim, { attack: true });
    step(sim, { swap: true });
    const strikes = [];
    for (let i = 0; i < 30; i++) {
      step(sim);
      strikes.push(...sim.events.filter(event => event.type === 'swap').map(event => event.strike));
    }
    assert.deepEqual(strikes, expected ? [expected] : []);
    assert.equal(sim.player.weapon, expected ? 'daga' : 'foice');
  }
});

test('air dodge requires the ability and refreshes only after landing', () => {
  const sim = createSimulation({ campaign: true });
  setDistantEnemies(sim);
  advance(sim, 8, { jump: true });
  step(sim, { jump: true, dodge: true });
  assert.equal(sim.player.airDodge, false);
  advance(sim, 8, { jump: true });
  sim.player.canAirDodge = true;
  step(sim, { right: true, dodge: true });
  assert.equal(sim.player.airDodge, true);
  assert.ok(sim.player.vx > 8);
  advance(sim, 12);
  step(sim, { dodge: true });
  assert.equal(sim.player.airDodge, false);
  advance(sim, 60);
  step(sim, { jump: true });
  step(sim, { dodge: true });
  assert.equal(sim.player.airDodge, true);
});

test('an aerial transfer connects into the other air strike and spends the air link', () => {
  const sim = createSimulation({
    spawnY: 185,
    enemies: [{ id: 'air-target', kind: 'sombra', x: 161, y: 185, width: 32, height: 46, hp: 100 }],
  });
  sim.enemies[0].cooldown = 100;
  step(sim);
  step(sim, { attack: true });
  step(sim, { swap: true });
  const seen = new Set();
  let usedAirLink = false;
  for (let i = 0; i < 32; i++) {
    step(sim);
    if (sim.player.attackId) seen.add(sim.player.attackId);
    if (sim.player.attackId === 'd-03' && sim.player.airChainSwap) usedAirLink = true;
  }
  assert.ok(seen.has('f-05'));
  assert.ok(seen.has('d-03'));
  assert.equal(sim.player.weapon, 'daga');
  assert.ok(usedAirLink);
});

test('the Guardian braces at half health and a heavy opens his second phase', () => {
  const sim = createSimulation({
    enemies: [{ id: 'boss', kind: 'guardiao', x: 164, width: 52, height: 76, hp: 20 }],
  });
  const boss = sim.enemies[0];
  boss.cooldown = 120;
  step(sim, { attack: true });
  advance(sim, 25);
  assert.equal(boss.phase, 2);
  assert.equal(boss.hp, 8);
  step(sim, { attack: true });
  advance(sim, 27);
  assert.equal(boss.hp, 8);
  step(sim, { heavy: true });
  advance(sim, ATTACKS['f-08'].startup + 1);
  assert.equal(boss.hp, 0);
});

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
  assert.ok(sim.events.some(event => event.type === 'perfect-dodge'));
  assert.equal(sim.style.techniques, 1);
  advance(sim, sim.hitstop);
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

test('Golem guard stops lights completely until a heavy opens a temporary punish window', () => {
  const create = () => createSimulation({
    enemies: [{ id: 'vigia', kind: 'golem', x: 163, width: 54, height: 77, hp: 100 }],
  });
  const light = create();
  step(light, { attack: true });
  advance(light, ATTACKS['f-01'].startup);
  assert.ok(light.events.some(event => event.type === 'guard-clash'));
  assert.equal(light.enemies[0].hp, 100);
  assert.equal(light.player.combo, 0);
  assert.equal(light.style.score, 0);

  const heavy = create();
  step(heavy, { heavy: true });
  const move = ATTACKS['f-08'];
  advance(heavy, move.startup + 1);
  assert.ok(heavy.events.some(event => event.type === 'guard-break' && event.source === 'heavy'));
  const golem = heavy.enemies[0];
  assert.equal(golem.guardOpenTicks, 54);
  assert.equal(golem.hp, 100 - move.damage);
  advance(heavy, heavy.hitstop + move.active + move.recovery);
  golem.x = heavy.player.x + 35;
  golem.cooldown = 100;
  step(heavy, { attack: true });
  advance(heavy, ATTACKS['f-01'].startup);
  assert.equal(golem.hp, 100 - move.damage - ATTACKS['f-01'].damage);
  advance(heavy, heavy.hitstop + golem.guardOpenTicks);
  assert.equal(golem.guardOpenTicks, 0);
});

test('a perfect block of Golem check opens guard without waiting for a charged hit', () => {
  const sim = createSimulation({
    enemies: [{ id: 'vigia', kind: 'golem', x: 166, width: 54, height: 77, hp: 60 }],
  });
  advance(sim, 2, { guard: true });
  Object.assign(sim.enemies[0], { state: 'telegraph', stateTick: 28, attackId: 'golem-check', facing: -1 });
  step(sim, { guard: true });
  assert.ok(sim.events.some(event => event.type === 'parry'));
  assert.ok(sim.events.some(event => event.type === 'guard-break' && event.source === 'parry'));
  assert.equal(sim.enemies[0].guardOpenTicks, 78);
  assert.equal(sim.player.hp, sim.player.maxHp);
});

test('a later protected roll evades without awarding perfect-dodge technique', () => {
  const sim = createSimulation();
  const { player, enemies: [enemy] } = sim;
  Object.assign(enemy, { x: player.x + 59, attackId: 'q-lunge', state: 'telegraph', stateTick: 20, facing: -1 });
  step(sim, { dodge: true });
  advance(sim, 5);
  assert.ok(sim.events.some(event => event.type === 'evade' && !event.perfect));
  assert.equal(sim.style.techniques, 0);
  assert.equal(player.hp, player.maxHp);
});

test('classification rewards different attacks and techniques once per target rather than spam', () => {
  const sim = createSimulation({
    campaign: true,
    enemies: [{ id: 'treino', kind: 'guardiao', x: 166, width: 40, height: 77, hp: 500 }],
  });
  sim.enemies[0].cooldown = 300;
  for (let index = 0; index < 4; index++) {
    step(sim, { attack: true });
    advance(sim, 25);
  }
  assert.equal(sim.style.score, 4);
  assert.equal(sim.style.variety, 1);
  assert.equal(sim.style.rank, 'D');
  advance(sim, WEAPONS.foice.chargeMax + 1, { heavy: true });
  advance(sim, 28);
  assert.equal(sim.style.variety, 2);
  assert.equal(sim.style.techniques, 1);
  assert.equal(sim.style.rank, 'C');
  const next = createSimulation({ style: sim.style, campaign: true, enemies: [] });
  assert.equal(next.style.bestRank, 'C');
  assert.equal(next.style.score, sim.style.score);
  assert.notEqual(next.style.rewards, sim.style.rewards);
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

function tongueFight(enemies) {
  const sim = createSimulation({ campaign: true, player: { weapon: 'lingua', tongueUnlocked: true }, enemies });
  for (const enemy of sim.enemies) enemy.cooldown = 120;
  return sim;
}

function captureFirst(sim) {
  step(sim, { heavy: true });
  advance(sim, ATTACKS['l-04'].startup + 1);
  assert.ok(sim.events.some(event => event.type === 'tongue-capture'));
  assert.equal(sim.player.grabbedEnemyId, sim.enemies[0].id);
  assert.equal(sim.enemies[0].state, 'grabbed');
  advance(sim, sim.hitstop + ATTACKS['l-04'].active + ATTACKS['l-04'].recovery);
}

test('Demônio yields and keeps the encounter locked until the trophy finisher', () => {
  const sim = createSimulation({
    campaign: true,
    enemies: [{ id: 'demonio-da-fenda', kind: 'demonio', x: 162, width: 50, height: 72, hp: 10 }],
  });
  const [demon] = sim.enemies;
  demon.cooldown = 120;
  step(sim, { attack: true });
  advance(sim, ATTACKS['f-01'].startup);
  assert.ok(sim.events.some(event => event.type === 'demon-yield'));
  assert.equal(demon.state, 'yield');
  assert.equal(demon.hp, 1);
  assert.equal(sim.cleared, false);
  assert.equal(sim.player.tongueUnlocked, false);
  advance(sim, 35);
  step(sim, { attack: true });
  advance(sim, 30);
  assert.equal(demon.state, 'yield');
  step(sim, { down: true, heavy: true });
  advance(sim, ATTACKS['f-10'].startup);
  assert.equal(sim.events.filter(event => event.type === 'tongue-acquired').length, 1);
  assert.equal(sim.player.weapon, 'lingua');
  assert.equal(sim.player.tongueUnlocked, true);
  assert.equal(demon.state, 'dead');
  assert.equal(sim.cleared, true);
});

test('lashing does not equip or capture with an unearned tongue', () => {
  const sim = createSimulation({ player: { weapon: 'lingua' }, enemies: [] });
  assert.equal(sim.player.weapon, 'foice');
  assert.equal(sim.player.tongueUnlocked, false);
});

test('tongue captures a minor foe and throws it forward once, hitting a second one', () => {
  const sim = tongueFight([
    { id: 'presa', kind: 'quiumba', x: 222, width: 36, height: 44, hp: 36 },
    { id: 'alvo', kind: 'sombra', x: 488, width: 36, height: 44, hp: 30 },
  ]);
  const [captured, other] = sim.enemies;
  captureFirst(sim);
  other.x = sim.player.x + 128;
  step(sim, { heavy: true });
  advance(sim, ATTACKS['l-05'].startup);
  assert.ok(sim.events.some(event => event.type === 'tongue-throw'));
  assert.equal(captured.state, 'thrown');
  assert.equal(captured.hp, 24);
  assert.equal(sim.player.grabbedEnemyId, null);
  const start = captured.x;
  advance(sim, 35);
  assert.ok(captured.x > start);
  assert.equal(other.hp, 22);
});

test('tongue finisher requires a debilitated captive and cannot claim a bulky target', () => {
  const sim = tongueFight([
    { id: 'presa', kind: 'sombra', x: 210, width: 36, height: 44, hp: 30 },
    { id: 'golem', kind: 'golem', x: 600, width: 50, height: 74, hp: 90 },
  ]);
  const [captive, golem] = sim.enemies;
  captive.hp = 8;
  captureFirst(sim);
  step(sim, { down: true, heavy: true });
  assert.equal(sim.player.attackId, 'l-06');
  advance(sim, ATTACKS['l-06'].startup);
  assert.ok(sim.events.some(event => event.type === 'tongue-finish'));
  assert.equal(captive.hp, 0);
  assert.equal(sim.player.grabbedEnemyId, null);
  advance(sim, 30);
  golem.x = sim.player.x + 72;
  step(sim, { heavy: true });
  advance(sim, ATTACKS['l-04'].startup + 1);
  assert.ok(sim.events.some(event => event.type === 'guard-break'));
  assert.equal(sim.player.grabbedEnemyId, null);
});

test('changing weapon releases a captive and the expanded arsenal cycles back to tongue', () => {
  const sim = tongueFight([{ id: 'presa', kind: 'quiumba', x: 210, width: 36, height: 44, hp: 36 }]);
  captureFirst(sim);
  for (const weapon of ['foice', 'daga', 'lingua']) {
    step(sim, { swap: true });
    assert.equal(sim.player.weapon, weapon);
    assert.equal(sim.player.grabbedEnemyId, null);
    advance(sim, 10);
  }
  assert.notEqual(sim.enemies[0].state, 'grabbed');
});

test('Demônio adapts the next choice to evasion and distance without retargeting a telegraph', () => {
  const makeDemon = (x) => createSimulation({
    enemies: [{ id: 'demonio-da-fenda', kind: 'demonio', x, width: 50, height: 72, hp: 70 }],
  });
  const evasions = makeDemon(200);
  const [reader] = evasions.enemies;
  Object.assign(reader, { phase: 2, pattern: 1, dodgeReads: 2 });
  step(evasions);
  assert.equal(reader.attackId, 'demon-sweep');
  assert.equal(reader.dodgeReads, 0);
  reader.x = 290;
  step(evasions);
  assert.equal(reader.attackId, 'demon-sweep');
  assert.equal(reader.state, 'telegraph');

  const spacing = makeDemon(238);
  const [spacer] = spacing.enemies;
  Object.assign(spacer, { phase: 2, pattern: 2 });
  step(spacing);
  assert.equal(spacer.attackId, 'demon-pounce');
});

test('mastery raises only the weapon with a new technique, persists and does not turn it into a charge', () => {
  const sim = createSimulation({
    player: { weapon: 'foice', mastery: { foice: 16, daga: 40 } },
    enemies: [{ id: 'alvo', kind: 'guardiao', x: 164, width: 44, height: 70, hp: 200 }],
  });
  sim.enemies[0].cooldown = 160;
  step(sim, { attack: true });
  advance(sim, ATTACKS['f-01'].startup);
  assert.ok(sim.events.some(event => event.type === 'mastery-level' && event.weapon === 'foice'));
  assert.equal(sim.player.mastery.foice, 18);
  assert.equal(sim.player.mastery.daga, 40);
  advance(sim, 32);
  step(sim, { attack: true });
  advance(sim, 24);
  assert.equal(sim.player.mastery.foice, 18);
  const persisted = createSimulation({ player: { weapon: 'daga', mastery: sim.player.mastery } });
  step(persisted, { attack: true });
  assert.equal(masteryLevel(persisted.player.mastery.daga), 3);
  assert.equal(persisted.player.attackPower, 1.08);
  assert.equal(persisted.player.charged, false);
});

test('Bafo is unlocked independently and hits the forward cone once without advancing weapon mastery', () => {
  const sim = createSimulation({
    campaign: true, player: { weapon: 'daga', mastery: { daga: 40 } },
    arena: { platforms: [{ x: 140, y: 330, width: 100, height: 14 }] },
    enemies: [
      { id: 'frente', kind: 'quiumba', x: 179, width: 36, height: 44, hp: 32 },
      { id: 'atrás', kind: 'quiumba', x: 88, width: 36, height: 44, hp: 32 },
      { id: 'acima', kind: 'sombra', x: 180, y: 330, width: 36, height: 45, hp: 32 },
    ],
  });
  for (const enemy of sim.enemies) enemy.cooldown = 300;
  step(sim, { bafo: true });
  assert.equal(sim.player.attackId, null);
  step(sim);
  sim.player.bafoUnlocked = true;
  step(sim, { bafo: true });
  assert.equal(sim.player.attackId, BAFO_ATTACK_ID);
  assert.equal(sim.player.bafoCooldown, 0);
  const events = [];
  for (let tick = 0; tick < 40; tick++) {
    step(sim, { bafo: true });
    events.push(...sim.events);
  }
  assert.equal(events.filter(event => event.type === 'bafo-fired').length, 1);
  const hits = events.filter(event => event.type === 'hit' && event.attackId === BAFO_ATTACK_ID);
  assert.deepEqual(hits.map(({ id, reaction, damage }) => [id, reaction, damage]), [['frente', 'breath', 7]]);
  assert.ok(sim.enemies[0].x > 179);
  assert.equal(sim.player.weapon, 'daga');
  assert.equal(sim.player.mastery.daga, 40);
});

test('guarded Golem blocks Bafo and its cooldown cannot be bypassed by repeating the command', () => {
  const sim = createSimulation({
    player: { bafoUnlocked: true },
    enemies: [{ id: 'vigia', kind: 'golem', x: 166, width: 54, height: 76, hp: 90 }],
  });
  sim.enemies[0].cooldown = 600;
  step(sim, { bafo: true });
  advance(sim, ATTACKS[BAFO_ATTACK_ID].startup);
  assert.ok(sim.events.some(event => event.type === 'guard-clash' && event.attackId === BAFO_ATTACK_ID));
  assert.equal(sim.enemies[0].hp, 90);
  assert.equal(sim.enemies[0].guardOpenTicks, 0);
  assert.equal(sim.player.bafoCooldown, BAFO_COOLDOWN_TICKS);
  advance(sim, 45);
  step(sim, { bafo: true });
  assert.equal(sim.player.attackId, null);
  advance(sim, sim.player.bafoCooldown);
  assert.ok(sim.events.some(event => event.type === 'bafo-ready'));
  step(sim, { bafo: true });
  assert.equal(sim.player.attackId, BAFO_ATTACK_ID);
});

test('an interrupted Bafo spends no cooldown and Bafo cannot affect a captive', () => {
  const sim = createSimulation({ player: { bafoUnlocked: true } });
  const enemy = sim.enemies[0];
  Object.assign(enemy, { x: 160, attackId: 'q-lunge', state: 'telegraph', stateTick: 24, facing: -1 });
  step(sim, { bafo: true });
  step(sim);
  assert.equal(sim.player.state, 'hurt');
  assert.equal(sim.player.bafoCooldown, 0);
  assert.ok(!sim.events.some(event => event.type === 'bafo-fired'));

  const tongue = tongueFight([{ id: 'presa', kind: 'quiumba', x: 202, width: 36, height: 44, hp: 32 }]);
  tongue.player.bafoUnlocked = true;
  captureFirst(tongue);
  step(tongue, { bafo: true });
  assert.equal(tongue.player.attackId, null);
  assert.equal(tongue.player.grabbedEnemyId, 'presa');
});

test('entering a room preserves the remaining Bafo cooldown within its valid limits', () => {
  const sim = createSimulation({ player: { bafoUnlocked: true, bafoCooldown: 22.8 }, campaign: true, enemies: [] });
  assert.equal(sim.player.bafoCooldown, 22);
  step(sim, { bafo: true });
  assert.equal(sim.player.attackId, null);
  assert.equal(sim.player.bafoCooldown, 21);
  const invalid = createSimulation({ player: { bafoUnlocked: true, bafoCooldown: Infinity } });
  assert.equal(invalid.player.bafoCooldown, 0);
});
