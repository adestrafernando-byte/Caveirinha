import Phaser from 'phaser';
import { ARENA, ATTACKS, STEP_MS, createSimulation, masteryLevel, step } from './simulation.mjs';
import { createScenery, preloadPilotScenery } from './scenery.mjs';
import { createActorSprites, preloadActorSprites } from './actor-sprites.mjs';
import { chooseSpiritOption, createWorld, stepWorld, worldHud, worldMarkers, worldRoom, worldSpiritActors } from './world.mjs';
import { createTongueTrajectory } from './tongue-trajectory.mjs';
import { createSpiritAura } from './spirit-aura.mjs';

const PALETTE = {
  ink: 0x0c1017,
  bone: 0xeee1bf,
  gold: 0xefc17e,
  violet: 0x9d8eb6,
  mint: 0xa0dfcf,
  vermilion: 0xe06468,
};

// Pose values are body offset, crouch, wrist x, wrist y relative to torso, and tool angle.
const READY = [0, 0, 10, 4, -1.19];
const STRIKES = {
  'f-01': [[-5, 3, -6, -13, -2.52], [4, 0, 30, -8, -1.14], [12, 5, 31, 4, 0.18]],
  'f-02': [[6, 8, 22, 9, 0.43], [2, 4, 35, -1, -0.65], [-5, -1, 12, -14, -1.97]],
  'f-03': [[-8, 7, -8, -4, -2.76], [8, 3, 35, -6, -1.03], [16, 12, 31, 8, 0.43]],
  'f-04': [[-2, 13, 20, 19, 0.56], [6, 4, 35, -8, -0.65], [4, -4, 11, -36, -2.30]],
  'f-05': [[-5, 2, -1, -12, -2.48], [6, 1, 29, -7, -0.94], [8, 5, 33, 3, 0.22]],
  'f-06': [[-3, 1, 3, -26, -2.00], [3, 3, 24, -10, -0.48], [9, 13, 20, 9, 0.59]],
  'f-07': [[-5, 4, 18, -16, -0.78], [5, 0, 34, -7, -0.55], [10, 5, 31, 3, 0.11]],
  'f-08': [[-9, 12, -10, -8, -2.85], [11, 3, 36, -8, -1.20], [19, 15, 28, 12, 0.50]],
  'd-01': [[-3, 2, 4, -1, 0.07], [7, 1, 24, -6, -0.24], [10, 3, 27, -5, -0.12]],
  'd-02': [[0, 5, 10, 5, 0.40], [6, 2, 23, -2, 0.03], [5, 1, 22, -14, -0.43]],
  'd-03': [[-3, 1, 8, -8, -0.38], [5, 1, 24, -4, -0.08], [7, 4, 26, 0, 0.25]],
  'd-04': [[-4, 5, 2, 6, 0.30], [8, 1, 25, -3, -0.10], [12, 3, 28, -2, -0.02]],
  'd-05': [[-3, 4, 9, -7, -0.52], [6, 1, 25, -5, -0.14], [3, 3, 28, -4, -0.08]],
  'd-06': [[-6, 5, 3, -4, -0.15], [12, 0, 34, -4, -0.10], [14, 7, 22, 4, 0.12]],
};

const EVENT_LABELS = {
  parry: 'Defesa perfeita',
  guard: 'Golpe aparado',
  hurt: 'Você foi atingido',
  evade: 'Ataque esquivado',
  victory: 'Área segura',
  defeat: 'Alvo derrubado',
  swap: 'Arma trocada',
  phase: 'Guardião · segunda fase',
  'charge-ready': 'Golpe carregado · solte',
  finisher: 'Golpe de misericórdia',
  'demon-yield': 'Aproxime-se · Mergulho + Forte',
  'tongue-acquired': 'Língua-chicote conquistada',
  'tongue-capture': 'Inimigo preso · Forte para arremessar',
  'tongue-throw': 'Arremesso',
  'tongue-finish': 'Desfecho da língua',
  'mastery-level': 'Novo nível de maestria',
  'bafo-ready': 'Bafo de Dendê pronto',
  'guard-break': 'Guarda quebrada · ataque agora',
  'guard-clash': 'Guarda fechada · Forte ou defesa perfeita',
  'perfect-dodge': 'Esquiva perfeita',
};

function polygon(paint, color, vertices, alpha = 1) {
  paint.fillStyle(color, alpha);
  paint.beginPath();
  paint.moveTo(vertices[0], vertices[1]);
  for (let index = 2; index < vertices.length; index += 2) {
    paint.lineTo(vertices[index], vertices[index + 1]);
  }
  paint.closePath();
  paint.fillPath();
}

function line(paint, color, thickness, vertices, alpha = 1) {
  paint.lineStyle(thickness, color, alpha);
  paint.beginPath();
  paint.moveTo(vertices[0], vertices[1]);
  for (let index = 2; index < vertices.length; index += 2) {
    paint.lineTo(vertices[index], vertices[index + 1]);
  }
  paint.strokePath();
}

function arc(paint, color, thickness, x, y, radius, start, end, alpha = 1) {
  paint.lineStyle(thickness, color, alpha);
  paint.beginPath();
  paint.arc(x, y, radius, start, end);
  paint.strokePath();
}

function rect(paint, color, x, y, width, height, alpha = 1) {
  paint.fillStyle(color, alpha);
  paint.fillRect(x, y, width, height);
}

function circle(paint, color, x, y, radius, alpha = 1) {
  paint.fillStyle(color, alpha);
  paint.fillCircle(x, y, radius);
}

function clamp01(value) {
  return Phaser.Math.Clamp(value, 0, 1);
}

function blendPose(start, end, progress) {
  const t = clamp01(progress);
  const eased = t * t * (3 - 2 * t);
  return start.map((value, index) => Phaser.Math.Linear(value, end[index], eased));
}

function strikePose(player) {
  const definition = ATTACKS[player.attackId];
  const [ready, initial, followThrough] = STRIKES[player.attackId]
    ?? STRIKES[player.weapon === 'daga' ? 'd-06' : 'f-08'];
  const { startup, active, recovery } = definition;
  const at = player.stateTick;
  const baseline = player.weapon === 'daga' ? [0, 0, 10, 4, 0.23] : READY;
  if (at < startup - 1) return blendPose(baseline, ready, (at + 1) / Math.max(1, startup - 1));
  if (at < startup) return blendPose(ready, initial, 0.32);
  if (at < startup + active) {
    return blendPose(initial, followThrough, (at - startup) / Math.max(1, Math.min(active - 1, 6)));
  }
  const released = at - startup - active;
  return blendPose(followThrough, baseline, (released + 1) / Math.max(1, recovery * 0.85));
}

