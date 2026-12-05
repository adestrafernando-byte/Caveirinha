import Phaser from 'phaser';
import { Arena } from './arena.mjs';
import { createInput } from './input.mjs';
import './style.css';

const root = document.querySelector('.lab');
const input = createInput(root);
const hud = {
  notice: document.querySelector('#status'),
  weapon: document.querySelector('#weapon-name'),
  playerHp: document.querySelector('#player-hp'),
  playerLife: document.querySelector('#player-life'),
  enemy: document.querySelector('#enemy-name'),
  enemyHp: document.querySelector('#enemy-hp'),
  enemyLife: document.querySelector('#enemy-life'),
  combo: document.querySelector('#combo'),
};

function showLife(text, bar, value, maximum) {
  const fraction = `${value}/${maximum}`;
  if (text.textContent === fraction) return;
  text.textContent = fraction;
  bar.max = maximum;
  bar.value = value;
}

function showHud({ weapon, hp, maxHp, enemyKind, enemyHp, enemyMaxHp, combo, message, outcome }) {
  const weaponName = weapon === 'daga' ? 'Daga' : 'Foice';
  const enemyName = enemyKind === 'guardiao' ? 'Guardião' : 'Quiumba';
  if (hud.weapon.textContent !== weaponName) hud.weapon.textContent = weaponName;
  if (hud.enemy.textContent !== enemyName) hud.enemy.textContent = enemyName;
  showLife(hud.playerHp, hud.playerLife, hp, maxHp);
  showLife(hud.enemyHp, hud.enemyLife, enemyHp, enemyMaxHp);
  hud.combo.textContent = combo > 1 ? `×${combo}` : '';

  const notice = outcome === 'won' ? 'Treino concluído'
    : outcome === 'lost' ? 'Treino encerrado. Reinicie para tentar de novo.'
      : message;
  if (hud.notice.textContent !== notice) hud.notice.textContent = notice;
  hud.notice.dataset.outcome = outcome;
}

const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  backgroundColor: '#171923',
  pixelArt: true,
  scale: {
    mode: Phaser.Scale.FIT,
    width: 960,
    height: 540,
  },
  render: { antialias: false, roundPixels: true },
  scene: [Arena],
  callbacks: {
    preBoot(instance) {
      instance.registry.set('inputAdapter', input);
      instance.registry.set('domHud', true);
      instance.events.on('arena:hud', showHud);
    },
  },
});

if (import.meta.env.DEV) window.__lab = { game, input };
