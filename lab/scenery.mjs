import Phaser from 'phaser';
import { ARENA } from './simulation.mjs';

const PIXEL = 2;
const BACKDROP_KEY = 'cemetery-backdrop';
const HAZE = '#5d657c';
const IDLE_TEXTURE_LIMIT = 6;
const sceneryCaches = new WeakMap();

function variation(seed) {
  return ((Math.imul(seed ^ 0x2193, 0x27d4eb2d) >>> 10) & 1023) / 1023;
}

function box(context, color, x, y, width, height) {
  context.fillStyle = color;
  context.fillRect(x, y, width, height);
}

function shape(context, color, points) {
  context.fillStyle = color;
  context.beginPath();
  context.moveTo(...points[0]);
  for (const point of points.slice(1)) context.lineTo(...point);
  context.closePath();
  context.fill();
}

function disc(context, color, x, y, radius) {
  context.fillStyle = color;
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.fill();
}

function bake(scene, key, width, height, draw) {
  const texture = scene.textures.createCanvas(key, Math.ceil(width / PIXEL), Math.ceil(height / PIXEL));
  const context = texture.getContext();
  context.save();
  context.scale(1 / PIXEL, 1 / PIXEL);
  draw(context);
  context.restore();
  texture.refresh();
  texture.setFilter(Phaser.Textures.FilterMode.NEAREST);
  return texture;
}

function sceneryTexture(scene, key, width, height, draw) {
  const manager = scene.textures;
  let cache = sceneryCaches.get(manager);
  if (!cache) {
    cache = new Map();
    sceneryCaches.set(manager, cache);
  }
  let entry = cache.get(key);
  if (!entry) {
    const texture = bake(scene, key, width, height, draw);
    entry = { texture, refs: 0 };
  }
  cache.delete(key);
  cache.set(key, entry);
  entry.refs += 1;
  scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
    entry.refs -= 1;
    const idle = [...cache].filter(([, item]) => item.refs === 0);
    for (const [idleKey] of idle.slice(0, Math.max(0, idle.length - IDLE_TEXTURE_LIMIT))) {
      manager.remove(idleKey);
      cache.delete(idleKey);
    }
  });
  return entry.texture.key;
}

function sky(context, { width, height }) {
  const colors = ['#141621', '#1b1d2a', '#222431', '#2c2c39', '#35333f',
    '#443744', '#50404b', '#60454d', '#654b55', '#665057'];
  const band = Math.ceil(height / colors.length);
  for (const [index, color] of colors.entries()) {
    box(context, color, 0, index * band, width, band);
    for (let dot = 0; dot < 56; dot++) {
      const x = Math.floor(variation(dot * 13 + index * 49) * width / 2) * 2;
      const y = index * band + Math.floor(variation(dot * 21 + index * 37) * band / 2) * 2;
      box(context, '#8d798119', x, y, 2, 2);
    }
  }
  for (let index = 0; index < 83; index++) {
    const x = Math.round(variation(index * 17 + 11) * width / 2) * 2;
    const y = 14 + Math.round(variation(index * 37 + 2) * 204 / 2) * 2;
    box(context, index % 7 ? '#a5a1ab80' : '#d9b7a0b3', x, y, 2, 2);
  }
  const mx = Math.round(width * 0.66);
  const my = Math.round(height * 0.24);
  for (const radius of [112, 103, 94, 84, 76]) disc(context, '#d49d9810', mx, my, radius);
  disc(context, '#dca89b', mx, my, 65);
  disc(context, '#e4c1a5', mx - 5, my - 4, 60);
  context.save();
  context.beginPath();
  context.arc(mx, my, 65, 0, Math.PI * 2);
  context.clip();
  for (let index = 0; index < 48; index++) {
    const x = mx - 65 + Math.round(variation(index * 3 + 53) * 64) * 2;
    const y = my - 65 + Math.round(variation(index * 11 + 17) * 64) * 2;
    box(context, index % 4 ? '#a6747824' : '#79607733', x, y, (2 + index % 8) * 2, (1 + index % 3) * 2);
  }
  context.restore();
  for (const [x, y, span] of [[53, 123, 287], [256, 190, 308], [405, 154, 304], [610, 173, 391], [8, 248, 424]]) {
    shape(context, '#4a435178', [[x, y + 4], [x + span * 0.31, y], [x + span * 0.45, y - 5],
      [x + span * 0.8, y - 3], [x + span, y + 2], [x + span * 0.55, y + 2], [x + span * 0.46, y + 6]]);
    box(context, '#78707d33', x + span * 0.29, y + 4, span * 0.5, 2);
  }
}