function playerKinetics(player, tick) {
  const { state, stateTick, weapon } = player;
  const rolling = state === 'dodge';
  const guarding = state === 'guard' || state === 'parry';
  const hurt = state === 'hurt' || state === 'dead';
  const tempo = (tick * 0.53) % (Math.PI * 2);
  const run = player.state === 'run' ? Math.sin(tempo) * Math.min(12, 3 + Math.abs(player.vx) * 2) : 0;
  const swing = player.state === 'run' ? Math.cos(tempo) * 9 : 0;
  const restAngle = weapon === 'daga' ? 0.23 : -1.19;
  let key = [0, Math.sin(tick * 0.10) * 0.9, 10, 4, restAngle];
  let tuck = 0;
  if (state === 'attack') key = strikePose(player);
  else if (state === 'run') key = [4, Math.abs(run) * 0.16, 9 - swing * 0.25, 3 + swing * 0.45, restAngle + swing * 0.016];
  else if (state === 'jump' || state === 'fall') {
    const lift = clamp01((-player.vy + 2) / 12);
    tuck = 3 + lift * 10;
    key = [3 + lift * 3, lift * 5 - 2, 12 + lift * 4, 3 - lift * 10, restAngle + lift * 0.28];
  } else if (rolling) {
    tuck = Math.sin(clamp01((stateTick + 1) / 18) * Math.PI) * 12;
    key = [2, 3 + tuck * 1.6, 10, 9, restAngle];
  } else if (guarding) {
    const snap = state === 'parry' ? 1 - clamp01(stateTick / 8) : 0;
    const raised = clamp01((stateTick + 1) / 4);
    const angle = weapon === 'daga' ? -0.92 : -0.72;
    key = [-4 + snap * 4, 7 - snap * 2, 11 + 14 * raised + snap * 9, 4 - 12 * raised, angle + snap * 0.24];
  } else if (hurt) {
    const recoil = Math.max(0, 1 - stateTick / 18);
    key = [-2 - recoil * 10, 8 + recoil * 7, 14, 2 + recoil * 7, restAngle - recoil * 0.6];
  } else if (state === 'swap') {
    const reach = Math.sin(clamp01((stateTick + 1) / 9) * Math.PI);
    key = [-3 * reach, 2, 10 - 13 * reach, 4 - 12 * reach, restAngle - reach * 0.6];
  }
  const [bodyX, crouch, handX, handOffset, angle] = key;
  const center = -39 + crouch;
  return { bodyX, center, handX, handY: center + handOffset, angle, run, tuck, swing };
}

function toolAnchor(pose, weapon) {
  const { handX, handY, angle } = pose;
  const axisX = Math.cos(angle);
  const axisY = Math.sin(angle);
  const reach = weapon === 'daga' ? 21 : 43;
  return { axisX, axisY, x: handX + axisX * reach, y: handY + axisY * reach };
}

function playerPose(paint, player, tick) {
  const { state, stateTick, grounded } = player;
  const { bodyX, center, handX, handY, run, tuck, swing } = playerKinetics(player, tick);
  const dodging = state === 'dodge';
  const guarding = state === 'guard' || state === 'parry';
  const hurt = state === 'hurt' || state === 'dead';
  const headY = center - 23;
  const wood = hurt ? 0xad6769 : 0xb8a58b;
  const frame = 0x514c55;
  const edge = state === 'parry' ? PALETTE.gold : 0xd4c4a6;

  const stride = grounded ? run : 5;
  const rearFoot = -2 - Math.max(0, swing) * 0.87 - tuck * 0.8;
  const leadFoot = -2 - Math.max(0, -swing) * 0.87 - tuck * 1.3;
  const turn = dodging ? clamp01((stateTick - 2) / 13) * Math.PI * 2 : 0;
  paint.save();
  if (turn) {
    paint.translateCanvas(0, -24);
    paint.rotateCanvas(turn);
    paint.translateCanvas(0, 24);
  }
  const rearLeg = [bodyX - 7, center + 12, -6 + stride, rearFoot - 11, -9 + stride, rearFoot];
  const leadLeg = [bodyX + 6, center + 12, 9 - stride, leadFoot - 12, 7 - stride, leadFoot];
  line(paint, frame, 8, rearLeg);
  line(paint, wood, 3, rearLeg);
  line(paint, frame, 8, leadLeg);
  line(paint, edge, 3, leadLeg);
  line(paint, wood, 4, [-12 + stride, rearFoot, -3 + stride, rearFoot]);
  line(paint, edge, 4, [6 - stride, leadFoot, 14 - stride, leadFoot]);
  paint.translateCanvas(bodyX, 0);
  const backHandX = guarding ? handX - 9 : dodging ? 2 : -12 - swing * 0.62;
  const rearArm = [-8, center - 11, -16, center + 4, backHandX, center + 5 - tuck * 0.28];
  line(paint, frame, 8, rearArm);
  line(paint, wood, 2.8, rearArm);
  polygon(paint, frame, [-10, center - 16, 10, center - 16, 12, center - 8, 8, center + 11,
    -8, center + 11, -12, center - 8]);
  polygon(paint, wood, [-7, center - 13, 7, center - 13, 9, center - 7, 6, center + 7,
    -6, center + 7, -9, center - 7]);
  line(paint, 0x6b5f5a, 1, [-7, center - 6, 7, center - 6]);
  line(paint, 0x6b5f5a, 1, [-6, center + 1, 6, center + 1]);
  line(paint, frame, 5, [0, center + 9, 0, center + 14]);
  const elbowX = (handX + 12) * 0.5;
  const elbowY = (handY + center - 5) * 0.5;
  const leadArm = [8, center - 10, elbowX, elbowY, handX, handY];
  line(paint, frame, 8, leadArm);
  line(paint, edge, 3.1, leadArm);
  circle(paint, frame, elbowX, elbowY, 3.2);
  circle(paint, edge, handX, handY, 3.3);
  rect(paint, frame, -2, headY + 5, 4, 5);
  polygon(paint, frame, [-8, headY - 6, -6, headY - 11, 6, headY - 11, 8, headY - 6,
    8, headY + 4, 5, headY + 7, -5, headY + 7, -8, headY + 4]);
  rect(paint, wood, -6, headY - 7, 12, 11);
  rect(paint, edge, -4, headY - 8, 8, 2);
  paint.restore();
}

function weaponTrace(player, tick) {
  if (player.state !== 'attack') return null;
  const strike = ATTACKS[player.attackId];
  const elapsed = player.stateTick - strike.startup;
  if (elapsed < 0 || elapsed >= Math.min(9, strike.active)) return null;
  const pose = playerKinetics(player, tick);
  const { x, y, axisX, axisY } = toolAnchor(pose, player.weapon);
  const edge = player.weapon === 'foice' ? 28 : 0;
  return {
    x: player.x + (pose.bodyX + x - axisY * edge) * player.facing,
    y: player.y + (y + axisX * edge) * 0.72,
    id: player.attackId,
    born: tick,
    weapon: player.weapon,
  };
}

