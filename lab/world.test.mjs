import assert from 'node:assert/strict';
import test from 'node:test';
import { ARENA, createSimulation } from './simulation.mjs';
import { createWorld, ROOMS, stepWorld, worldHud, worldRoom } from './world.mjs';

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
  const at = (type) => {
    const item = ROOMS[world.roomId].markers.find(marker => marker.type === type);
    sim.player.x = item.x;
    sim.player.y = item.y;
    return press();
  };
  const clear = () => { sim.cleared = true; step({}); };
  return { world, storage, step, press, right, at, clear, simulation: () => sim };
}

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
