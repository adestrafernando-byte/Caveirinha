import { DODGE_TICKS } from './simulation.mjs';

const originalAssets = import.meta.glob('./assets/originals/{actors.webp,actors.json,clips.json,motion*,response*,scenes*,gait*,v4-scythe*,v6-*,v7-spirits*}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const atlases = [
  { image: 'v7-spirits.webp', atlas: 'v7-spirits.json', clips: 'v7-spirits-clips.json', key: 'v7-spirits' },
  { image: 'v6-demon.webp', atlas: 'v6-demon.json', clips: 'v6-demon-clips.json', key: 'v6-demon' },
  { image: 'v6-whip.webp', atlas: 'v6-whip.json', clips: 'v6-whip-clips.json', key: 'v6-whip' },
  { image: 'v4-scythe.webp', atlas: 'v4-scythe.json', clips: 'v4-scythe-clips.json', key: 'original-v4-scythe' },
  { image: 'response.webp', atlas: 'response.json', clips: 'response-clips.json', key: 'original-response' },
  { image: 'motion.webp', atlas: 'motion.json', clips: 'motion-clips.json', key: 'original-motion' },
  { image: 'gait.webp', atlas: 'gait.json', clips: 'gait-clips.json', key: 'original-gait' },
  { image: 'scenes.webp', atlas: 'scenes.json', clips: 'scenes-clips.json', key: 'original-scenes' },
  { image: 'actors.webp', atlas: 'actors.json', clips: 'clips.json', key: 'original-actor' },
];
const FALLBACK_FRAMES = {
  jump: ['run', 3],
  fall: ['run', 3],
  dodge: ['run', 3],
  guard: ['f-01', 0],
  parry: ['f-01', 0],
  hurt: ['idle', 0],
  dead: ['idle', 0],
  swap: ['d-01', 0],
};

export function preloadActorSprites(scene) {
  for (const { image, atlas, clips, key } of atlases) {
    const imageUrl = originalAssets[`./assets/originals/${image}`];
    const atlasUrl = originalAssets[`./assets/originals/${atlas}`];
    const clipsUrl = originalAssets[`./assets/originals/${clips}`];
    if (imageUrl && atlasUrl && clipsUrl && !scene.textures.exists(`${key}-atlas`)) {
      scene.load.atlas(`${key}-atlas`, imageUrl, atlasUrl);
      scene.load.json(`${key}-clips`, clipsUrl);
    }
  }
}

function frameAt(clip, elapsed) {
  const { frames = [], ticks, ticksPerFrame = 4, loop } = clip ?? {};
  if (!frames.length) return null;
  if (ticks?.length === frames.length && ticks.every((duration) => Number.isFinite(duration) && duration > 0)) {
    const duration = ticks.reduce((total, value) => total + value, 0);
    let remaining = loop ? elapsed % duration : elapsed;
    for (let index = 0; index < frames.length; index++) {
      remaining -= ticks[index];
      if (remaining < 0) return frames[index];
    }
    return frames.at(-1);
  }
  const index = Math.floor(elapsed / Math.max(1, ticksPerFrame));
  return frames[loop ? index % frames.length : Math.min(index, frames.length - 1)];
}

function substitute(family, actor) {
  const state = actor.state === 'attack' && !actor.grounded ? 'jump' : actor.state;
  const [key, index] = FALLBACK_FRAMES[state] ?? ['idle', 0];
  const frames = family.clips?.[key]?.frames;
  return frames?.[index] ?? frames?.[0] ?? family.clips?.idle?.frames?.[0];
}

function rotationFor(actor, reused) {
  if (!reused) return 0;
  const elapsed = actor.stateTick ?? 0;
  if (actor.state === 'dead') return -(Math.PI * 0.5) * actor.facing;
  if (actor.state === 'guard') return -0.08 * actor.facing;
  if (actor.state === 'hurt') return -Math.max(0, 1 - elapsed / 18) * 0.18 * actor.facing;
  return 0;
}

function rollPose(actor) {
  const elapsed = actor.stateTick ?? 0;
  const reach = Math.min(1, Math.max(0, (elapsed - 1) / (DODGE_TICKS - 6)));
  const tuck = Math.min(1, (elapsed + 1) / 4, (DODGE_TICKS - elapsed) / 5);
  return {
    tuck: Math.max(0, tuck),
    angle: reach * Math.PI * 2 * actor.facing,
  };
}