function drawTrace(paint, points, tick) {
  for (let index = 1; index < points.length; index++) {
    const a = points[index - 1];
    const b = points[index];
    if (a.id !== b.id || b.born - a.born > 4) continue;
    const gain = clamp01(1 - (tick - a.born) / 8);
    const color = b.weapon === 'daga' ? PALETTE.mint : PALETTE.gold;
    const stroke = [a.x, a.y, b.x, b.y];
    line(paint, color, 7 * gain + 2, stroke, gain * 0.22);
    line(paint, PALETTE.bone, 1.8, stroke, gain * 0.68);
  }
}

function enemyPose(paint, enemy, tick) {
  const boss = enemy.kind === 'guardiao';
  const stride = Math.sin(tick * (boss ? 0.37 : 0.56));
  const stepOffset = ['walk', 'attack'].includes(enemy.state) ? stride * (boss ? 6 : 9) : 0;
  const winding = enemy.state === 'telegraph';
  const striking = enemy.state === 'attack';
  const recovering = enemy.state === 'recover';
  const hit = enemy.state === 'hurt' || enemy.state === 'airborne';
  const sweep = enemy.attackId === 'boss-sweep';
  const charge = enemy.attackId === 'boss-charge';
  const fissure = enemy.attackId === 'boss-fissure';
  const windup = winding ? clamp01((enemy.stateTick + 1) / (boss ? 26 : 16)) : 0;
  const follow = recovering ? 1 - clamp01(enemy.stateTick / 14) : 0;
  const extension = striking ? 1 : follow * 0.55;
  const height = enemy.h;
  const width = Math.max(enemy.w, height * 0.53);
  const center = -height * 0.54 + (fissure && winding ? -6 : 7 * windup) + follow * 9;
  const nose = width * (0.32 + extension * (boss ? 0.22 : 0.45) - windup * 0.17);
  const rim = boss ? 0xa49a9d : 0x708b8c;
  const shade = boss ? 0x5c4d60 : 0x394b57;
  const highlight = winding ? PALETTE.gold : hit ? 0xffb8a2
    : enemy.phase === 2 ? PALETTE.vermilion : PALETTE.mint;

  const recoil = hit ? -7 * (1 - clamp01(enemy.stateTick / 10)) : 0;
  paint.save();
  paint.translateCanvas(recoil, 0);
  polygon(paint, 0x171b29, [-width * 0.49, center - 12, -width * 0.22, center - 29,
    width * 0.38, center - 24, nose, center, width * 0.33, 0, -width * 0.27, -2]);
  polygon(paint, shade, [-width * 0.4, center - 11, -width * 0.25, center - 26,
    width * 0.21, center - 18, width * 0.15, center + 11, -width * 0.29, -7]);
  line(paint, rim, 2, [-width * 0.42, center - 10, -width * 0.23, center - 25, width * 0.27, center - 18]);
  line(paint, shade, 6, [-width * 0.17, center + 5, -width * 0.33 + stepOffset, -3]);
  line(paint, rim, 4, [width * 0.21, center + 8, width * 0.32 - stepOffset, -2]);
  const foot = width * 0.32 - stepOffset;
  line(paint, 0x1a1926, boss ? 5 : 3, [foot - 3, -2, foot + 6, -2]);

  const headY = boss ? center - 25 + follow * 5 : center - 10 + extension * 4;
  const headX = boss ? 5 + extension * 5 : width * 0.30 + extension * 10 - windup * 6;
  const headW = boss ? 16 : 12;
  polygon(paint, hit ? 0xa66b71 : rim, [headX - headW, headY - 5, headX - headW + 6, headY - 15,
    headX + headW - 2, headY - 14, headX + headW, headY + 4, headX + 3, headY + 13,
    headX - headW + 3, headY + 7]);
  polygon(paint, shade, [headX - headW + 4, headY + 1, headX + headW - 1, headY - 2,
    headX + headW - 5, headY + 7, headX + 2, headY + 12]);
  line(paint, highlight, boss ? 2 : 1.5, [headX + 1, headY - 4, headX + headW - 2, headY - 4]);
  line(paint, PALETTE.ink, 1.5, [headX - 2, headY + 4, headX + 4, headY + 7, headX + 10, headY + 4]);

  if (boss) {
    const wrist = [16 + extension * 17 - windup * (sweep ? 36 : 9),
      center + 6 - windup * (fissure ? 35 : 12) + (fissure ? extension * 20 : 0)];
    polygon(paint, 0x373043, [-27, center - 21, -15, center - 32, 2, center - 24,
      -3, center - 15, -21, center - 12]);
    line(paint, 0x88788b, 2, [-27, center - 21, -15, center - 32, 2, center - 24]);
    polygon(paint, 0x756277, [4, center - 18, 16, center - 22, 24, center - 13, 14, center - 7, 7, center - 9]);
    line(paint, 0x332b39, 10, [10, center - 9, (20 + wrist[0]) * 0.5, center + 9, ...wrist]);
    line(paint, rim, 2, [10, center - 10, (20 + wrist[0]) * 0.5, center + 8, ...wrist]);
    const angle = -0.79 - (fissure ? 1.1 : charge ? 0.2 : 0.65) * windup
      + (fissure ? 1.85 : charge ? 0.64 : 1.02) * extension;
    paint.save();
    paint.translateCanvas(...wrist);
    paint.rotateCanvas(angle);
    line(paint, 0x9b7f82, 5, [-22, 0, 43, 0]);
    polygon(paint, 0x806b78, [21, 2, 34, -21, 52, -20, 62, -3, 43, 8, 28, 7]);
    line(paint, rim, 2, [34, -21, 52, -20, 62, -3, 43, 8]);
    paint.restore();
    if (enemy.phase === 2) {
      line(paint, 0xd18378, 1.4, [-8, center - 13, -3, center - 5, -7, center, 3, center + 12], 0.78);
    }
  } else {
    const pawY = center + 13 - extension * 8 + windup * 5;
    line(paint, shade, 7, [width * 0.21, center, nose, center + 7, nose + 5, pawY]);
    line(paint, rim, 2, [width * 0.21, center - 3, nose, center + 3, nose + 7, pawY - 2]);
    for (let index = 0; index < 3; index++) {
      line(paint, rim, 1, [nose + 4, pawY - 4 + index * 2, nose + 9 + extension * 4, pawY - 3 + index * 2]);
    }
  }
  paint.restore();
}

