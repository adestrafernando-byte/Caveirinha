const originalAssets = import.meta.glob('./assets/originals/{actors.webp,actors.json,clips.json}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const texture = 'original-actor-atlas';
const metadata = 'original-actor-clips';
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
  const image = originalAssets['./assets/originals/actors.webp'];
  const atlas = originalAssets['./assets/originals/actors.json'];
  const clips = originalAssets['./assets/originals/clips.json'];
  if (image && atlas && clips) {
    scene.load.atlas(texture, image, atlas);
    scene.load.json(metadata, clips);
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
  if (actor.state === 'dodge') return Math.sin(Math.min(1, elapsed / 22) * Math.PI) * 0.45 * actor.facing;
  if (actor.state === 'guard') return -0.08 * actor.facing;
  if (actor.state === 'hurt') return -Math.max(0, 1 - elapsed / 18) * 0.18 * actor.facing;
  return 0;
}

export function createActorSprites(scene) {
  const families = scene.cache.json.get(metadata);
  const available = scene.textures.exists(texture) ? scene.textures.get(texture) : null;
  const sprites = new Map();
  const getFamily = (actor) => families?.[actor.kind ?? 'caveirinha'];

  function directClip(actor) {
    const clips = getFamily(actor)?.clips;
    return clips?.[actor.attackId] ?? clips?.[actor.state];
  }

  return {
    hasFamily(name) {
      return Boolean(available && families?.[name]);
    },

    hasEmbeddedSwing(actor) {
      const clip = directClip(actor);
      const frame = frameAt(clip, Math.max(0, actor.stateTick ?? 0));
      return Boolean(clip?.includesSwing && frame && available?.has(frame));
    },

    render(actor, tick) {
      const id = actor.id ?? 'player';
      const family = getFamily(actor);
      const clip = directClip(actor);
      const elapsed = Math.max(0, actor.stateTick ?? tick);
      const selected = frameAt(clip, elapsed);
      const direct = selected && available?.has(selected);
      const frame = direct ? selected : family && substitute(family, actor);
      let sprite = sprites.get(id);
      if (!frame || !available?.has(frame) || (actor.id && actor.state === 'dead')) {
        sprite?.setVisible(false);
        return false;
      }
      if (!sprite) {
        sprite = scene.add.sprite(actor.x, actor.y, texture, frame).setDepth(3).setName(`actor:${id}`);
        sprites.set(id, sprite);
      }
      sprite.setFrame(frame).setVisible(true).setPosition(Math.round(actor.x), Math.round(actor.y));
      sprite.setOrigin(family.pivot?.[0] ?? 0.5, family.pivot?.[1] ?? 0.833333);
      sprite.setScale(family.scale ?? 1).setFlipX(actor.facing < 0);
      sprite.setRotation(rotationFor(actor, !direct));
      if (actor.state === 'hurt') sprite.setTint(0xffc1b1);
      else sprite.clearTint();
      return true;
    },
  };
}
