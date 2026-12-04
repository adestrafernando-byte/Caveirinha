import Phaser from 'phaser';
import { ARENA, ATTACKS, STEP_MS, createSimulation, step } from './simulation.mjs';

const PALETTE = {
  ink: 0x0c1017,
  sky: 0x151723,
  moon: 0xe6ddc8,
  bone: 0xeee1bf,
  gold: 0xefc17e,
  violet: 0x9d8eb6,
  mint: 0xa0dfcf,
  vermilion: 0xe06468,
};

const EVENT_LABELS = {
  parry: 'Defesa perfeita',
  guard: 'Golpe aparado',
  hurt: 'Você foi atingido',
  victory: 'Treino concluído',
  defeat: 'Alvo derrubado',
  swap: 'Arma trocada',
  phase: 'Guardião · segunda fase',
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

function gate(paint, x, bottom, width, height) {
  const left = x - width / 2;
  const top = bottom - height;
  const stone = 0x2a283a;
  rect(paint, 0x131623, left, top + 65, width, height - 65);
  arc(paint, stone, 14, x, top + 75, width / 2, Math.PI, Math.PI * 2);
  arc(paint, 0x41354b, 2, x, top + 75, width / 2 + 4, Math.PI, Math.PI * 2);
  for (let offset = -width / 2 + 15; offset < width / 2; offset += 19) {
    const rise = Math.sqrt((width / 2) ** 2 - offset ** 2);
    const barY = top + 80 - rise;
    line(paint, 0x56435b, 2, [x + offset, barY, x + offset, bottom]);
    polygon(paint, 0x56435b, [x + offset, barY - 8, x + offset + 4, barY, x + offset - 4, barY]);
  }
  rect(paint, 0x403448, left, top + 124, width, 4);
  rect(paint, 0x332d3e, left, bottom - 43, width, 5);
  rect(paint, stone, left - 9, top + 65, 14, height - 65);
  rect(paint, stone, left + width - 5, top + 65, 14, height - 65);
  polygon(paint, 0x655171, [x, top + 6, x + 7, top + 20, x, top + 28, x - 7, top + 20]);
}

function distantMarkers(paint, color, bottom, span, baseHeight) {
  for (let index = 0; index < span; index++) {
    const x = 9 + index * 29;
    const height = baseHeight + (index * 13) % 41;
    const y = bottom - height;
    const width = 12 + index % 5 * 4;
    const spire = index % 7 === 0;
    polygon(paint, color, [x, bottom, x + 1, y + 9, x + width / 2, y - (spire ? 16 : 0),
      x + width, y + 8, x + width + 3, bottom]);
    if (spire) {
      line(paint, color, 3, [x + width / 2, y - 14, x + width / 2, y - 35]);
      line(paint, color, 3, [x + width / 2 - 7, y - 28, x + width / 2 + 7, y - 28]);
    }
  }
}

function mausoleum(paint, x, base, width, height) {
  const roof = base - height;
  polygon(paint, 0x2c2636, [x - 10, roof + 22, x + width / 2, roof - 16, x + width + 10, roof + 22]);
  line(paint, 0x453449, 2, [x - 10, roof + 22, x + width / 2, roof - 16, x + width + 10, roof + 22]);
  rect(paint, 0x242433, x, roof + 23, width, base - roof - 23);
  rect(paint, 0x393142, x, roof + 24, width, 7);
  rect(paint, 0x191a24, x + 14, roof + 58, width - 28, base - roof - 58);
  arc(paint, 0x49374c, 3, x + width / 2, roof + 58, (width - 28) / 2, Math.PI, Math.PI * 2);
  for (const side of [x + 2, x + width - 10]) {
    rect(paint, 0x332b3c, side, roof + 32, 8, base - roof - 33);
    rect(paint, 0x453348, side - 2, base - 12, 12, 5);
  }
}

function environment(paint) {
  const { width, height, floor, platforms } = ARENA;
  rect(paint, PALETTE.sky, 0, 0, width, height);
  for (let band = 0; band < 17; band++) {
    rect(paint, 0x5d3a64, 0, band * 24, width, 24, band * 0.021);
  }

  for (let index = 0; index < 74; index++) {
    const x = (53 + index * 131) % width;
    const y = 22 + (index * 59) % 284;
    const size = index % 7 === 0 ? 2 : 1;
    rect(paint, 0xd8b8a3, x, y, size, size, 0.14 + index % 5 * 0.13);
  }
  const moonX = width * 0.67;
  const moonY = 126;
  for (const radius of [123, 115, 107, 99, 93, 87]) {
    circle(paint, 0xc58b92, moonX, moonY, radius, 0.045);
  }
  circle(paint, 0xe1b1a4, moonX, moonY, 68);
  circle(paint, PALETTE.moon, moonX - 5, moonY - 5, 61, 0.37);
  for (let index = 0; index < 14; index++) {
    const y = moonY - 51 + index * 7;
    const half = Math.sqrt(68 ** 2 - (y - moonY) ** 2);
    rect(paint, 0x9b637b, moonX - half + 6, y, half * 1.77, 2 + index % 3, 0.12);
  }
  for (const [x, y, span] of [[75, 196, 290], [429, 178, 210], [668, 153, 251], [115, 232, 348]]) {
    polygon(paint, 0x352b3d, [x, y, x + span * 0.31, y - 5, x + span, y + 1, x + span * 0.59, y + 3], 0.75);
  }
  polygon(paint, 0x393347, [0, 291, 80, 280, 191, 240, 288, 249, 399, 291,
    474, 272, 572, 287, 679, 239, 810, 270, 960, 234, 960, 447, 0, 447]);
  polygon(paint, 0x30283a, [0, 330, 99, 300, 229, 333, 395, 279, 485, 315,
    613, 329, 771, 275, 878, 314, 960, 299, 960, 447, 0, 447]);
  distantMarkers(paint, 0x2b2737, floor - 49, 33, 57);
  distantMarkers(paint, 0x232333, floor - 22, 33, 39);
  for (let index = 0; index < 9; index++) {
    const x = index * 119 - 83;
    polygon(paint, 0x7b6d89, [x, 351 + index % 3 * 16, x + 108, 346 + index % 3 * 16,
      x + 262, 354 + index % 3 * 16, x + 53, 356 + index % 3 * 16], 0.09);
  }

  gate(paint, Math.round(width * 0.52), floor, 166, 187);
  mausoleum(paint, 117, floor, 75, 149);
  mausoleum(paint, 768, floor, 70, 104);
  for (const x of [27, 218, 375, 611, 878]) {
    polygon(paint, 0x282535, [x - 14, floor, x - 9, floor - 57, x, floor - 67,
      x + 11, floor - 56, x + 14, floor]);
    line(paint, 0x40384b, 2, [x - 8, floor - 56, x, floor - 65, x + 10, floor - 56, x + 10, floor - 15]);
    rect(paint, 0x413349, x - 4, floor - 49, 8, 1);
  }
  for (const x of [92, Math.round(width * 0.52) - 112, Math.round(width * 0.52) + 112, width - 92]) {
    rect(paint, 0x453346, x - 6, floor - 55, 12, 55);
    rect(paint, 0x514156, x - 9, floor - 54, 18, 8);
    circle(paint, 0xf18463, x, floor - 58, 16, 0.07);
    circle(paint, 0xf18463, x, floor - 58, 8, 0.14);
    polygon(paint, 0xe98d6d, [x, floor - 68, x + 3, floor - 61, x + 1, floor - 57, x - 3, floor - 59]);
  }

  rect(paint, 0x241f2d, 0, floor, width, height - floor);
  rect(paint, 0x7a5c61, 0, floor, width, 2);
  rect(paint, 0x3d3141, 0, floor + 2, width, 8);
  rect(paint, 0x151722, 0, floor + 10, width, 4);
  for (let row = 0; row < 3; row++) {
    const y = floor + 15 + row * 19;
    for (let index = 0; index <= 24; index++) {
      const x = index * 42 - row * 15 - 10;
      rect(paint, 0x2f2b3a, x, y, 39, 15, 0.62 - row * 0.13);
      line(paint, 0x60505f, 1, [x + 6, y + 3, x + 18 + index % 5, y + 3], 0.35);
    }
  }
  rect(paint, PALETTE.ink, 0, height - 20, width, 20, 0.42);

  for (const platform of platforms) {
    const { x, y, width: span, height: depth } = platform;
    rect(paint, 0x201e2c, x, y, span, depth);
    rect(paint, 0x756169, x, y, span, 2);
    rect(paint, 0x3f3441, x + 1, y + 2, span - 2, Math.min(7, depth - 2));
    for (let offset = 8; offset < span - 6; offset += 15) {
      rect(paint, 0x5d4e5d, x + offset, y + 3, 1, 5);
    }
  }
}

function playerPose(paint, player, tick) {
  const attack = ATTACKS[player.attackId];
  const swinging = player.state === 'attack';
  const airborne = !player.grounded;
  const dodging = player.state === 'dodge';
  const guarding = player.state === 'guard' || player.state === 'parry';
  const hurt = player.state === 'hurt' || player.state === 'dead';
  const tempo = Math.sin(tick * 0.53);
  const run = player.state === 'run' ? tempo * 12 : 0;
  const crouch = dodging ? 23 : guarding ? 7 : 0;
  const stride = airborne ? 8 : run;
  const center = -39 + crouch;
  const headY = center - 23 + (player.state === 'run' ? Math.abs(tempo) * 3 : 0);
  const startup = attack?.startup ?? 7;
  const active = attack?.active ?? 4;
  const progress = Phaser.Math.Clamp((player.stateTick - startup + 1) / active, 0, 1);
  const overhead = ['f-04', 'f-06'].includes(player.attackId);
  const handX = swinging ? 10 + Math.sin(progress * Math.PI) * 31 : 10;
  const handY = swinging ? center - 10 + (overhead ? -28 : -11) * Math.sin(progress * Math.PI) : center + 4;
  const glow = player.state === 'parry' ? PALETTE.gold : PALETTE.bone;

  if (dodging) {
    arc(paint, PALETTE.violet, 3, 0, -14, 16, -1.8 + player.stateTick * 0.45,
      1.9 + player.stateTick * 0.45, 0.7);
    line(paint, 0xb298b4, 2, [-39, -4, -18, -4], 0.64);
    line(paint, 0xb298b4, 1, [-49, -1, -27, -1], 0.46);
  }
  if (player.invulnerable && tick % 8 < 4) {
    paint.setAlpha(0.68);
  } else {
    paint.setAlpha(1);
  }

  line(paint, 0x221c2b, 9, [-7, center + 12, -6 + stride, -13, -9 + stride, -2]);
  line(paint, 0x3e2d3e, 7, [6, center + 12, 9 - stride, -14, 7 - stride, -2]);
  line(paint, 0x605064, 3, [-11 + stride, -2, -3 + stride, -2]);
  line(paint, 0x776577, 3, [6 - stride, -2, 13 - stride, -2]);
  polygon(paint, 0x391f30, [-9, center - 18, 13, center - 14, 19, center + 17,
    7, center + 15, -3, center + 23, -22 - Math.abs(run), center + 18, -15, center - 7]);
  polygon(paint, 0x743646, [-12, center - 18, -2, center - 11, -11, center + 11,
    -24 - Math.abs(run), center + 18, -19, center - 4]);
  line(paint, 0xa95362, 2, [-13, center - 19, -18, center + 1, -26 - Math.abs(run), center + 18], 0.76);
  polygon(paint, 0x532a38, [9, center - 18, 18, center - 8, 16, center + 7, 5, center + 6, -2, center - 8]);
  line(paint, 0xb47777, 2, [-2, center - 5, 11, center - 3]);
  rect(paint, 0xe4b77a, 3, center + 6, 4, 4);

  line(paint, 0x2e2231, 8, [-10, center - 10, -16, center + 4, guarding ? -4 : -12, center + 5]);
  line(paint, 0x805064, 7, [8, center - 11, 12, center - 3, handX, handY]);
  circle(paint, glow, handX, handY, 3);

  polygon(paint, hurt ? 0xd77a7d : 0xd9cbaa, [-8, headY - 10, 6, headY - 11,
    13, headY - 4, 11, headY + 4, 5, headY + 8, -3, headY + 8, -7, headY + 3]);
  polygon(paint, glow, [-7, headY - 8, 6, headY - 9, 11, headY - 4, -5, headY]);
  rect(paint, PALETTE.ink, 5, headY - 2, 5, 3);
  rect(paint, 0x544355, 4, headY + 4, 6, 1);
  polygon(paint, 0x25202b, [-13, headY - 9, -8, headY - 13, -5, headY - 23,
    7, headY - 23, 11, headY - 13, 19, headY - 10, 16, headY - 7, -12, headY - 7]);
  line(paint, 0x8e475b, 2, [-6, headY - 14, 10, headY - 14]);
  line(paint, 0x635063, 1, [-10, headY - 9, 18, headY - 9]);

  if (dodging || player.state === 'dead') return;
  if (player.weapon === 'foice') {
    const angle = swinging
      ? (overhead ? -2.7 : -1.9) + progress * 2.1
      : guarding ? -0.72 : -1.19;
    const shaftX = Math.cos(angle);
    const shaftY = Math.sin(angle);
    const tipX = handX + shaftX * 43;
    const tipY = handY + shaftY * 43;
    const backX = handX - shaftX * 28;
    const backY = handY - shaftY * 28;
    line(paint, 0x161619, 5, [backX, backY, tipX, tipY]);
    line(paint, 0xa8816f, 2, [backX, backY, tipX, tipY]);
    const bladeX = -shaftY;
    const bladeY = shaftX;
    polygon(paint, 0x99b1b9, [tipX - bladeX * 6, tipY - bladeY * 6,
      tipX + bladeX * 10 + shaftX * 4, tipY + bladeY * 10 + shaftY * 4,
      tipX + bladeX * 30 - shaftX * 3, tipY + bladeY * 30 - shaftY * 3,
      tipX + bladeX * 38 - shaftX * 16, tipY + bladeY * 38 - shaftY * 16,
      tipX + bladeX * 19 - shaftX * 7, tipY + bladeY * 19 - shaftY * 7,
      tipX - shaftX * 7, tipY - shaftY * 7]);
    line(paint, glow, 1.5, [tipX - bladeX * 5, tipY - bladeY * 5,
      tipX + bladeX * 28, tipY + bladeY * 28,
      tipX + bladeX * 38 - shaftX * 16, tipY + bladeY * 38 - shaftY * 16]);
  } else {
    const tipX = handX + (swinging ? 24 : 17);
    const tipY = handY + (swinging ? -11 + progress * 16 : 5);
    line(paint, 0x9c7668, 3, [handX - 3, handY + 6, handX + 4, handY - 5]);
    polygon(paint, 0xc4dfdf, [handX + 3, handY - 3, tipX, tipY, handX + 7, handY + 4]);
    line(paint, glow, 1, [handX + 3, handY - 3, tipX, tipY]);
  }
}

function enemyPose(paint, enemy, tick) {
  const boss = enemy.kind === 'guardiao';
  const stepOffset = ['walk', 'attack'].includes(enemy.state) ? Math.sin(tick * 0.44) * 6 : 0;
  const winding = enemy.state === 'telegraph';
  const striking = enemy.state === 'attack';
  const hit = enemy.state === 'hurt' || enemy.state === 'airborne';
  const height = enemy.h;
  const width = Math.max(enemy.w, height * 0.53);
  const center = -height * 0.54 + (winding ? 5 : 0);
  const nose = striking ? width * 0.63 : width * 0.32;
  const rim = boss ? 0xa49a9d : 0x708b8c;
  const shade = boss ? 0x5c4d60 : 0x394b57;
  const highlight = winding ? PALETTE.gold : hit ? 0xffb8a2
    : enemy.phase === 2 ? PALETTE.vermilion : PALETTE.mint;

  polygon(paint, 0x1d2030, [-width * 0.49, center - 12, -width * 0.22, center - 29,
    width * 0.38, center - 24, nose, center, width * 0.33, 0, -width * 0.27, -2]);
  polygon(paint, shade, [-width * 0.4, center - 11, -width * 0.25, center - 26,
    width * 0.21, center - 18, width * 0.15, center + 11, -width * 0.29, -7]);
  line(paint, rim, 2, [-width * 0.42, center - 10, -width * 0.23, center - 25, width * 0.27, center - 18]);
  line(paint, shade, 6, [-width * 0.17, center + 5, -width * 0.33 + stepOffset, -3]);
  line(paint, rim, 4, [width * 0.21, center + 8, width * 0.32 - stepOffset, -2]);

  const headY = boss ? -height + 10 : center - 10;
  const headX = boss ? 5 : width * 0.35;
  const headW = boss ? 16 : 12;
  polygon(paint, hit ? 0xa66b71 : rim, [headX - headW, headY - 5, headX - headW + 6, headY - 15,
    headX + headW - 2, headY - 14, headX + headW, headY + 4, headX + 3, headY + 13,
    headX - headW + 3, headY + 7]);
  polygon(paint, shade, [headX - headW + 4, headY + 1, headX + headW - 1, headY - 2,
    headX + headW - 5, headY + 7, headX + 2, headY + 12]);
  line(paint, highlight, boss ? 2 : 1.5, [headX + 1, headY - 4, headX + headW - 2, headY - 4]);
  line(paint, PALETTE.ink, 1.5, [headX - 2, headY + 4, headX + 4, headY + 7, headX + 10, headY + 4]);

  if (boss) {
    line(paint, 0x332b39, 10, [10, center - 4, 19, center + 14, nose + 9, center + 10]);
    line(paint, rim, 3, [9, center - 5, 20, center + 13, nose + 7, center + 10]);
    const bladeX = winding ? -17 : nose + 9;
    const bladeY = winding ? center - 30 : center + 10;
    line(paint, 0x9b7f82, 5, [bladeX - 12, bladeY + 19, bladeX + 35, bladeY - 25]);
    polygon(paint, 0x806b78, [bladeX + 16, bladeY - 8, bladeX + 29, bladeY - 37,
      bladeX + 51, bladeY - 35, bladeX + 44, bladeY - 8, bladeX + 28, bladeY - 2]);
    line(paint, rim, 2, [bladeX + 28, bladeY - 36, bladeX + 51, bladeY - 35, bladeX + 44, bladeY - 9]);
  } else {
    line(paint, shade, 7, [width * 0.21, center, nose, center + 7, nose + 5, center + 14]);
    line(paint, rim, 2, [width * 0.21, center - 3, nose, center + 3]);
  }
}

function floorSignals(paint, enemy, tick) {
  const warning = enemy.state === 'telegraph';
  if ((!warning && enemy.state !== 'attack') || !enemy.attackBox) return;
  const { x, width } = enemy.attackBox;
  const pulse = 0.28 + Math.sin(tick * 0.31) * 0.1;
  const bottom = enemy.y;
  rect(paint, PALETTE.vermilion, x, bottom - 5, width, 5, warning ? pulse : 0.7);
  line(paint, PALETTE.gold, 1, [x, bottom - 5, x + width, bottom - 5], 0.74);
  if (enemy.unblockable) {
    for (let offset = 5; offset < width - 6; offset += 12) {
      line(paint, PALETTE.vermilion, 2, [x + offset, bottom - 2, x + offset + 3, bottom - (warning ? 10 : 27),
        x + offset + 6, bottom - 2], warning ? 0.6 : 0.92);
    }
  }
  if (!warning) return;
  const sign = enemy.x + enemy.facing * 17;
  polygon(paint, PALETTE.gold, [sign, bottom - 11, sign - 4, bottom - 17, sign + 4, bottom - 17], 0.78);
  const high = enemy.y - enemy.h - 18;
  polygon(paint, PALETTE.gold, [enemy.x, high - 5, enemy.x + 4, high,
    enemy.x, high + 5, enemy.x - 4, high], 0.92);
}

function impact(paint, effect) {
  const { type, x, y, age, duration, facing, weapon, attackId, id } = effect;
  const fade = 1 - age / duration;
  if (type === 'swing') {
    if (attackId === 'boss-fissure') return;
    const fromPlayer = id === 'player';
    const dagger = weapon === 'daga' || attackId?.startsWith('d-');
    const radius = (fromPlayer ? (ATTACKS[attackId]?.reach ?? 55) * 0.74 : id.startsWith('guardiao') ? 79 : 42)
      + age * 1.1;
    const direction = attackId === 'f-04' ? -1.65 : attackId === 'f-06' ? 0.6 : -0.2;
    const center = facing < 0 ? Math.PI - direction : direction;
    const color = fromPlayer ? dagger ? PALETTE.mint : PALETTE.gold : PALETTE.vermilion;
    arc(paint, color, 6 * fade + 1, x, y,
      radius, center - 0.64, center + 0.63, fade * 0.36);
    arc(paint, fromPlayer && !dagger ? PALETTE.bone : color, 1.7, x, y,
      radius + 2, center - 0.51, center + 0.42, fade * 0.86);
    return;
  }
  const color = type === 'hurt' ? PALETTE.vermilion
    : type === 'parry' || type === 'guard' ? PALETTE.gold
      : ['jump', 'land', 'dodge'].includes(type) ? PALETTE.violet : PALETTE.mint;
  const count = ['parry', 'hit', 'defeat'].includes(type) ? 9 : 4;
  for (let index = 0; index < count; index++) {
    const angle = index / count * Math.PI * 2 + 0.17;
    const distance = age * (1.2 + index % 3 * 0.5);
    const sx = x + Math.cos(angle) * distance;
    const sy = y + Math.sin(angle) * distance;
    line(paint, color, 1 + fade * 1.8, [sx, sy,
      sx + Math.cos(angle) * (3 + fade * 7), sy + Math.sin(angle) * (3 + fade * 7)], fade * 0.9);
  }
  if (type === 'parry') {
    arc(paint, PALETTE.gold, 2, x, y, 12 + age * 2.1, 0, Math.PI * 2, fade * 0.8);
  }
}

export class Arena extends Phaser.Scene {
  constructor() {
    super('arena');
  }

  create() {
    this.simulation = createSimulation();
    this.inputAdapter = this.registry.get('inputAdapter');
    this.remainder = 0;
    this.effects = [];
    this.statusText = '';
    this.statusUntil = 0;
    this.hudSignature = '';

    environment(this.add.graphics());
    this.atmosphere = this.add.graphics();
    this.shadows = this.add.graphics();
    this.actors = new Map();
    this.playerPaint = this.add.graphics();
    this.effectPaint = this.add.graphics().setDepth(5);
    this.debugPaint = this.add.graphics().setDepth(6);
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

    this.renderArena();
    this.publishHud();
  }

  update(_time, delta) {
    const model = this.simulation;
    this.remainder = Math.min(this.remainder + delta, STEP_MS * 5);
    while (this.remainder >= STEP_MS) {
      step(model, this.inputAdapter?.sample() ?? {});
      this.remainder -= STEP_MS;
      for (const event of model.events) this.present(event);
      for (const effect of this.effects) effect.age++;
      this.effects = this.effects.filter((effect) => effect.age < effect.duration);
    }
    this.renderArena();
    this.publishHud();
  }

  present(event) {
    const { tick, player, enemies } = this.simulation;
    if (event.type === 'reset') {
      this.statusText = '';
      this.statusUntil = 0;
      this.effects = [];
      return;
    }
    if (EVENT_LABELS[event.type]) {
      this.statusText = EVENT_LABELS[event.type];
      this.statusUntil = tick + 72;
    }
    if (['swing', 'parry', 'guard', 'hurt', 'defeat', 'hit', 'jump', 'land', 'dodge', 'phase'].includes(event.type)) {
      const actor = event.id === 'player' ? player : enemies.find(({ id }) => id === event.id);
      const floorCue = ['jump', 'land', 'dodge'].includes(event.type);
      this.effects.push({
        ...event,
        y: event.y - (floorCue ? 1 : (actor?.h ?? player.h) * 0.49),
        facing: actor?.facing ?? player.facing,
        weapon: event.id === 'player' ? player.weapon : undefined,
        age: 0,
        duration: event.type === 'parry' ? 18 : 12,
      });
    }
    this.playCue(event.type);
  }

  playCue(type) {
    const context = this.sound.context;
    if (!context || context.state !== 'running' || this.sound.mute || this.registry.get('muted')) return;
    const tones = {
      swing: [190, 98, 0.075, 'triangle', 0.027],
      hit: [114, 58, 0.095, 'triangle', 0.05],
      guard: [270, 140, 0.10, 'triangle', 0.04],
      parry: [720, 1150, 0.15, 'sine', 0.05],
      hurt: [105, 62, 0.17, 'sawtooth', 0.027],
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
    this.atmosphere.clear();
    for (let index = 0; index < 24; index++) {
      const x = (index * 159 + tick * (0.32 + index % 3 * 0.09)) % ARENA.width;
      const y = ARENA.floor - 16 - (index * 43 + tick * (0.2 + index % 5 * 0.02)) % 145;
      rect(this.atmosphere, index % 3 ? PALETTE.violet : PALETTE.gold, x, y, 2, 1, 0.18 + index % 6 * 0.05);
    }

    this.shadows.clear();
    for (const entity of [player, ...enemies]) {
      if (entity.state === 'dead') continue;
      const shadowWidth = entity.w * (entity.grounded ? 1.35 : 0.8);
      this.shadows.fillStyle(PALETTE.ink, entity.grounded ? 0.76 : 0.28);
      this.shadows.fillEllipse(entity.x, entity.grounded ? entity.y - 2 : ARENA.floor - 1, shadowWidth, 5);
    }
    for (const enemy of enemies) floorSignals(this.shadows, enemy, tick);

    this.playerPaint.clear().setPosition(Math.round(player.x), Math.round(player.y)).setScale(player.facing, 0.72);
    this.playerPaint.setAngle(player.state === 'dead' ? -70 * player.facing : 0);
    playerPose(this.playerPaint, player, tick);

    for (const enemy of enemies) {
      if (!this.actors.has(enemy.id)) this.actors.set(enemy.id, this.add.graphics());
      const paint = this.actors.get(enemy.id);
      paint.clear().setPosition(Math.round(enemy.x), Math.round(enemy.y)).setScale(enemy.facing, 1);
      paint.setVisible(enemy.state !== 'dead');
      if (paint.visible) enemyPose(paint, enemy, tick);
    }
    for (const [id, paint] of this.actors) {
      if (!enemies.some((enemy) => enemy.id === id)) paint.setVisible(false);
    }
    this.effectPaint.clear();
    for (const effect of this.effects) impact(this.effectPaint, effect);
    this.renderDebug();

    const message = outcome === 'won' ? 'Treino concluído · use Reiniciar para repetir'
      : outcome === 'lost' ? 'Treino interrompido · use Reiniciar para tentar de novo'
        : tick < this.statusUntil ? this.statusText : '';
    this.notice.setText(message).setVisible(Boolean(message));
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
    const enemy = enemies.find(({ state }) => state !== 'dead') ?? enemies.at(-1);
    const hud = {
      weapon: player.weapon,
      hp: player.hp,
      maxHp: player.maxHp,
      enemyHp: enemy?.hp ?? 0,
      enemyMaxHp: enemy?.maxHp ?? 1,
      enemyKind: enemy?.kind ?? '',
      combo: player.combo,
      message: tick < this.statusUntil ? this.statusText : '',
      outcome,
    };
    const signature = JSON.stringify(hud);
    if (signature === this.hudSignature) return;
    this.hudSignature = signature;

    const paint = this.hudPaint;
    paint.clear();
    const label = weaponName(hud.weapon);
    this.weaponLabel.setText(hud.combo > 1 ? `${label}   ·   Combo ×${hud.combo}` : label);
    this.enemyLabel.setText(hud.enemyKind === 'guardiao' ? 'Guardião' : 'Quiumba');
    meter(paint, 23, Math.max(0, hud.hp / hud.maxHp), PALETTE.gold);
    meter(paint, ARENA.width - 199, Math.max(0, hud.enemyHp / hud.enemyMaxHp), PALETTE.vermilion);
    this.game.events.emit('arena:hud', hud);
  }
}

function meter(paint, x, fraction, color) {
  rect(paint, PALETTE.ink, x - 2, 40, 180, 10, 0.88);
  rect(paint, 0x5f4e61, x, 42, 176, 6);
  rect(paint, color, x, 42, Math.round(176 * fraction), 6);
}

function weaponName(weapon) {
  return weapon === 'daga' ? 'Daga' : 'Foice';
}
