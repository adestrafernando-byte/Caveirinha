import assert from 'node:assert/strict';
import test from 'node:test';
import { ARENA, createSimulation } from './simulation.mjs';
import { chooseSpiritOption, createWorld, ROOMS, stepWorld, worldHud, worldMarkers, worldRoom,
  worldSpiritActors } from './world.mjs';

function run() {
  const values = new Map();
  const storage = { getItem: key => values.get(key), setItem: (key, value) => values.set(key, value) };
  const world = createWorld(storage);
  const makeSimulation = () => {
    const room = worldRoom(world);
    return createSimulation({
      arena: { ...ARENA, platforms: room.platforms }, enemies: room.enemies,
      spawnX: world.spawnX, campaign: true,
    });
  };
  let sim = makeSimulation();
  const step = (input) => {
    const transition = stepWorld(world, sim, input);
    if (transition) sim = makeSimulation();
    return transition;
  };
  const press = () => step({ pressed: { interact: true } });
  const right = () => {
    sim.player.x = 919;
    return step({ right: true });
  };
  const left = () => {
    sim.player.x = 45;
    return step({ left: true });
  };
  const at = (type) => {
    const item = worldMarkers(world).find(marker => marker.type === type);
    sim.player.x = item.x;
    sim.player.y = item.y;
    return press();
  };
  const clear = () => { sim.cleared = true; step({}); };
  return { world, storage, step, press, right, left, at, clear, simulation: () => sim };
}

function waitAtRun(run, x) {
  const sim = run.simulation();
  sim.player.x = x;
  for (let i = 0; i < 230; i += 1) run.step({});
}

function beginCruzeiro(run) {
  run.press(); run.press(); run.press();
  run.right(); run.right();
  run.at('checkpoint');
}

test('Celina can be heard, declined, researched and escorted separately from the combatants', () => {
  const play = run();
  const choose = id => chooseSpiritOption(play.world, id);
  beginCruzeiro(play);
  play.at('spirit-npc');
  assert.equal(worldHud(play.world).spiritChoice.title, 'Celina');
  assert.equal(choose('confirmar-dissipar'), false);
  assert.equal(choose('recusar'), true);
  assert.equal(play.world.spirits.quests.celina.approach, 'declined');
  play.at('spirit-npc');
  choose('investigar');
  assert.equal(play.left().room.id, 'alameda');
  play.at('spirit-memory');
  choose('lembrar');
  assert.equal(play.right().room.id, 'cruzeiro');
  play.at('spirit-npc');
  choose('acompanhar');
  assert.equal(worldSpiritActors(play.world)[0].name, 'Celina');
  assert.equal(play.left().room.id, 'alameda');
  assert.equal(play.world.spirits.quests.celina.leg, 0);
  play.right();
  assert.ok(worldSpiritActors(play.world)[0].x > 200);
  waitAtRun(play, 55);
  assert.equal(play.left().room.id, 'alameda');
  assert.equal(play.world.spirits.quests.celina.leg, 1);
  play.simulation().enemies[0].hp = 0;
  waitAtRun(play, 55);
  assert.equal(play.left().room.id, 'oferenda');
  assert.equal(play.world.spirits.quests.celina.leg, 2);
  play.at('spirit-field');
  assert.equal(worldHud(play.world).spiritChoice, null);
  waitAtRun(play, 700);
  play.at('spirit-field');
  choose('dissipar');
  assert.equal(createWorld(play.storage).spiritChoice, null);
  assert.equal(createWorld(play.storage).spirits.quests.celina.result, null);
  choose('cancelar-dissipar');
  choose('neutro');
  assert.equal(createWorld(play.storage).spirits.quests.celina.result, 'neutral');
  assert.equal(worldHud(play.world).spiritAlignment.score, 0);
  assert.equal(worldSpiritActors(play.world)[0].x, 700);
  assert.equal(play.world.completed, false);
});

test('Abel can be escorted to the Fenda and back after the tongue seal is open', () => {
  const play = run();
  const choose = id => chooseSpiritOption(play.world, id);
  beginCruzeiro(play);
  play.world.tongueUnlocked = true;
  play.world.tongueSealOpen = true;
  play.at('rift');
  assert.equal(play.right().room.id, 'camara-dos-ecos');
  play.at('spirit-npc');
  assert.equal(worldHud(play.world).spiritChoice.title, 'Abel');
  choose('acompanhar');
  waitAtRun(play, 55);
  assert.equal(play.left().room.id, 'fenda-da-lingua');
  play.at('spirit-memory');
  choose('lembrar');
  waitAtRun(play, 905);
  assert.equal(play.right().room.id, 'camara-dos-ecos');
  play.simulation().enemies[0].hp = 0;
  waitAtRun(play, 805);
  play.at('spirit-field');
  choose('dissipar');
  assert.equal(choose('confirmar-dissipar'), true);
  assert.equal(choose('confirmar-dissipar'), false);
  assert.equal(createWorld(play.storage).spirits.quests.abel.result, 'dissipated');
  assert.equal(worldHud(play.world).spiritAlignment.score, -1);
  assert.equal(worldSpiritActors(play.world).length, 0);
});