function floorSignals(paint, enemy, tick) {
  const warning = enemy.state === 'telegraph';
  if ((!warning && enemy.state !== 'attack') || !enemy.attackBox) return;
  const { x, width } = enemy.attackBox;
  const pulse = 0.29 + Math.sin(tick * 0.25) * 0.07;
  const bottom = enemy.y;
  const accent = enemy.unblockable ? PALETTE.vermilion : PALETTE.gold;
  rect(paint, PALETTE.vermilion, x, bottom - 5, width, 5, warning ? pulse : 0.64);
  line(paint, accent, 1, [x, bottom - 6, x + width, bottom - 6], 0.74);
  for (const edge of [x, x + width]) {
    line(paint, accent, 1.25, [edge, bottom - 11, edge, bottom - 2], warning ? 0.73 : 0.85);
  }
  if (enemy.attackId === 'boss-charge') {
    for (let offset = 9; offset < width - 8; offset += 16) {
      const point = x + offset;
      line(paint, accent, 1.4, [point - enemy.facing * 4, bottom - 11, point, bottom - 7,
        point - enemy.facing * 4, bottom - 3], 0.73);
    }
  }
  if (enemy.unblockable) {
    for (let offset = 5; offset < width - 6; offset += 12) {
      const spike = warning ? 9 + offset % 7 : 22 + offset % 5;
      line(paint, PALETTE.vermilion, 2, [x + offset, bottom - 2, x + offset + 3, bottom - spike,
        x + offset + 6, bottom - 2], warning ? 0.64 : 0.84);
    }
  }
  if (!warning) return;
  const high = bottom - enemy.h - 18;
  if (enemy.unblockable) {
    line(paint, accent, 1.6, [enemy.x - 6, high + 4, enemy.x, high - 7, enemy.x + 6, high + 4, enemy.x - 6, high + 4], 0.9);
  } else {
    polygon(paint, accent, [enemy.x, high - 5, enemy.x + 4, high,
      enemy.x, high + 5, enemy.x - 4, high], 0.92);
  }
}

function guardSignal(paint, player) {
  if (player.state !== 'guard') return;
  const { x, y, facing, parryWindow } = player;
  line(paint, parryWindow ? PALETTE.gold : PALETTE.mint, 1.6, [
    x + facing * 15, y - 39, x + facing * 23, y - 33,
    x + facing * 25, y - 24, x + facing * 20, y - 15,
  ], parryWindow ? 0.82 : 0.56);
}

function impact(paint, effect, reduced) {
  const { type, x, y, age, duration, facing, weapon, attackId, id } = effect;
  const fade = 1 - age / duration;
  if (type === 'bafo-fired') {
    const reach = ATTACKS['b-01']?.reach ?? 120;
    const extent = reduced ? reach : reach * Math.min(1, 0.45 + age / 8);
    polygon(paint, 0xcb662e, [x, y, x + facing * extent, y - 28, x + facing * extent, y + 18], fade * .46);
    for (let i = 0; i < (reduced ? 1 : 5); i += 1) {
      const drift = extent * (0.2 + i * 0.16);
      circle(paint, i % 2 ? 0xe8883f : 0xffc46b, x + facing * drift,
        y + Math.sin(i * 2 + age * .23) * (4 + i * 2), 6 + i * 2, fade * .7);
    }
    return;
  }
  if (type === 'range') {
    line(paint, 0x86d3ee, 1, [x - facing * 9, y + 5, x, y, x - facing * 9, y - 5], fade * 0.64);
    return;
  }
  if (type === 'swing') {
    if (attackId === 'boss-fissure' || attackId === 'b-01' || attackId?.startsWith('l-') || attackId?.startsWith('demon-')) return;
    const fromPlayer = id === 'player';
    const dagger = weapon === 'daga' || attackId?.startsWith('d-');
    const radius = fromPlayer ? (ATTACKS[attackId]?.reach ?? 55) * 0.74 : id.startsWith('guardiao') ? 82 : 34;
    const direction = attackId === 'f-04' ? -0.87 : attackId === 'f-06' ? 0.53 : -0.21;
    const center = facing < 0 ? Math.PI - direction : direction;
    const color = fromPlayer ? dagger ? PALETTE.mint : PALETTE.gold : PALETTE.vermilion;
    if (dagger || attackId === 'boss-charge') {
      for (let index = 0; index < 3; index++) {
        const extent = radius * (0.57 + 0.14 * index);
        const top = y - 5 + index * 4;
        line(paint, color, index === 1 ? 2 : 1, [x + facing * (extent * 0.5), top,
          x + facing * (extent + age * 1.3), top - 2], fade * (0.32 + index * 0.09));
      }
    } else {
      const spread = attackId === 'f-04' ? 0.78 : 0.45;
      arc(paint, color, 4 * fade + 1, x, y,
        radius + age * 0.63, center - spread, center + spread, fade * 0.31);
      arc(paint, fromPlayer ? PALETTE.bone : color, 1.5, x, y,
        radius + 2, center - spread * 0.8, center + spread * 0.73, fade * 0.75);
    }
    return;
  }
  if (['jump', 'land', 'dodge'].includes(type)) {
    const spread = type === 'land' ? 1.1 + (effect.force ?? 0) : 1;
    for (let index = 0; index < (reduced ? 2 : 5); index++) {
      const direction = index % 2 ? -1 : 1;
      const sx = x + direction * (4 + age * spread + index * 3);
      rect(paint, PALETTE.violet, sx, y - 1 - age * (0.25 + index * 0.14), 3 + index % 2, 1.6,
        fade * (0.48 + index * 0.04));
    }
    if (effect.count === 2) {
      arc(paint, PALETTE.violet, 1.5, x, y - 6, 8 + age, 0.23, 2.9, fade * 0.69);
    }
    if (type === 'land' && effect.force > 0.6) {
      line(paint, PALETTE.bone, 1.7, [x - age * spread, y + 1, x + age * spread, y + 1], fade * 0.6);
    }
    return;
  }
  const color = type === 'hurt' || type === 'phase' ? PALETTE.vermilion
    : type === 'parry' || type === 'guard' ? PALETTE.gold : PALETTE.mint;
  const count = reduced ? 3 : ({ parry: 8, hit: 7, defeat: 9, phase: 10 }[type] ?? 4);
  for (let index = 0; index < count; index++) {
    const angle = index / count * Math.PI * 2 + 0.17;
    const distance = age * (0.9 + index % 3 * 0.48);
    const sx = x + Math.cos(angle) * distance;
    const sy = y + Math.sin(angle) * distance - (effect.launched || type === 'defeat' ? age * 0.66 : 0);
    line(paint, color, 1 + fade * 1.4, [sx, sy,
      sx + Math.cos(angle) * (2 + fade * 5), sy + Math.sin(angle) * (2 + fade * 5)], fade * 0.82);
  }
  if (type === 'parry') {
    const width = 8 + age * 1.65;
    line(paint, PALETTE.gold, 1.9, [x - width, y, x, y - width * 0.72,
      x + width, y, x, y + width * 0.72, x - width, y], fade * 0.73);
  }
}

export class Arena extends Phaser.Scene {
  constructor() {
    super('arena');
  }

