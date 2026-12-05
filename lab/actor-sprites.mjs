const originalAssets = import.meta.glob('./assets/originals/{actors.webp,actors.json,clips.json}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const texture = 'original-actor-atlas';
const metadata = 'original-actor-clips';

export function preloadActorSprites(scene) {
  const image = originalAssets['./assets/originals/actors.webp'];
  const atlas = originalAssets['./assets/originals/actors.json'];
  const clips = originalAssets['./assets/originals/clips.json'];
  if (image && atlas && clips) {
    scene.load.atlas(texture, image, atlas);
    scene.load.json(metadata, clips);
  }
}

export function createActorSprites(scene) {
  const families = scene.cache.json.get(metadata);
  const available = scene.textures.exists(texture) ? scene.textures.get(texture) : null;
  const sprites = new Map();

  return {
    render(actor, tick) {
      const id = actor.id ?? 'player';
      const family = families?.[actor.kind ?? 'caveirinha'];
      const clip = family?.clips?.[actor.attackId] ?? family?.clips?.[actor.state];
      const frames = clip?.frames ?? [];
      const elapsed = Math.max(0, actor.stateTick ?? tick);
      const index = Math.floor(elapsed / Math.max(1, clip?.ticksPerFrame ?? 4));
      const frame = frames[clip?.loop ? index % frames.length : Math.min(index, frames.length - 1)];
      let sprite = sprites.get(id);
      if (!frame || !available?.has(frame) || (actor.id && actor.state === 'dead')) {
        sprite?.setVisible(false);
        return false;
      }
      if (!sprite) {
        sprite = scene.add.sprite(actor.x, actor.y, texture, frame).setDepth(3);
        sprites.set(id, sprite);
      }
      sprite.setFrame(frame).setVisible(true).setPosition(Math.round(actor.x), Math.round(actor.y));
      sprite.setOrigin(family.pivot?.[0] ?? 0.5, family.pivot?.[1] ?? 0.833333);
      sprite.setScale(family.scale ?? 1).setFlipX(actor.facing < 0);
      return true;
    },
  };
}
