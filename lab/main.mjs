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
  style: document.querySelector('#combat-style'),
  guard: document.querySelector('#enemy-guard'),
  combo: document.querySelector('#combo'),
  room: document.querySelector('#room-name'),
  progress: document.querySelector('#journey-progress'),
  objective: document.querySelector('#objective'),
  dialogue: document.querySelector('#dialogue'),
  speaker: document.querySelector('#speaker'),
  line: document.querySelector('#line'),
  passageChoice: document.querySelector('#passage-choice'),
  tongueControls: document.querySelector('#tongue-controls'),
  alignment: document.querySelector('#spirit-alignment'),
  bafo: document.querySelector('#bafo-touch'),
  bafoHelp: document.querySelector('#bafo-help'),
};
const choiceDialog = document.querySelector('#spirit-choice');
const choiceTitle = document.querySelector('#spirit-title');
const choiceText = document.querySelector('#spirit-text');
const choiceOptions = document.querySelector('#spirit-options');
let choiceSignature = '';

function showSpiritChoice(choice) {
  const signature = choice ? JSON.stringify(choice) : '';
  if (signature === choiceSignature) return;
  choiceSignature = signature;
  input.suspend(Boolean(choice));
  if (!choice) {
    if (choiceDialog.open) choiceDialog.close();
    return;
  }
  choiceTitle.textContent = choice.title;
  choiceText.textContent = choice.text;
  choiceOptions.replaceChildren(...choice.options.map(option => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = option.label;
    button.dataset.spiritOption = option.id;
    return button;
  }));
  if (!choiceDialog.open) choiceDialog.showModal();
  if (choice.stage === 'confirm') choiceOptions.lastElementChild?.focus();
  else choiceOptions.querySelector('button')?.focus();
}

function showLife(text, bar, value, maximum) {
  const fraction = `${value}/${maximum}`;
  if (text.textContent === fraction) return;
  text.textContent = fraction;
  bar.max = maximum;
  bar.value = value;
}

function showHud({ weapon, mastery, bafoCharging, hp, maxHp, enemyKind, enemyName: label, enemyHp, enemyMaxHp, combo, style, guard, message, outcome, journey }) {
  const name = weapon === 'lingua' ? 'Língua-chicote' : weapon === 'daga' ? 'Daga' : 'Foice';
  const weaponName = `${name} · Nv. ${mastery}`;
  const enemyName = label || ({ guardiao: 'Guardião', quiumba: 'Quiumba', sombra: 'Sombra',
    golem: 'Vigia de pedra', demonio: 'Demônio da Fenda' }[enemyKind] ?? 'Sem ameaça');
  if (hud.weapon.textContent !== weaponName) hud.weapon.textContent = weaponName;
  if (hud.enemy.textContent !== enemyName) hud.enemy.textContent = enemyName;
  showLife(hud.playerHp, hud.playerLife, hp, maxHp);
  showLife(hud.enemyHp, hud.enemyLife, enemyHp, enemyMaxHp);
  const comboLabel = combo > 1 ? `×${combo}` : '';
  if (hud.combo.textContent !== comboLabel) hud.combo.textContent = comboLabel;
  const styleLabel = `Estilo ${style.rank} · ${style.score} · Máx. ${style.bestRank}`;
  if (hud.style.textContent !== styleLabel) hud.style.textContent = styleLabel;
  const guardLabel = guard === 'yield' ? 'Rendido' : guard === 'open' ? 'Guarda aberta' : guard === 'closed' ? 'Guarda fechada' : '';
  if (hud.guard.textContent !== guardLabel) hud.guard.textContent = guardLabel;

  const notice = outcome === 'won' ? 'Treino concluído'
    : outcome === 'lost' ? 'Treino encerrado. Reinicie para tentar de novo.'
      : message;
  if (hud.notice.textContent !== notice) hud.notice.textContent = notice;
  hud.notice.dataset.outcome = outcome;

  if (journey) {
    showSpiritChoice(journey.spiritChoice);
    const alignment = journey.spiritAlignment;
    hud.alignment.hidden = !alignment || (!alignment.score && !alignment.sereneCount && !alignment.resolvedCount);
    if (alignment) {
      const label = alignment.score ? `${alignment.label} · ${Math.abs(alignment.score)}` : alignment.label;
      if (hud.alignment.textContent !== label) hud.alignment.textContent = label;
    }
    hud.bafo.hidden = !journey.bafoUnlocked;
    hud.bafoHelp.hidden = !journey.bafoUnlocked;
    hud.bafo.disabled = Boolean(bafoCharging);
    hud.tongueControls.hidden = !journey.tongueUnlocked;
    if (hud.room.textContent !== journey.roomName) hud.room.textContent = journey.roomName;
    const progress = `Memórias ${journey.secrets}/${journey.secretTotal}`;
    if (hud.progress.textContent !== progress) hud.progress.textContent = progress;
    const objective = journey.notice || (journey.prompt ? `E / Usar · ${journey.prompt}` : journey.objective);
    if (hud.objective.textContent !== objective) hud.objective.textContent = objective;
    hud.dialogue.hidden = !journey.dialogue;
    hud.passageChoice.hidden = !journey.passageChoice;
    if (journey.dialogue) {
      hud.speaker.textContent = journey.dialogue.speaker;
      hud.line.textContent = journey.dialogue.text;
    }
  }
}

const lowVisuals = new URLSearchParams(location.search).get('perfil') === 'leve';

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
      instance.registry.set('lowVisuals', lowVisuals);
      instance.events.on('arena:hud', showHud);
    },
  },
});

choiceOptions.addEventListener('click', (event) => {
  const option = event.target.closest('button[data-spirit-option]');
  if (option) game.scene.getScene('arena').chooseSpirit(option.dataset.spiritOption);
});
choiceDialog.addEventListener('cancel', event => {
  event.preventDefault();
  choiceOptions.lastElementChild?.click();
});
choiceDialog.addEventListener('keydown', event => {
  if (event.repeat && (event.key === 'Enter' || event.key === ' ')) event.preventDefault();
});

if (import.meta.env.DEV) window.__lab = { game, input };