  init(data = {}) {
    let storage;
    try { storage = globalThis.localStorage; } catch { /* Storage can be disabled. */ }
    this.world = data.world ?? createWorld(storage);
    this.entry = data;
  }

  preload() {
    preloadPilotScenery(this);
    preloadActorSprites(this);
    if (!this.textures.exists('dourado')) {
      this.load.image('dourado', new URL('./assets/pilot/gate_light.webp', import.meta.url).href);
    }
  }

  create() {
    const room = worldRoom(this.world);
    this.geometry = { ...ARENA, platforms: room.platforms };
    this.simulation = createSimulation({
      arena: this.geometry, enemies: room.enemies, spawnX: this.entry.spawnX ?? this.world.spawnX,
      player: { ...this.entry.player, canDoubleJump: this.world.flame, canAirDodge: this.world.flame,
        tongueUnlocked: this.world.tongueUnlocked, mastery: this.world.mastery,
        bafoUnlocked: this.world.bafoUnlocked }, campaign: true,
      style: this.entry.style,
    });
    this.inputAdapter = this.registry.get('inputAdapter');
    this.tongueTrajectory = createTongueTrajectory(Phaser);
    this.tongueStroke = { start: { x: 0, y: 0 }, tip: { x: 0, y: 0 } };
    this.remainder = 0;
    this.lowVisuals = Boolean(this.registry.get('lowVisuals'));
    this.domHud = Boolean(this.registry.get('domHud'));
    this.effects = [];
    this.trace = [];
    this.visualTick = 0;
    this.gaitTick = 0;
    this.cameraImpulse = 0;
    this.finisherUntil = 0;
    this.harvest = null;
    this.finishBars = [9, ARENA.height - 9].map((y) =>
      this.add.rectangle(ARENA.width / 2, y, ARENA.width + 32, 18, 0x11101a, 0.92)
        .setDepth(7).setVisible(false));
    this.landing = null;
    this.motionPreference = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
    this.statusText = '';
    this.statusUntil = 0;
    this.hudSignature = '';

    this.scenery = createScenery(this, this.geometry, room.ambience);
    this.gateArt = room.id === 'portao' && this.textures.exists('dourado')
      ? this.add.image(736, ARENA.floor, 'dourado').setOrigin(.5, 1).setScale(.65).setDepth(-15).setVisible(false)
      : null;
    this.actorSprites = createActorSprites(this);
    this.spiritAura = createSpiritAura(this);
    this.spiritActors = new Map();
    this.resetCat();
    this.escort = {
      id: 'escort', kind: 'garota', x: this.simulation.player.x - 71, y: ARENA.floor,
      facing: this.simulation.player.facing, state: 'idle', stateTick: 0,
    };
    this.shadows = this.add.graphics();
    this.actors = new Map();
    this.playerPaint = this.add.graphics().setDepth(3);
    this.tracePaint = this.add.graphics().setDepth(4);
    this.effectPaint = this.add.graphics().setDepth(5);
    this.debugPaint = this.add.graphics().setDepth(6);
    this.markerPaint = this.add.graphics().setDepth(1);
    this.markerSignature = '';
    this.hudPaint = this.add.graphics().setDepth(7);
    const hudStyle = { color: '#eddfc7', fontFamily: 'monospace', fontSize: '16px' };
    this.weaponLabel = this.add.text(23, 18, '', hudStyle).setDepth(8);
    this.enemyLabel = this.add.text(ARENA.width - 23, 18, '', hudStyle).setOrigin(1, 0).setDepth(8);
    this.notice = this.add.text(ARENA.width / 2, 21, '', {
      color: '#f0d7a6',
      fontFamily: 'monospace',
      fontSize: '14px',
      backgroundColor: '#17141e',
      padding: { x: 12, y: 7 },
    }).setOrigin(0.5, 0).setDepth(8).setVisible(false);
    if (this.domHud) {
      this.weaponLabel.setVisible(false);
      this.enemyLabel.setVisible(false);
      this.hudPaint.setVisible(false);
    }

    this.renderArena();
    this.publishHud();
    if (this.entry.world && !this.motionPreference?.matches) this.cameras.main.fadeIn(145, 12, 15, 22);
  }

  update(_time, delta) {
    const model = this.simulation;
    this.remainder = Math.min(this.remainder + delta, STEP_MS * 5);
    if (this.remainder < STEP_MS) return;
    while (this.remainder >= STEP_MS) {
      const input = this.inputAdapter?.sample() ?? {};
      const stepped = !this.world.dialogue && !this.world.spiritChoice && !input.reset;
      if (stepped) step(model, input);
      this.remainder -= STEP_MS;
      const change = stepWorld(this.world, model, input);
      model.player.canDoubleJump = this.world.flame;
      model.player.canAirDodge = this.world.flame;
      model.player.bafoUnlocked = Boolean(this.world.bafoUnlocked);
      if (change?.room) {
        const { hp, maxHp, weapon } = model.player;
        this.scene.restart({
          world: this.world, spawnX: change.spawnX, style: model.style,
          player: { hp: change.heal ? maxHp : Math.max(1, hp), maxHp, weapon,
            bafoCooldown: change.heal ? 0 : model.player.bafoCooldown },
        });
        return;
      }
      this.visualTick += 1;
      if (model.player.state === 'run') this.gaitTick += Math.abs(model.player.vx) / 5;
      else this.gaitTick = 0;
      this.cameraImpulse *= 0.76;
      if (stepped) {
        for (const event of model.events) this.present(event);
      }
      for (const effect of this.effects) effect.age++;
      this.effects = this.effects.filter((effect) => effect.age < effect.duration);
      this.advanceCat();
      this.advanceEscort();
      this.recordTrace();
    }
    this.renderArena();
    this.publishHud();
  }

  advanceEscort() {
    const { player } = this.simulation;
    const { escort } = this;
    const crossing = this.world.dialogue?.crossesGate;
    const target = crossing ? 786
      : Phaser.Math.Clamp(player.x - player.facing * 87, ARENA.left + 18, ARENA.right - 18);
    const dx = target - escort.x;
    if (Math.abs(dx) > 10) {
      escort.x += Phaser.Math.Clamp(dx * 0.055, -2.7, 2.7);
      escort.facing = Math.sign(dx);
      escort.state = 'walk';
    } else escort.state = 'idle';
    escort.y += (ARENA.floor - 3 - escort.y) * 0.08;
    escort.stateTick += 1;
  }

  resetCat() {
    const { player } = this.simulation;
    this.catVisual = this.actorSprites.hasFamily('gato') ? {
      id: 'cat', kind: 'gato', x: player.x - 45, y: player.y, facing: player.facing,
      vx: 0, vy: 0, w: 15, h: 15, state: 'idle', stateTick: 0,
      grounded: true, playerGround: player.y, gait: 0,
    } : null;
  }