export function createActorSprites(scene) {
  const sources = atlases.map(({ key }) => ({
    texture: scene.textures.exists(`${key}-atlas`) ? scene.textures.get(`${key}-atlas`) : null,
    families: scene.cache.json.get(`${key}-clips`),
  }));
  const base = sources.at(-1);
  const sprites = new Map();

  function selectionFor(actor, tick) {
    const name = actor.kind ?? 'caveirinha';
    const elapsed = Math.max(0, actor.stateTick ?? tick);
    const weaponState = actor.weapon ? `${actor.state}-${actor.weapon}` : null;
    const attackState = actor.attackId ? `${actor.attackId}:${actor.state}` : null;
    for (const { families, texture } of sources) {
      const family = families?.[name];
      const clips = family?.clips;
      const clip = clips?.[attackState] ?? clips?.[actor.attackId] ?? clips?.[weaponState] ?? clips?.[actor.state];
      const frame = frameAt(clip, elapsed);
      if (frame && texture?.has(frame)) return { texture, family, clip, frame };
    }
    const family = base.families?.[name];
    const frame = family && substitute(family, actor);
    return frame && base.texture?.has(frame) ? { texture: base.texture, family, frame } : null;
  }

  return {
    hasFamily(name) {
      return sources.some(({ texture, families }) => texture && families?.[name]);
    },

    hasEmbeddedSwing(actor) {
      return Boolean(selectionFor(actor, 0)?.clip?.includesSwing);
    },

    anchorFor(actor, name) {
      const selection = selectionFor(actor, 0);
      const anchor = selection?.family.anchors?.[selection.frame]?.[name];
      if (!anchor) return null;
      const scale = selection.clip?.scale ?? selection.family.scale ?? 1;
      return {
        x: Math.round(actor.x) + anchor[0] * scale * (actor.facing < 0 ? -1 : 1),
        y: Math.round(actor.y) + anchor[1] * scale,
      };
    },

    render(actor, tick, { landing = 0, landingAge = Infinity } = {}) {
      const id = actor.id ?? 'player';
      const landingFrame = landingAge >= 0 && landingAge < 4 && landing > 0
        ? selectionFor({ ...actor, state: 'land', stateTick: landingAge }, tick)
        : null;
      const selection = landingFrame?.clip ? landingFrame : selectionFor(actor, tick);
      const squash = landingFrame?.clip ? 0 : landing;
      let sprite = sprites.get(id);
      if (!selection || (actor.id && actor.state === 'dead')) {
        if (sprite?.visible) sprite.setVisible(false);
        return false;
      }
      const { texture, family, clip, frame } = selection;
      if (!sprite) {
        sprite = scene.add.sprite(actor.x, actor.y, texture.key, frame).setDepth(3).setName(`actor:${id}`);
        sprites.set(id, sprite);
      }
      if (sprite.texture !== texture) sprite.setTexture(texture.key, frame);
      else if (sprite.frame.name !== frame) sprite.setFrame(frame);

      const [originX, originY] = clip?.pivot ?? family.pivot ?? [0.5, 0.833333];
      const scale = clip?.scale ?? family.scale ?? 1;
      const rolling = !clip && actor.state === 'dodge';
      const roll = rolling ? rollPose(actor) : null;
      const midY = originY - 0.27;
      const y = roll ? actor.y - sprite.frame.realHeight * scale * (originY - midY) + 8 * roll.tuck : actor.y;
      const px = Math.round(actor.x);
      const py = Math.round(y);
      const pivotY = rolling ? midY : originY;
      const flip = actor.facing < 0;
      const tuck = roll?.tuck ?? 0;
      const scaleX = scale * (1 + squash * 0.32 - tuck * 0.24);
      const scaleY = scale * (1 - squash - tuck * 0.5);
      const angle = roll?.angle ?? rotationFor(actor, !clip);
      const rotation = angle > Math.PI ? angle - Math.PI * 2
        : angle < -Math.PI ? angle + Math.PI * 2 : angle;
      const tint = actor.state === 'hurt' ? 0xffc1b1 : 0xffffff;

      if (!sprite.visible) sprite.setVisible(true);
      if (sprite.x !== px || sprite.y !== py) sprite.setPosition(px, py);
      if (sprite.originX !== originX || sprite.originY !== pivotY) sprite.setOrigin(originX, pivotY);
      if (sprite.flipX !== flip) sprite.setFlipX(flip);
      if (sprite.scaleX !== scaleX || sprite.scaleY !== scaleY) sprite.setScale(scaleX, scaleY);
      if (Math.abs(sprite.rotation - rotation) > 0.0001) sprite.setRotation(rotation);
      if (sprite.tintTopLeft !== tint) sprite.setTint(tint);
      return true;
    },
  };
}