test('contemplation moves two equal results toward balance and preserves the outcomes', () => {
  const values = new Map([['caveirinha-travessia-v1', JSON.stringify({ version: 1, checkpoint: 'cruzeiro', introSeen: true,
    spirits: { quests: {
      celina: { approach: 'escort', leg: 2, memory: true, result: 'light' },
      abel: { approach: 'escort', leg: 2, memory: true, result: 'light' },
    }, serene: ['not-a-quest'] } })]]);
  const storage = { getItem: key => values.get(key), setItem: (key, value) => values.set(key, value) };
  const world = createWorld(storage);
  const sim = createSimulation({ enemies: [], spawnX: 120 });
  assert.equal(worldHud(world).spiritAlignment.score, 2);
  stepWorld(world, sim, { pressed: { interact: true } });
  assert.equal(chooseSpiritOption(world, 'serenar'), true);
  assert.equal(worldHud(world).spiritAlignment.score, 1);
  stepWorld(world, sim, { pressed: { interact: true } });
  assert.equal(chooseSpiritOption(world, 'serenar'), true);
  const resumed = createWorld(storage);
  assert.equal(worldHud(resumed).spiritAlignment.score, 0);
  assert.equal(worldHud(resumed).spiritAlignment.sereneCount, 2);
  assert.equal(resumed.spirits.quests.celina.result, 'light');
  assert.equal(resumed.spirits.quests.abel.result, 'light');
  assert.equal(worldMarkers(resumed).some(marker => marker.type === 'spirit-contemplation'), false);
});

test('Bafo unlocks independently from quest alignment and survives reloading', () => {
  const play = run();
  beginCruzeiro(play);
  assert.equal(worldHud(play.world).bafoUnlocked, false);
  play.at('bafo-unlock');
  assert.equal(play.simulation().player.bafoUnlocked, true);
  assert.equal(worldHud(createWorld(play.storage)).bafoUnlocked, true);
  assert.equal(worldHud(play.world).spiritAlignment.score, 0);
});

test('weapon mastery round trips independently of the combat style', () => {
  const play = run();
  play.simulation().player.mastery = { foice: 20, daga: 3, lingua: 0 };
  play.step({});
  assert.deepEqual(createWorld(play.storage).mastery, { foice: 20, daga: 3, lingua: 0 });
});

test('postponing a passage leaves it available without recording a choice', () => {
  const play = run();
  play.press();
  play.press();
  play.press();
  play.right();
  play.clear();
  play.at('passage');
  assert.equal(worldHud(play.world).passageChoice, true);
  play.step({ down: true });
  assert.equal(worldHud(play.world).passageChoice, false);
  assert.equal(play.world.guided.size, 0);
  play.press();
  play.press();
  assert.equal(play.world.guided.size, 1);
});

test('travessia requires dialogue, flame, patio victory and guardian in order', () => {
  const r = run();
  assert.equal(r.right(), undefined);
  r.press(); r.press(); r.press();
  assert.equal(r.right().room.id, 'alameda');
  assert.equal(r.right().room.id, 'cruzeiro');
  r.at('checkpoint');
  assert.equal(r.right().room.id, 'jazigos');
  assert.equal(r.right(), undefined);
  r.at('perception');
  assert.equal(worldHud(r.world).flames, 1);
  assert.equal(r.right().room.id, 'ossario');
  assert.equal(r.right().room.id, 'patio');
  assert.equal(r.right(), undefined);
  r.clear();
  assert.equal(r.right().room.id, 'arena');
  assert.equal(r.right(), undefined);
  r.clear();
  assert.equal(r.right().room.id, 'portao');
  r.at('gate');
  r.press(); r.press(); r.press(); r.press();
  assert.equal(worldHud(r.world).completed, true);
  assert.equal(createWorld(r.storage).roomId, 'portao');
});

test('secrets are single-use and checkpoint respawn restores the correct room', () => {
  const r = run();
  r.press(); r.press(); r.press();
  r.right(); r.right();
  r.at('checkpoint');
  r.right();
  r.simulation().player.hp = 50;
  r.at('secret');
  assert.equal(r.simulation().player.hp, 75);
  r.at('secret');
  assert.equal(r.simulation().player.hp, 75);
  r.simulation().player.hp = 0;
  const result = r.step({ pressed: { reset: true } });
  assert.equal(result.room.id, 'cruzeiro');
  assert.equal(result.spawnX, 400);
  assert.equal(result.heal, true);
  assert.equal(r.world.secrets.size, 1);
});

