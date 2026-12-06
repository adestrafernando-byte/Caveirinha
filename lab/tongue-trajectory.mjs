const TOLERANCE = 0.6;
const MAX_SEGMENTS = 32;

// A presentation-only adapter. The simulation still owns the contact and tip.
export function createTongueTrajectory({ Curves, Math: phaserMath }) {
  const points = Array.from({ length: 4 }, () => new phaserMath.Vector2());
  const [origin, firstHandle, secondHandle, target] = points;
  const curve = new Curves.CubicBezier(...points);
  const point = new phaserMath.Vector2();
  const coordinates = new Float64Array((MAX_SEGMENTS + 1) * 2);
  const result = { coordinates, pointCount: 0, errorBound: 0 };

  function sample(start, tip, bend = 0) {
    const dx = (tip.x - start.x) / 3;
    const dy = (tip.y - start.y) / 3;
    origin.set(start.x, start.y);
    firstHandle.set(start.x + dx, start.y + dy + bend * 0.8);
    secondHandle.set(tip.x - dx, tip.y - dy + bend * 1.2);
    target.set(tip.x, tip.y);

    // Cubic acceleration is linear in t, so its norm peaks at an endpoint.
    // Linear interpolation errors are bounded by maxAcceleration * dt² / 8.
    const maxAcceleration = 6 * Math.max(
      Math.hypot(origin.x - 2 * firstHandle.x + secondHandle.x,
        origin.y - 2 * firstHandle.y + secondHandle.y),
      Math.hypot(firstHandle.x - 2 * secondHandle.x + target.x,
        firstHandle.y - 2 * secondHandle.y + target.y),
    );
    const segments = Math.min(MAX_SEGMENTS, Math.max(1, Math.ceil(Math.sqrt(maxAcceleration / (8 * TOLERANCE)))));
    for (let index = 0; index <= segments; index++) {
      curve.getPoint(index / segments, point);
      coordinates[index * 2] = point.x;
      coordinates[index * 2 + 1] = point.y;
    }
    result.pointCount = segments + 1;
    result.errorBound = maxAcceleration / (8 * segments ** 2);
    return result;
  }

  function draw(graphics, { start, tip, bend = 0, color = 0xf68d8d, width = 3, alpha = 1 }) {
    const { pointCount } = sample(start, tip, bend);
    graphics.lineStyle(width, color, alpha);
    graphics.beginPath();
    graphics.moveTo(coordinates[0], coordinates[1]);
    for (let index = 1; index < pointCount; index++) {
      graphics.lineTo(coordinates[index * 2], coordinates[index * 2 + 1]);
    }
    graphics.strokePath();
  }

  return { sample, draw };
}
