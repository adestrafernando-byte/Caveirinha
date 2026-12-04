import Phaser from 'phaser';
import { Arena } from './arena.mjs';
import { createInput } from './input.mjs';
import './style.css';

const root = document.querySelector('.lab');
const status = document.querySelector('#status');
const input = createInput(root);

const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  backgroundColor: '#171923',
  pixelArt: true,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: 960,
    height: 540,
  },
  render: { antialias: false, roundPixels: true },
  scene: [Arena],
  callbacks: {
    preBoot(instance) {
      instance.registry.set('inputAdapter', input);
      instance.events.on('arena:hud', ({ weapon, hp, combo, outcome }) => {
        const current = weapon === 'daga' ? 'Daga' : 'Foice';
        const message = outcome === 'won' ? 'Treino concluído · Reinicie para repetir'
          : outcome === 'lost' ? 'Treino encerrado · Reinicie para tentar de novo'
            : `${current} · Vida ${hp}${combo > 1 ? ` · Combo ${combo}` : ''}`;
        if (status.textContent !== message) status.textContent = message;
      });
    },
  },
});

if (import.meta.env.DEV) window.__lab = { game, input };