  advanceCat() {
    const cat = this.catVisual;
    if (!cat) return;
    const { player } = this.simulation;
    const target = Phaser.Math.Clamp(player.x - player.facing * 44, ARENA.left + cat.w, ARENA.right - cat.w);
    const separation = target - cat.x;
    const desired = Math.abs(separation) < 8 ? 0 : Phaser.Math.Clamp(separation * 0.17, -5.8, 5.8);
    cat.vx = Phaser.Math.Linear(cat.vx, desired, cat.grounded ? 0.25 : 0.15);
    const wasGrounded = cat.grounded;
    cat.x += cat.vx;
    if (Math.abs(cat.vx) > 0.25) cat.facing = Math.sign(cat.vx);
    if (player.grounded) cat.playerGround = player.y;
    const previousY = cat.y;
    const destination = ARENA.platforms.find(({ x, y, width }) =>
      y === cat.playerGround && player.x >= x && player.x <= x + width);
    if (destination && cat.y > destination.y + 4 && wasGrounded
      && cat.x >= destination.x - 29 && cat.x <= destination.x + destination.width + 29) {
      cat.vy = -13;
    }
    cat.grounded = false;
    cat.vy = Math.min(9.5, cat.vy + 0.58);
    cat.y += cat.vy;
    const support = cat.vy >= 0 && this.geometry.platforms.find(({ x, y, width }) =>
      previousY <= y && y <= cat.y && cat.x >= x && cat.x <= x + width);
    if (support || cat.y >= ARENA.floor) {
      cat.y = support?.y ?? ARENA.floor;
      cat.vy = 0;
      cat.grounded = true;
    }
    const next = !cat.grounded ? (cat.vy < 0 ? 'jump' : 'fall') : Math.abs(cat.vx) > 0.3 ? 'run' : 'idle';
    if (next === 'run') cat.gait += 0.45 + Math.abs(cat.vx) * 0.19;
    else if (next === 'idle') cat.gait = 0;
    cat.state = next;
    cat.stateTick = cat.gait;
  }

  recordTrace() {
    this.trace = this.trace.filter(({ born }) => this.visualTick - born < 8);
    if (this.simulation.outcome !== 'playing') return;
    const next = weaponTrace(this.simulation.player, this.visualTick);
    if (!next) return;
    const last = this.trace.at(-1);
    if (!last || Math.abs(last.x - next.x) + Math.abs(last.y - next.y) > 1.4) this.trace.push(next);
  }

  present(event) {
    const { tick, player, enemies } = this.simulation;
    if (event.type === 'victory' && !enemies.length) return;
    if (event.type === 'reset') {
      this.statusText = '';
      this.statusUntil = 0;
      this.effects = [];
      this.trace = [];
      this.cameraImpulse = 0;
      this.finisherUntil = 0;
      this.harvest = null;
      this.landing = null;
      this.resetCat();
      return;
    }
    if (EVENT_LABELS[event.type]) {
      this.statusText = event.type === 'phase' && event.id === 'demonio-da-fenda'
        ? 'Demônio da Fenda · segunda fase' : EVENT_LABELS[event.type];
      this.statusUntil = tick + 72;
    }
    if (['finisher', 'tongue-acquired', 'tongue-finish'].includes(event.type)) {
      this.finisherUntil = this.visualTick + 22;
      this.cameraImpulse = Math.max(this.cameraImpulse, 0.023);
    }
    if (event.type === 'tongue-acquired') {
      const target = enemies.find(enemy => enemy.id === event.targetId);
      if (target) this.harvest = { x: target.x, y: target.y - 43, born: this.visualTick };
    }
    if (event.type === 'hit' && event.absorbed) {
      this.statusText = 'Armadura · use um golpe forte ou espere a abertura';
      this.statusUntil = tick + 72;
    }
    const force = event.type === 'land' ? clamp01((event.speed ?? 8) / 13) : 0;
    if (event.type === 'land' && event.id === 'player') {
      this.landing = { born: this.visualTick, force };
    }
    if (['hit', 'parry', 'hurt'].includes(event.type) || (force > 0.8 && event.attackId)) {
      const amplitude = event.type === 'parry' ? 0.008
        : event.type === 'hurt' ? 0.010 : 0.003 + (event.damage ?? 8) * 0.00025;
      this.cameraImpulse = Math.max(this.cameraImpulse, amplitude);
    }
    if (['swing', 'parry', 'guard', 'evade', 'hurt', 'defeat', 'hit', 'jump', 'land', 'dodge', 'phase', 'bafo-fired'].includes(event.type)) {
      const actor = event.id === 'player' ? player : enemies.find(({ id }) => id === event.id);
      const floorCue = ['jump', 'land', 'dodge'].includes(event.type);
      if (this.effects.length >= (this.lowVisuals ? 10 : 22)) this.effects.shift();
      const offset = ['parry', 'guard'].includes(event.type) ? player.facing * 16 : 0;
      const facing = event.facing ?? actor?.facing ?? player.facing;
      const reach = event.type === 'swing' && actor?.attackBox && this.actorSprites.hasEmbeddedSwing(actor)
        ? actor.attackBox : null;
      this.effects.push({
        ...event,
        type: reach ? 'range' : event.type,
        x: reach ? reach.x + (facing > 0 ? reach.width : 0) : event.x + offset,
        y: reach ? reach.y + reach.height * 0.5 : event.y - (floorCue ? 1 : (actor?.h ?? player.h) * 0.49),
        facing,
        force,
        weapon: event.id === 'player' ? player.weapon : undefined,
        age: 0,
        duration: reach ? 5 : event.type === 'parry' ? 17 : event.type === 'swing' ? 8 : 12,
      });
    }
    this.playCue(event);
  }

  playCue({ type, id, attackId, speed }) {
    const context = this.sound.context;
    if (!context || context.state !== 'running' || this.sound.mute || this.registry.get('muted')) return;
    const tones = {
      swing: id === 'player' && attackId?.startsWith('d-')
        ? [410, 168, 0.05, 'triangle', 0.016] : [190, 98, 0.075, 'triangle', 0.026],
      hit: [114, 58, 0.095, 'triangle', 0.05],
      guard: [270, 140, 0.10, 'triangle', 0.04],
      parry: [720, 1150, 0.15, 'sine', 0.05],
      evade: [320, 510, 0.065, 'triangle', 0.022],
      land: [125, 53, 0.07, 'triangle', 0.008 + clamp01((speed ?? 8) / 13) * 0.023],
      hurt: [105, 62, 0.17, 'sawtooth', 0.027],
      phase: [103, 143, 0.25, 'triangle', 0.034],
      'tongue-capture': [520, 210, 0.12, 'triangle', 0.025],
      'tongue-throw': [175, 70, 0.15, 'triangle', 0.042],
      'tongue-acquired': [297, 520, 0.26, 'sine', 0.037],
      'bafo-fired': [145, 54, 0.19, 'triangle', 0.04],
      victory: [332, 497, 0.28, 'sine', 0.042],
    };
    const tone = tones[type];
    if (!tone) return;
    const [pitch, ending, duration, wave, volume] = tone;
    const now = context.currentTime;
    const oscillator = context.createOscillator();
    const amplitude = context.createGain();
    amplitude.gain.setValueAtTime(volume, now);
    amplitude.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    oscillator.type = wave;
    oscillator.frequency.setValueAtTime(pitch, now);
    oscillator.frequency.exponentialRampToValueAtTime(ending, now + duration);
    oscillator.connect(amplitude);
    amplitude.connect(this.sound.masterVolumeNode ?? context.destination);
    oscillator.start(now);
    oscillator.stop(now + duration);
  }

