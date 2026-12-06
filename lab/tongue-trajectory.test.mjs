import assert from 'node:assert/strict';
import { test } from 'node:test';
import CubicBezier from 'phaser/src/curves/CubicBezierCurve.js';
import Vector2 from 'phaser/src/math/Vector2.js';
import { createTongueTrajectory } from './tongue-trajectory.mjs';

const phaserCurves = { Curves: { CubicBezier }, Math: { Vector2 } };

function referenceCurve() {
  const points = [new Vector2(), new Vector2(), new Vector2(), new Vector2()];
  const curve = new CubicBezier(...points);
  return (start, tip, bend) => {
    const dx = (tip.x - start.x) / 3;
    const dy = (tip.y - start.y) / 3;
    points[0].set(start.x, start.y);
    points[1].set(start.x + dx, start.y + dy + 0.8 * bend);
    points[2].set(tip.x - dx, tip.y - dy + 1.2 * bend);
    points[3].set(tip.x, tip.y);
    return curve;
  };
}

const cases = Array.from({ length: 9 }, (_, index) => ({
  start: { x: 38, y: 207 },
  tip: { x: 38 + (index % 2 ? -1 : 1) * (47 + index * 23), y: 207 + index * 3 - 12 },
  bend: [0, 1, -4, 8, -12, 16, -20, 24, -32][index],
}));

test('preserva as pontas da simulação e reutiliza a memória ao amostrar', () => {
  const tongue = createTongueTrajectory(phaserCurves);
  const straight = { x: 10, y: 10 };
  const straightTip = { x: -42, y: 30 };
  const firstSample = tongue.sample(straight, straightTip);
  assert.equal(firstSample.pointCount, 2);
  assert.deepEqual([...firstSample.coordinates.slice(0, 4)], [10, 10, -42, 30]);

  for (const { start, tip, bend } of cases) {
    const current = tongue.sample(start, tip, bend);
    assert.equal(current, firstSample);
    assert.ok(current.pointCount >= 2 && current.pointCount <= 33);
    assert.deepEqual([...current.coordinates.slice(0, 2)], [start.x, start.y]);
    assert.deepEqual([...current.coordinates.slice((current.pointCount - 1) * 2, current.pointCount * 2)], [tip.x, tip.y]);
  }
});

test('mantém o erro visual máximo planejado nos perfis do golpe', t => {
  const tongue = createTongueTrajectory(phaserCurves);
  const prepare = referenceCurve();
  const exact = new Vector2();
  let worst = 0;
  let totalSegments = 0;
  for (const { start, tip, bend } of cases) {
    const { coordinates, pointCount, errorBound } = tongue.sample(start, tip, bend);
    const curve = prepare(start, tip, bend);
    const segments = pointCount - 1;
    totalSegments += segments;
    assert.ok(errorBound <= 0.60001);
    for (let index = 1; index <= 1024; index++) {
      const u = index / 1024;
      const segment = Math.min(Math.floor(u * segments), segments - 1);
      const ratio = u * segments - segment;
      const offset = segment * 2;
      const x = coordinates[offset] + (coordinates[offset + 2] - coordinates[offset]) * ratio;
      const y = coordinates[offset + 1] + (coordinates[offset + 3] - coordinates[offset + 1]) * ratio;
      curve.getPoint(u, exact);
      const error = Math.hypot(exact.x - x, exact.y - y);
      worst = Math.max(worst, error);
      assert.ok(error <= errorBound + 0.00001);
    }
  }
  const count = 24 * cases.length;
  t.diagnostic(`Erro pico ${worst.toFixed(3)} px. Segmentos ${totalSegments}/${count} contra referência uniforme de 24.`);
});

test('desenha um único traçado e mantém cor, largura e opacidade da chamada', () => {
  const tongue = createTongueTrajectory(phaserCurves);
  const calls = [];
  const graphics = Object.fromEntries(['lineStyle', 'beginPath', 'moveTo', 'lineTo', 'strokePath']
    .map(name => [name, (...values) => calls.push([name, ...values])]));
  const start = { x: 18, y: 29 };
  const tip = { x: 103, y: 41 };
  tongue.draw(graphics, { start, tip, bend: 15, color: 0xe32232, width: 4, alpha: 0.5 });
  assert.deepEqual(calls[0], ['lineStyle', 4, 0xe32232, 0.5]);
  assert.deepEqual(calls[2], ['moveTo', start.x, start.y]);
  assert.deepEqual(calls.at(-2), ['lineTo', tip.x, tip.y]);
  assert.deepEqual(calls.at(-1), ['strokePath']);
  assert.equal(calls.filter(([name]) => name === 'strokePath').length, 1);
});

if (process.env.CAVEIRINHA_TONGUE_BENCH === '1') {
  test('microbenchmark de projeção Bézier com vetores e buffer reutilizados', t => {
    const tongue = createTongueTrajectory(phaserCurves);
    const prepare = referenceCurve();
    const point = new Vector2();
    const coordinates = new Float64Array(50);
    const fixed = ({ start, tip, bend }) => {
      const curve = prepare(start, tip, bend);
      for (let frame = 0; frame <= 24; frame++) {
        curve.getPoint(frame / 24, point);
        coordinates[frame * 2] = point.x;
        coordinates[frame * 2 + 1] = point.y;
      }
      return coordinates[48];
    };
    const adaptive = ({ start, tip, bend }) => {
      const path = tongue.sample(start, tip, bend);
      return path.coordinates[(path.pointCount - 1) * 2];
    };
    function run(fn, iterations) {
      const start = performance.now();
      let checksum = 0;
      for (let index = 0; index < iterations; index++) checksum += fn(cases[index % cases.length]);
      return { ms: performance.now() - start, checksum };
    }
    run(fixed, 20000);
    run(adaptive, 20000);
    const times = [[], []];
    for (let sample = 0; sample < 9; sample++) {
      const order = sample % 2 ? [adaptive, fixed] : [fixed, adaptive];
      const left = run(order[0], 100000);
      const right = run(order[1], 100000);
      assert.equal(left.checksum, right.checksum);
      times[sample % 2].push(left.ms);
      times[1 - sample % 2].push(right.ms);
    }
    const medians = times.map(value => value.sort((a, b) => a - b)[4]);
    t.diagnostic(`Mediana em 100.000 traçados (9 rodadas). Fixa: ${medians[0].toFixed(2)} ms. Adaptativa: ${medians[1].toFixed(2)} ms.`);
  });
}