function ridge(context, width, floor, elevation, seed, color) {
  const peaks = [];
  for (let index = 0; index <= 40; index++) {
    const x = Math.floor(index * width / 39);
    const delta = Math.round(variation(index * 154 + seed) * 25);
    const slope = Math.sin(index * 0.58 + seed) * 22 + Math.sin(index * 0.21 + seed) * 24;
    peaks.push([x, Math.round(floor - elevation + (delta + slope) / 2)]);
  }
  shape(context, color, [...peaks, [width + 30, floor + 15], [-15, floor + 15]]);
}

function skyline(context, { width, floor }) {
  ridge(context, width, floor, 196, 71, '#514655');
  ridge(context, width, floor, 165, 21, '#3f3d4f');
  ridge(context, width, floor, 132, 50, '#333645');
  const silhouette = '#262a3b';
  for (let index = 0; index < 35; index++) {
    const x = Math.round(index * 29 + variation(index * 16) * 13);
    const height = 12 + Math.round(variation(index * 19 + 20) * 40);
    const y = floor - 68 - Math.round(variation(index * 13 + 3) * 62);
    const span = 10 + Math.round(variation(index * 29 + 9) * 11);
    shape(context, silhouette, [[x, floor], [x, y], [x + span / 2, y - height * 0.2],
      [x + span, y], [x + span, floor]]);
    if (index % 5 === 1) {
      box(context, silhouette, x + 5, y - 18, 3, 20);
      box(context, silhouette, x - 2, y - 11, 18, 3);
    }
  }
  for (let index = 0; index < 4; index++) {
    box(context, '#8979681e', 0, floor - 157 + index * 19, width, 8);
  }
}

function tree(context, x, floor, direction, height) {
  context.save();
  context.translate(x, floor);
  context.scale(direction, 1);
  const bark = '#171a24';
  const side = '#282631';
  shape(context, bark, [[-29, 3], [-14, -14], [-11, -height * 0.59], [-17, -height * 0.73], [-12, -height],
    [-7, -height * 0.86], [-5, -height * 0.7], [3, -height * 0.61], [14, -19], [29, 3]]);
  shape(context, side, [[1, 0], [0, -height * 0.26], [-8, -height * 0.65], [-12, -height * 0.79],
    [-10, -height * 0.91], [-8, -height * 0.7], [-1, -height * 0.58], [10, -12]]);
  shape(context, bark, [[-7, -height * 0.62], [22, -height * 0.73], [40, -height * 0.88],
    [51, -height * 0.92], [45, -height * 0.79], [68, -height * 0.85], [59, -height * 0.76],
    [41, -height * 0.72], [14, -height * 0.5], [2, -height * 0.39]]);
  shape(context, bark, [[-10, -height * 0.51], [-28, -height * 0.62], [-45, -height * 0.66],
    [-64, -height * 0.83], [-62, -height * 0.7], [-82, -height * 0.73], [-68, -height * 0.64],
    [-39, -height * 0.54], [-12, -height * 0.35]]);
  context.restore();
}

function portal(context, left, floor, width, height) {
  const top = floor - height;
  const middle = left + width / 2;
  const step = 6;
  const arch = [[left, floor], [left, top + 57], [left + 12, top + 35], [left + 28, top + 17],
    [middle, top], [left + width - 28, top + 17], [left + width - 12, top + 35], [left + width, top + 57],
    [left + width, floor]];
  shape(context, '#332a33', arch);
  context.save();
  context.beginPath();
  context.moveTo(...arch[0]);
  for (const point of arch.slice(1)) context.lineTo(...point);
  context.closePath();
  context.clip();
  for (let y = top + 10, index = 0; y < floor; y += 12, index++) {
    for (let x = left - index % 2 * 13; x < left + width; x += 26) {
      box(context, '#403642', x + 1, y, 24, 10);
      box(context, '#5b46502f', x + 2, y, 21, 2);
    }
  }
  shape(context, '#1b1b28', [[left + 14, floor], [left + 14, top + 60], [left + 25, top + 40],
    [left + 42, top + 27], [middle, top + 17], [left + width - 42, top + 27],
    [left + width - 25, top + 40], [left + width - 14, top + 60], [left + width - 14, floor]]);
  for (let x = left + 23; x < left + width - 12; x += 14) {
    box(context, '#7b5763', x, top + 28, 2, height - 28);
    box(context, '#423743', x + 2, top + 28, 2, height - 28);
  }
  for (let x = left + 24; x < left + width - 14; x += 14) {
    shape(context, '#8a6269', [[x - 3, top + 92], [x, top + 85], [x + 3, top + 92], [x, top + 98]]);
  }
  box(context, '#533b4a', left + 15, floor - 62, width - 30, 5);
  box(context, '#83605e', left + 15, floor - 63, width - 30, 1);
  box(context, '#4b3544', left + 15, floor - 28, width - 30, 4);
  context.restore();
  for (const x of [left - step, left + width - step]) {
    box(context, '#3b323f', x, top + 53, 13, height - 53);
    box(context, '#8d6968', x, top + 53, 2, height - 53);
    box(context, '#55424a', x - 2, floor - 18, 19, 7);
    box(context, '#6d5359', x - 3, floor - 10, 21, 9);
  }
  shape(context, '#aa8271', [[middle, top - 4], [middle + 6, top + 9],
    [middle, top + 19], [middle - 6, top + 9]]);
}