  renderArena() {
    const { player, enemies, tick, outcome } = this.simulation;
    const reduced = this.registry.get('reducedMotion') ?? this.motionPreference?.matches;
    const cinematic = !reduced && this.visualTick < this.finisherUntil;
    for (const bar of this.finishBars) {
      if (bar.visible !== cinematic) bar.setVisible(cinematic);
    }
    const impulse = reduced || this.cameraImpulse < 0.0005 ? 0 : this.cameraImpulse;
    if (this.cameras.main.zoom !== 1 + impulse) this.cameras.main.setZoom(1 + impulse);
    this.scenery.update(reduced ? 0 : this.visualTick, reduced ? ARENA.width / 2 : player.x);

    this.shadows.clear();
    const actors = this.lowVisuals ? [] : this.catVisual ? [player, ...enemies, this.catVisual] : [player, ...enemies];
    for (const entity of actors) {
      if (entity.state === 'dead') continue;
      const shadowWidth = entity.w * (entity.grounded ? 1.35 : 0.8);
      this.shadows.fillStyle(PALETTE.ink, entity.grounded ? 0.76 : 0.28);
      const support = this.geometry.platforms.find((surface) =>
        entity.y <= surface.y && entity.x >= surface.x && entity.x <= surface.x + surface.width);
      const shadowY = entity.grounded ? entity.y - 2 : (support?.y ?? ARENA.floor) - 1;
      this.shadows.fillEllipse(entity.x, shadowY, shadowWidth, 5);
    }
    for (const enemy of enemies) floorSignals(this.shadows, enemy, tick);

    if (this.catVisual) this.actorSprites.render(this.catVisual, tick);
    const journey = worldHud(this.world);
    this.gateArt?.setVisible(journey.gateOpen);
    this.spiritAura.update(player, journey.spiritAlignment?.score ?? 0, this.visualTick, reduced, this.lowVisuals);
    const spirits = worldSpiritActors(this.world, player);
    for (const [id, spirit] of this.spiritActors) {
      if (!spirits.some(actor => actor.id === id)) {
        this.actorSprites.render({ ...spirit, state: 'dead' }, tick);
        this.spiritActors.delete(id);
      }
    }
    for (const spirit of spirits) {
      this.actorSprites.render(spirit, this.visualTick);
      this.spiritActors.set(spirit.id, spirit);
    }
    this.actorSprites.render({ ...this.escort, state: journey.escort ? this.escort.state : 'dead' }, tick);
    const landingAge = this.visualTick - (this.landing?.born ?? -10);
    const landingPose = player.grounded && ['run', 'idle'].includes(player.state)
      ? clamp01(1 - landingAge / 6) * (this.landing?.force ?? 0) * (reduced ? 0.07 : 0.15) : 0;
    const pose = player.state === 'run' ? { ...player, stateTick: this.gaitTick } : player;
    const playerInAtlas = this.actorSprites.render(pose, tick, { landing: landingPose, landingAge });
    this.playerPaint.setVisible(!playerInAtlas);
    if (!playerInAtlas) {
      this.playerPaint.clear()
        .setPosition(Math.round(player.x), Math.round(player.y))
        .setScale(player.facing * (1 + landingPose * 0.32), 0.72 * (1 - landingPose))
        .setAngle(player.state === 'dead' ? -70 * player.facing : 0)
        .setAlpha(player.invulnerable && player.state === 'hurt' ? 0.78 : 1);
      playerPose(this.playerPaint, player, tick);
    }

    for (const enemy of enemies) {
      const enemyInAtlas = this.actorSprites.render(enemy, tick);
      let paint = this.actors.get(enemy.id);
      if (enemy.state === 'dead' || enemyInAtlas) {
        paint?.setVisible(false);
        continue;
      }
      if (!paint) {
        paint = this.add.graphics().setDepth(3);
        this.actors.set(enemy.id, paint);
      }
      paint.clear().setVisible(true).setPosition(Math.round(enemy.x), Math.round(enemy.y)).setScale(enemy.facing, 1);
      enemyPose(paint, enemy, tick);
    }
    for (const [id, paint] of this.actors) {
      if (!enemies.some((enemy) => enemy.id === id)) paint.setVisible(false);
    }
    this.tracePaint.clear();
    if (!playerInAtlas && !reduced) drawTrace(this.tracePaint, this.trace, this.visualTick);
    this.effectPaint.clear();
    if (playerInAtlas) guardSignal(this.effectPaint, player);
    if (player.state === 'charge') {
      const readiness = clamp01(player.chargeRatio ?? 0);
      circle(this.effectPaint, PALETTE.gold, player.x + player.facing * 24, player.y - 37,
        3 + readiness * 6, 0.55 + readiness * 0.4);
    }
    this.renderTongue(player, enemies);
    for (const effect of this.effects) impact(this.effectPaint, effect, reduced || this.lowVisuals);
    this.renderMarkers();
    this.renderDebug();

    if (this.domHud) return;
    const message = outcome === 'won' ? 'Treino concluído · use Reiniciar para repetir'
      : outcome === 'lost' ? 'Treino interrompido · use Reiniciar para tentar de novo'
        : tick < this.statusUntil ? this.statusText : '';
    this.notice.setText(message).setVisible(Boolean(message));
  }

  chooseSpirit(id) {
    if (chooseSpiritOption(this.world, id)) this.publishHud();
  }