test('optional listening and guidance persist independently from the delivery', () => {
  const r = run();
  r.press(); r.press(); r.press();
  r.right();
  assert.equal(worldMarkers(r.world).some(marker => marker.type === 'passage'), false);
  r.at('memory');
  assert.equal(worldHud(r.world).dialogue.speaker, 'Caveirinha');
  r.press();
  assert.equal(worldHud(r.world).listened, 1);
  assert.equal(worldHud(r.world).guided, 0);
  r.clear();
  const presence = worldMarkers(r.world).find(marker => marker.type === 'passage');
  assert.equal(presence.id, ROOMS.alameda.enemies[0].id);

  r.at('passage');
  assert.equal(worldHud(r.world).dialogue.speaker, 'Caveirinha');
  assert.equal(worldHud(r.world).guided, 0);
  r.press();
  assert.equal(worldHud(r.world).guided, 1);
  assert.equal(worldHud(r.world).completed, false);
  assert.equal(worldMarkers(r.world).find(marker => marker.id === presence.id).state, 'collected');
  r.at('passage');
  assert.equal(worldHud(r.world).dialogue, null);

  const restored = createWorld(r.storage);
  assert.equal(worldHud(restored).guided, 1);
  assert.equal(worldHud(restored).listened, 1);
  assert.equal(worldHud(restored).completed, false);
});

test('optional rift relies on the acquisition event and opens only through tongue contact', () => {
  const r = run();
  r.press(); r.press(); r.press();
  r.right(); r.right();
  r.at('checkpoint');
  assert.equal(r.at('rift').room.id, 'fenda-da-lingua');
  assert.equal(worldHud(r.world).dialogue.speaker, 'Caveirinha');
  r.press();
  assert.equal(r.simulation().enemies[0].kind, 'demonio');
  r.clear();
  assert.equal(r.right(), undefined);
  assert.equal(r.world.tongueUnlocked, false);

  const sim = r.simulation();
  sim.events = [{ type: 'tongue-acquired' }];
  r.step({});
  assert.equal(worldHud(r.world).tongueUnlocked, true);
  assert.equal(worldHud(r.world).dialogue.speaker, 'Caveirinha');
  r.press();
  sim.events = [];
  sim.player.state = 'attack';
  sim.player.weapon = 'foice';
  sim.player.attackBox = { x: 745, y: 400, width: 30, height: 15 };
  r.step({});
  assert.equal(worldHud(r.world).tongueSealOpen, false);

  sim.player.weapon = 'lingua';
  sim.player.attackBox = { x: 745, y: 300, width: 30, height: 15 };
  r.step({});
  assert.equal(worldHud(r.world).tongueSealOpen, false);
  sim.player.attackBox.y = 400;
  r.step({});
  assert.equal(worldHud(r.world).tongueSealOpen, true);
  const chamber = r.right();
  assert.equal(chamber.room.id, 'camara-dos-ecos');
  assert.equal(chamber.room.enemies[0].kind, 'sombra');
  assert.ok(chamber.room.enemies[0].hp >= 40);

  const respawn = r.step({ pressed: { reset: true } });
  assert.equal(respawn.room.id, 'cruzeiro');
  assert.equal(r.at('rift').room.enemies.length, 0);
  assert.equal(r.right().room.id, 'camara-dos-ecos');
  const restored = createWorld(r.storage);
  assert.equal(restored.roomId, 'cruzeiro');
  assert.equal(restored.tongueSealOpen, true);
  assert.equal(restored.completed, false);
});

test('previous save schema can enter the new rift without losing progress', () => {
  const storage = { getItem: () => JSON.stringify({
    version: 1, introSeen: true, checkpoint: 'cruzeiro', cleared: ['alameda'],
    secrets: ['nicho'], flame: true, guided: ['alameda-quiumba'],
  }) };
  const world = createWorld(storage);
  assert.equal(world.roomId, 'cruzeiro');
  assert.equal(world.flame, true);
  assert.equal(world.secrets.has('nicho'), true);
  assert.equal(world.guided.has('alameda-quiumba'), true);
  assert.equal(world.tongueUnlocked, false);
  assert.equal(worldMarkers(world).some(item => item.type === 'rift'), true);
});

test('malformed or out-of-order rift save flags cannot grant access', () => {
  for (const flags of [{ tongueUnlocked: 'true', tongueSealOpen: 'true' },
    { tongueUnlocked: false, tongueSealOpen: true }]) {
    const world = createWorld({ getItem: () => JSON.stringify({ version: 1, ...flags }) });
    assert.equal(world.tongueUnlocked, false);
    assert.equal(world.tongueSealOpen, false);
  }
  const world = createWorld({ getItem: () => JSON.stringify({
    version: 1, tongueUnlocked: true, tongueSealOpen: 1,
  }) });
  assert.equal(world.tongueUnlocked, true);
  assert.equal(world.tongueSealOpen, false);
});