function marker(context, x, base, width, height, seed) {
  const y = base - height;
  const left = x - width / 2;
  const right = x + width / 2;
  const stone = seed % 2 ? '#3e3a49' : '#333444';
  shape(context, '#222431', [[left - 3, base], [left, y + 9], [x, y], [right, y + 8],
    [right + 4, base]]);
  shape(context, stone, [[left + 3, base - 6], [left + 3, y + 9], [x, y + 2],
    [right - 2, y + 9], [right - 2, base - 6]]);
  box(context, '#70616b', left + 3, y + 9, 2, height - 15);
  box(context, '#61545f', left - 4, base - 9, width + 8, 3);
  box(context, '#4c4453', left - 8, base - 6, width + 16, 5);
  for (let line = 0; line < 3; line++) {
    box(context, '#201f2b', x - 5, y + 15 + line * 5, line === 2 ? 6 : 10, 1);
  }
}

function masonry(context, x, y, width, height, index) {
  box(context, '#282536', x, y, width, height);
  box(context, '#423643', x, y, width, Math.min(6, height));
  box(context, '#745b65', x, y, width, 2);
  box(context, '#a08680', x + 2, y, Math.min(34, width - 4), 1);
  for (let offset = 16; offset < width - 8; offset += 16) {
    const depth = 4 + (offset % 3) * 2;
    box(context, '#211e2b', x + offset, y + 2, 2, Math.min(height - 2, depth));
    box(context, '#4a3b49', x + offset - 5, y + 8, 6, 2);
  }
  box(context, index % 2 ? '#72635e' : '#746363', x + 5, y + height - 3, width - 10, 2);
}

function sconces(context, x, floor) {
  box(context, '#2c2b37', x - 5, floor - 53, 10, 53);
  box(context, '#564653', x - 5, floor - 53, 2, 51);
  box(context, '#453845', x - 8, floor - 55, 16, 6);
  box(context, '#8d685f', x - 7, floor - 56, 14, 2);
  box(context, '#5c4550', x - 9, floor - 6, 18, 5);
}

function stage(context, { width, height, floor, platforms }, torchPositions, hasBackdrop) {
  if (!hasBackdrop) {
    for (let index = 0; index < 13; index++) {
      const x = 15 + index * 82;
      const h = 20 + Math.round(variation(index * 18 + 63) * 45);
      marker(context, x, floor - 8, 14 + Math.ceil(variation(index * 31) * 16), h, index);
    }
    tree(context, 37, floor, 1, 188);
    tree(context, width - 33, floor, -1, 222);
    portal(context, width * 0.43, floor, width * 0.15, 177);
  }
  for (const x of torchPositions) sconces(context, x, floor);

  box(context, '#211f2b', 0, floor, width, height - floor);
  box(context, '#63515e', 0, floor, width, 2);
  box(context, '#443643', 0, floor + 2, width, 6);
  box(context, '#2a2632', 0, floor + 8, width, 5);
  for (let row = 0; row < 4; row++) {
    const y = floor + 15 + row * 15;
    for (let index = 0; index < 31; index++) {
      const x = index * 34 - row * 15 - 8;
      const shade = variation(row * 173 + index * 13) > 0.5 ? '#2c2836' : '#302b39';
      box(context, shade, x, y, 31, 13);
      box(context, '#483947', x + 1, y + 1, 25, 1);
      if (index % 3 === row % 3) box(context, '#473a494d', x + 3, y + 4, 5 + index % 5, 2);
      if (index % 4 === 0) box(context, '#1b1b27', x + 12, y + 12, 16, 1);
    }
  }
  for (let index = 0; index < 21; index++) {
    const x = Math.round(variation(index * 9 + 32) * width / 2) * 2;
    box(context, index % 2 ? '#6b5964' : '#867278', x, floor + 3 + index % 3 * 3, 4 + index % 5, 1);
  }
  const bottomShade = context.createLinearGradient(0, height - 39, 0, height);
  bottomShade.addColorStop(0, '#13132000');
  bottomShade.addColorStop(1, '#131320bf');
  box(context, bottomShade, 0, height - 39, width, 39);
  for (const [index, platform] of platforms.entries()) {
    masonry(context, platform.x, platform.y, platform.width, platform.height, index);
  }
}