  renderTongue(player, enemies) {
    const draw = (actor, box, target, warning, captive) => {
      const stroke = this.tongueStroke;
      const hand = actor === player ? this.actorSprites.anchorFor?.(actor, 'whip') : null;
      stroke.start.x = hand?.x ?? actor.x + actor.facing * (actor === player ? 10 : 13);
      stroke.start.y = hand?.y ?? actor.y - (actor === player ? 34 : 46);
      stroke.tip.x = target ? target.x : box.x + (actor.facing > 0 ? box.width : 0);
      stroke.tip.y = target ? target.y - target.h * 0.5 : box.y + box.height * 0.5;
      if (warning) stroke.tip.x = stroke.start.x + actor.facing * 21;
      stroke.bend = captive ? 7 : warning ? 8 : -11;
      stroke.alpha = warning ? 0.58 : 0.96;
      stroke.width = warning ? 2 : 4;
      stroke.color = actor === player ? 0xf68d8d : 0xd46256;
      this.tongueTrajectory.draw(this.effectPaint, stroke);
    };
    const age = this.visualTick - (this.harvest?.born ?? -30);
    if (age >= 0 && age < 16) {
      const stroke = this.tongueStroke;
      stroke.start.x = player.x + player.facing * 15;
      stroke.start.y = player.y - 33;
      stroke.tip.x = Phaser.Math.Linear(this.harvest.x, stroke.start.x, age / 16);
      stroke.tip.y = Phaser.Math.Linear(this.harvest.y, stroke.start.y, age / 16);
      stroke.bend = -5 - age * 0.3;
      stroke.alpha = 1 - age / 24;
      stroke.width = 5;
      stroke.color = 0xf68d8d;
      this.tongueTrajectory.draw(this.effectPaint, stroke);
      return;
    }
    if (player.weapon === 'lingua') {
      const captive = enemies.find(enemy => enemy.id === player.grabbedEnemyId);
      if (captive || player.attackBox) draw(player, player.attackBox, captive, false, Boolean(captive));
    }
    for (const enemy of enemies) {
      if (enemy.kind !== 'demonio' || !enemy.attackBox || !['demon-lash', 'demon-sweep'].includes(enemy.attackId)) continue;
      const warning = enemy.state === 'telegraph';
      if (warning || !this.actorSprites.hasEmbeddedSwing(enemy)) draw(enemy, enemy.attackBox, null, warning, false);
    }
  }

  renderMarkers() {
    const markers = worldMarkers(this.world).filter(({ id, state }) =>
      state !== 'hidden' || this.world.target?.id === id);
    const signature = JSON.stringify(markers);
    if (signature === this.markerSignature) return;
    this.markerSignature = signature;
    const paint = this.markerPaint;
    paint.clear();
    for (const { type, x, y, state } of markers) {
      if (state === 'collected') continue;
      if (type === 'tongue-seal' && state === 'open') continue;
      const color = ['locked', 'closed'].includes(state) ? 0x9c6c71
        : type === 'perception' || type === 'bafo-unlock' ? 0xf2c88a : PALETTE.mint;
      if (type === 'tongue-seal' && state !== 'open') {
        paint.lineStyle(3, 0xd69264, 0.95).strokeCircle(x, y - 43, 9);
        line(paint, 0xdeb486, 2, [x - 7, y - 49, x, y - 64, x + 7, y - 49], 0.92);
      } else if (type === 'spirit-field') {
        line(paint, 0xf2dc9e, 2, [x - 15, y - 3, x - 11, y - 24, x, y - 32,
          x + 11, y - 24, x + 15, y - 3], 0.9);
      } else if (type === 'spirit-npc') {
        circle(paint, PALETTE.bone, x, y - 67, 3, 0.82);
      } else if (type === 'exit' || type === 'gate' || type === 'rift') {
        rect(paint, PALETTE.ink, x - 10, y - 78, 20, 78, 0.55);
        rect(paint, color, x - 1, y - 72, 2, 52, 0.75);
        rect(paint, color, x - 7, y - 72, 14, 2, 0.75);
      } else if (type === 'checkpoint' || type === 'cruzeiro') {
        rect(paint, color, x - 2, y - 54, 4, 47, 0.8);
        rect(paint, color, x - 13, y - 44, 26, 4, 0.8);
        rect(paint, PALETTE.ink, x - 13, y - 8, 26, 8, 0.8);
      } else {
        polygon(paint, color, [x, y - 25, x + 9, y - 14, x, y - 4, x - 9, y - 14], 0.88);
        circle(paint, PALETTE.bone, x, y - 14, 2, 0.95);
      }
    }
  }

  renderDebug() {
    this.debugPaint.clear();
    if (!this.registry.get('showHitboxes')) return;
    const { player, enemies } = this.simulation;
    for (const entity of [player, ...enemies]) {
      if (entity.state === 'dead') continue;
      this.debugPaint.lineStyle(1, entity === player ? PALETTE.mint : PALETTE.vermilion, 0.85);
      this.debugPaint.strokeRect(entity.x - entity.w / 2, entity.y - entity.h, entity.w, entity.h);
      if (entity.attackBox) {
        const { x, y, width, height } = entity.attackBox;
        this.debugPaint.lineStyle(1, PALETTE.gold, 0.8);
        this.debugPaint.strokeRect(x, y, width, height);
      }
    }
  }

  publishHud() {
    const { player, enemies, outcome, tick } = this.simulation;
    const { rank, score, bestRank } = this.simulation.style;
    const enemy = enemies.find(({ state }) => state !== 'dead') ?? enemies.at(-1);
    const hud = {
      weapon: player.weapon,
      mastery: masteryLevel(player.mastery[player.weapon]),
      bafoCharging: player.bafoCooldown > 0,
      hp: player.hp,
      maxHp: player.maxHp,
      enemyHp: enemy?.hp ?? 0,
      enemyMaxHp: enemy?.maxHp ?? 1,
      enemyKind: enemy?.kind ?? '',
      combo: player.combo,
      style: { rank, score, bestRank },
      guard: enemy?.state === 'yield' ? 'yield' : enemy?.guardEnabled && enemy.state !== 'dead'
        ? (enemy.guardOpenTicks > 0 ? 'open' : 'closed') : null,
      message: tick < this.statusUntil ? this.statusText : '',
      outcome,
      enemyName: enemy?.name,
      journey: worldHud(this.world),
    };
    const signature = JSON.stringify(hud);
    if (signature === this.hudSignature) return;
    this.hudSignature = signature;

    this.game.events.emit('arena:hud', hud);
    if (this.domHud) return;
    const paint = this.hudPaint;
    paint.clear();
    const label = weaponName(hud.weapon);
    this.weaponLabel.setText(hud.combo > 1 ? `${label}   ·   Combo ×${hud.combo}` : label);
    this.enemyLabel.setText(hud.enemyKind === 'guardiao' ? 'Guardião' : 'Quiumba');
    meter(paint, 23, Math.max(0, hud.hp / hud.maxHp), PALETTE.gold);
    meter(paint, ARENA.width - 199, Math.max(0, hud.enemyHp / hud.enemyMaxHp), PALETTE.vermilion);
  }
}

function meter(paint, x, fraction, color) {
  rect(paint, PALETTE.ink, x - 2, 40, 180, 10, 0.88);
  rect(paint, 0x5f4e61, x, 42, 176, 6);
  rect(paint, color, x, 42, Math.round(176 * fraction), 6);
}

function weaponName(weapon) {
  return weapon === 'lingua' ? 'Língua-chicote' : weapon === 'daga' ? 'Daga' : 'Foice';
}
