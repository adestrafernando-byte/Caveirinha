const LIGHT = 'spirit-light';
const SHADE = 'spirit-shade';

function prepareTexture(scene, key, colors) {
  if (scene.textures.exists(key)) return;
  const texture = scene.textures.createCanvas(key, 64, 64);
  const context = texture.getContext();
  const gradient = context.createRadialGradient(32, 32, 3, 32, 32, 32);
  for (const [stop, color] of colors) gradient.addColorStop(stop, color);
  context.fillStyle = gradient;
  context.fillRect(0, 0, 64, 64);
  texture.refresh();
}

export function createSpiritAura(scene) {
  prepareTexture(scene, LIGHT, [
    [0, 'rgba(255,221,140,.9)'], [.45, 'rgba(255,207,107,.45)'],
    [.72, 'rgba(255,185,79,.22)'], [1, 'rgba(255,185,79,0)'],
  ]);
  prepareTexture(scene, SHADE, [
    [0, 'rgba(11,8,24,1)'], [.51, 'rgba(15,9,25,.93)'],
    [.75, 'rgba(109,61,156,.59)'], [1, 'rgba(67,33,107,0)'],
  ]);
  const halo = scene.add.image(0, 0, LIGHT).setDepth(2).setVisible(false);
  const motes = Array.from({ length: 4 }, () =>
    scene.add.image(0, 0, LIGHT).setDepth(4).setVisible(false).setScale(.12));
  let strength = 0;

  return {
    update(player, score, tick, reduced, lightweight) {
      const target = Math.max(-1, Math.min(1, score / 2));
      const difference = target - strength;
      strength = Math.abs(difference) < .015 || reduced ? target : strength + difference * .16;
      const intensity = Math.abs(strength);
      const visible = intensity > .015 && player.hp > 0;
      if (!visible && !halo.visible) return;
      const key = strength > 0 ? LIGHT : SHADE;
      halo.setVisible(visible);
      if (visible) {
        if (halo.texture.key !== key) halo.setTexture(key);
        halo.setPosition(player.x, player.y - 31).setDisplaySize(60 + intensity * 25, 74 + intensity * 19)
          .setAlpha(.28 + intensity * .63);
      }
      for (let index = 0; index < motes.length; index += 1) {
        const mote = motes[index];
        const animate = visible && !reduced && index < (lightweight ? 2 : Math.ceil(intensity * 4));
        mote.setVisible(animate);
        if (!animate) continue;
        if (mote.texture.key !== key) mote.setTexture(key);
        const age = ((tick + index * 17) % 52) / 52;
        mote.setPosition(player.x + Math.sin(index * 2.4 + age * 2) * (13 + intensity * 16),
          player.y - 11 - age * 66).setAlpha(Math.sin(age * Math.PI) * intensity);
      }
    },
  };
}