function mist(context, width, height) {
  for (let row = 0; row < height; row += 2) {
    const vertical = Math.sin(Math.PI * row / height);
    context.globalAlpha = vertical * vertical * 0.35;
    for (let index = 0; index < 7; index++) {
      const phase = index * 219 + row * (0.31 + index * 0.12);
      const span = Math.round(88 + variation(index * 31 + 13) * 155);
      const x = (phase + Math.sin(row * 0.11 + index * 2) * 53) % width;
      const gradient = context.createLinearGradient(x, 0, x + span, 0);
      gradient.addColorStop(0, '#525d7800');
      gradient.addColorStop(0.23, HAZE);
      gradient.addColorStop(0.68, HAZE);
      gradient.addColorStop(1, '#525d7800');
      box(context, gradient, x, row, span, 2);
    }
  }
  context.globalAlpha = 1;
}

function flame(context, width, height, glowOnly) {
  const x = width / 2;
  const y = height / 2;
  const glow = context.createRadialGradient(x, y, 4, x, y, width / 2);
  glow.addColorStop(0, '#fa987b5c');
  glow.addColorStop(0.5, '#d36c411c');
  glow.addColorStop(1, '#a85f4e00');
  box(context, glow, 0, 0, width, height);
  if (glowOnly) return;
  shape(context, '#b4585b', [[x - 7, y + 7], [x - 6, y - 3], [x - 1, y - 8],
    [x + 2, y - 14], [x + 4, y - 5], [x + 7, y + 2], [x + 5, y + 7]]);
  shape(context, '#ef9f77', [[x - 4, y + 6], [x - 3, y - 1], [x + 1, y - 8],
    [x + 4, y + 1], [x + 3, y + 6]]);
  box(context, '#ffd6a1', x - 1, y - 2, 3, 7);
}

/**
 * A baked three-plane cemetery followed by an animated fog and torch pass.
 * The terrain always follows ARENA coordinates, even when a custom sky is loaded.
 */
export function preloadPilotScenery(scene) {
  const media = {
    [BACKDROP_KEY]: new URL('./assets/pilot/bg_moon.webp', import.meta.url).href,
    'crypt-backdrop': new URL('./assets/pilot/bg_crypt.webp', import.meta.url).href,
    'boss-backdrop': new URL('./assets/pilot/bg_boss.webp', import.meta.url).href,
    'pilot-ground': new URL('./assets/pilot/ground.webp', import.meta.url).href,
  };
  for (const [key, url] of Object.entries(media)) {
    if (!scene.textures.exists(key)) scene.load.image(key, url);
  }
}

export function createScenery(scene, arena = ARENA, ambience = 'celeste') {
  const { width, height, floor, platforms } = arena;
  const lowVisuals = Boolean(scene.registry.get('lowVisuals'));
  const torchPositions = [93, Math.round(width * 0.4), Math.round(width * 0.61), width - 96];
  const lanternPositions = [[0.217, 0.779], [0.323, 0.682], [0.43, 0.845], [0.616, 0.722]];
  const createLayerTexture = (name, w, h, draw) =>
    sceneryTexture(scene, `cav-scenery:${name}:${w}x${h}`, w, h, draw);
  const profile = {
    celeste: [BACKDROP_KEY, 0x201b2d, 0.14],
    limbo: ['crypt-backdrop', 0x25283f, 0.22],
    infernal: ['boss-backdrop', 0x54242b, 0.24],
  }[ambience] ?? [BACKDROP_KEY, 0x201b2d, 0.14];
  const [backdropKey, tint, tintAlpha] = profile;
  const hasBackdrop = scene.textures.exists(backdropKey);
  let backdrop;
  let distant;
  if (hasBackdrop) {
    backdrop = scene.add.image(width / 2, floor / 2, backdropKey).setDepth(-90);
    const scale = Math.max((width + 20) / backdrop.width, floor / backdrop.height);
    backdrop.setScale(scale);
    const veil = scene.add.graphics().setDepth(-86);
    veil.fillStyle(tint, tintAlpha).fillRect(0, 0, width, height);
  } else {
    const skyKey = createLayerTexture('sky', width, height, (context) => sky(context, arena));
    backdrop = scene.add.image(width / 2, height / 2, skyKey).setScale(PIXEL).setDepth(-90);
    const skylineKey = createLayerTexture(`skyline:${floor}`, width + 32, height, (context) =>
      skyline(context, { width: width + 32, floor }));
    distant = scene.add.image(-16, 0, skylineKey).setOrigin(0).setScale(PIXEL).setDepth(-70);
  }
  const fogWidth = width + 100;
  const fogHeight = 92;
  const fogKey = createLayerTexture('fog', fogWidth, fogHeight, (context) => mist(context, fogWidth, fogHeight));
  const farFog = scene.add.image(-50, floor - 198, fogKey).setOrigin(0).setScale(PIXEL).setDepth(-60);
  const nearFog = lowVisuals ? null : scene.add.image(-50, floor - 90, fogKey)
    .setOrigin(0).setScale(PIXEL).setDepth(-34).setAlpha(0.62);

  const groundTop = floor + 2;
  const ground = scene.textures.exists('pilot-ground')
    ? scene.add.image(width / 2, groundTop, 'pilot-ground').setOrigin(0.5, 0).setDepth(-40)
    : null;
  if (ground) {
    ground.setScale(width / ground.width);
  }
  // Crop only transparent space and masonry behind the fully opaque floor art.
  // The fallback draws tall trees and the portal, so retain its full canvas.
  const stageTop = hasBackdrop
    ? Math.max(0, Math.floor(Math.min(floor, ...platforms.map(({ y }) => y)) / PIXEL) * PIXEL)
    : 0;
  const stageBottom = ground?.displayHeight >= height - groundTop ? groundTop : height;
  const layoutKey = platforms.map(({ x, y, width: span, height: rise }) =>
    [x, y, span, rise].join(',')).join(';');
  const stageKey = createLayerTexture(
    `stage:${floor}:${stageTop}:${height}:${Number(hasBackdrop)}:${layoutKey}`,
    width, stageBottom - stageTop,
    (context) => {
      context.translate(0, -stageTop);
      stage(context, arena, hasBackdrop ? [] : torchPositions, hasBackdrop);
    },
  );
  scene.add.image(0, stageTop, stageKey).setOrigin(0).setScale(PIXEL).setDepth(-42);

  const torchKey = lowVisuals && hasBackdrop ? null
    : createLayerTexture(hasBackdrop ? 'lantern-glow' : 'torch', 52, 52, (context) =>
      flame(context, 52, 52, hasBackdrop));
  const torches = torchKey ? torchPositions.map((x, index) => {
    const [ratioX, ratioY] = lanternPositions[index];
    const lightX = hasBackdrop ? backdrop.x + (ratioX - 0.5) * backdrop.displayWidth : x;
    const lightY = hasBackdrop ? backdrop.y + (ratioY - 0.5) * backdrop.displayHeight : floor - 62;
    return scene.add.image(lightX, lightY, torchKey).setScale(PIXEL)
      .setDepth(hasBackdrop ? -72 : -25);
  }) : [];

  const reducedMotion = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const sceneryInterval = lowVisuals ? 3 : scene.game.device.input.touch ? 2 : 1;
  let lastTick = -Infinity;

  return {
    update(tick, playerX = width / 2) {
      if (reducedMotion || (tick >= lastTick && tick - lastTick < sceneryInterval)) return;
      lastTick = tick;
      const offset = Math.max(-10, Math.min(10, (playerX - width / 2) / 46));
      if (hasBackdrop) backdrop.x = Math.round(width / 2 - offset * 0.35);
      if (distant) distant.x = Math.round(-16 - offset);
      farFog.x = Math.round(-50 + Math.sin(tick / 250) * 32 - offset * 0.5);
      if (nearFog) nearFog.x = Math.round(-50 + Math.sin(tick / 180 + 1) * 35);
      for (const [index, torch] of torches.entries()) {
        const pulse = Math.sin(tick * 0.24 + index * 2.3) * 0.055 + Math.sin(tick * 0.13 + index) * 0.04;
        if (hasBackdrop) torch.x = backdrop.x + (lanternPositions[index][0] - 0.5) * backdrop.displayWidth;
        torch.setAlpha((hasBackdrop ? 0.62 : 0.9) + pulse);
        torch.setScale(PIXEL - pulse, PIXEL + pulse * 2);
      }
    },
  };
}
