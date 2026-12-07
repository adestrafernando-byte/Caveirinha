// Room progression is independent of presentation and the combat clock.
import { applySpiritOption, moveSpiritActors, moveSpiritRoute, readSpiritProgress,
  spiritAlignment, spiritMarkers, visibleSpiritActors, visitSpiritMarker } from './spirit-quests.mjs';

const FLOOR = 448;
const LEFT_EDGE = 51;
const RIGHT_EDGE = 909;
const SAVE_KEY = 'caveirinha-travessia-v1';
const FIRST_ROOM = 'oferenda';
const RIFT_ROOM = 'fenda-da-lingua';
const CHAMBER_ROOM = 'camara-dos-ecos';
const RIFT_ENTRANCE = 590;
const TONGUE_SEAL = 760;

const platform = (x, y, width) => ({ x, y, width, height: 14 });
const quiumba = (id, x, hp = 30) => ({ id, kind: 'quiumba', x, width: 36, height: 44, hp });
const shadow = (id, x) => ({ id, kind: 'sombra', x, width: 36, height: 58, hp: 27 });
const golem = (id, x) => ({ id, kind: 'golem', x, width: 54, height: 77, hp: 53 });
const marker = (id, type, x, label, y = FLOOR) => ({ id, type, x, y, label });

export const ROOMS = {
  oferenda: {
    id: 'oferenda', name: 'Oferenda de Joana', ambience: 'limbo',
    platforms: [], enemies: [], exits: { right: 'alameda' },
    markers: [marker('oferenda', 'story', 280, 'Oferenda')],
  },
  alameda: {
    id: 'alameda', name: 'Alameda', ambience: 'limbo',
    platforms: [platform(200, 395, 130), platform(570, 369, 138)],
    enemies: [quiumba('alameda-quiumba', 485, 24)], exits: { left: 'oferenda', right: 'cruzeiro' },
    markers: [marker('escuta-alameda', 'memory', 235, 'Marcas no caminho')],
  },
  cruzeiro: {
    id: 'cruzeiro', name: 'Cruzeiro', ambience: 'limbo',
    platforms: [platform(208, 381, 154), platform(651, 385, 143)], enemies: [],
    exits: { left: 'alameda', right: 'jazigos' },
    markers: [marker('cruzeiro', 'checkpoint', 400, 'Cruzeiro de retorno'),
      marker('grade-cruzeiro', 'shortcut', 715, 'Atalho do Pátio'),
      marker('escuta-cruzeiro', 'memory', 510, 'Pausa no Cruzeiro'),
      marker('fenda-cruzeiro', 'rift', RIFT_ENTRANCE, 'Fenda da Língua')],
  },
  [RIFT_ROOM]: {
    id: RIFT_ROOM, name: 'Fenda da Língua', ambience: 'infernal',
    platforms: [],
    enemies: [{ id: 'demonio-da-fenda', kind: 'demonio', x: 503, width: 50, height: 72, hp: 67 }],
    exits: { left: 'cruzeiro', right: CHAMBER_ROOM },
    markers: [marker('selo-da-lingua', 'tongue-seal', TONGUE_SEAL, 'Trava da Câmara dos Ecos')],
  },
  [CHAMBER_ROOM]: {
    id: CHAMBER_ROOM, name: 'Câmara dos Ecos', ambience: 'limbo',
    platforms: [platform(248, 386, 135), platform(533, 370, 133)],
    enemies: [{ ...shadow('camara-sombra', 515), hp: 51 }],
    exits: { left: RIFT_ROOM },
    markers: [marker('escuta-camara', 'memory', 658, 'Eco da passagem')],
  },
  jazigos: {
    id: 'jazigos', name: 'Jazigos', ambience: 'celeste',
    platforms: [platform(219, 390, 145), platform(601, 376, 171)],
    enemies: [shadow('jazigos-sombra', 500)], exits: { left: 'cruzeiro', right: 'ossario' },
    markers: [marker('chama-celeste', 'perception', 408, 'Chama da Passagem'),
      marker('nicho', 'secret', 690, 'Nicho dos Jazigos', 376)],
  },
  ossario: {
    id: 'ossario', name: 'Ossário', ambience: 'limbo',
    platforms: [platform(195, 380, 137), platform(366, 307, 134), platform(533, 267, 150), platform(734, 355, 133)],
    enemies: [shadow('ossario-sombra', 755)], exits: { left: 'jazigos', right: 'patio' },
    markers: [marker('terraco', 'secret', 605, 'Terraço do Ossário', 267),
      marker('escuta-ossario', 'memory', 310, 'Ecos do Ossário')],
  },
  patio: {
    id: 'patio', name: 'Pátio das Grades', ambience: 'infernal',
    platforms: [platform(307, 379, 156), platform(553, 379, 146)],
    enemies: [quiumba('patio-quiumba', 430, 21), golem('patio-vigia', 675)],
    exits: { left: 'ossario', right: 'arena' },
    markers: [marker('grade-patio', 'shortcut', 219, 'Grade do Cruzeiro'),
      marker('antessala', 'checkpoint', 793, 'Retorno antes do Guardião')],
  },
  arena: {
    id: 'arena', name: 'Arena do Guardião', ambience: 'infernal',
    platforms: [], enemies: [{ id: 'guardiao-final', kind: 'guardiao', x: 700, width: 52, height: 76, hp: 86 }],
    exits: { left: 'patio', right: 'portao' }, markers: [],
  },
  portao: {
    id: 'portao', name: 'Portão Dourado', ambience: 'celeste',
    platforms: [], enemies: [], exits: { left: 'arena' },
    markers: [marker('portao', 'gate', 736, 'Portão Dourado')],
  },
};

const INTRO = [
  { speaker: 'Joana', text: 'Se puder me ouvir… preciso de ajuda.', portrait: 'joana' },
  { speaker: 'Gato', text: 'O Gato mia. Caveirinha aparece em espírito, invisível a Joana.', portrait: 'gato' },
  { speaker: 'Caveirinha', text: 'Ouvi você, Joana. Gato, vamos levar a menina até o portão. Depois a gente volta.', portrait: 'caveirinha' },
];
const DELIVERY = [
  { speaker: 'Garota', text: 'É aqui que eu tenho de seguir?', portrait: 'garota' },
  { speaker: 'Caveirinha', text: 'Até aqui eu venho com você. Agora pode ir no seu passo.', portrait: 'caveirinha' },
  { speaker: 'Anjo', text: 'Pode vir. Eu recebo você daqui.', portrait: 'anjo', crossesGate: true },
  { speaker: 'Caveirinha', text: 'A travessia acabou. Agora vamos descobrir o que aflige Joana.', portrait: 'caveirinha', crossesGate: true },
];

const SECRET_NAMES = { nicho: 'Memória dos Jazigos', terraco: 'Memória do Ossário' };
const CHECKPOINTS = { cruzeiro: { roomId: 'cruzeiro', spawnX: 400 }, antessala: { roomId: 'patio', spawnX: 793 } };
const caveirinha = text => ({ speaker: 'Caveirinha', text, portrait: 'caveirinha' });
const MEMORIES = {
  'escuta-alameda': [caveirinha('Gato, fica de olho. A menina já perdeu o rumo uma vez. A gente anda no passo dela.')],
  'escuta-cruzeiro': [caveirinha('Aqui dá pra respirar. A gente pode voltar por este marco se o caminho apertar.')],
  'escuta-ossario': [caveirinha('Tá ouvindo, Gato? Tem eco que fica chamando pelo mesmo lugar mesmo quando a saída já abriu.')],
  'escuta-camara': [caveirinha('Escuta, Gato. O eco já não volta sozinho. Deixamos a passagem aberta pra quem vem depois.')],
};
const RIFT_DIALOGUE = {
  'fenda-entrada': [caveirinha('Fica com a menina, Gato. Eu vou ver quem prendeu o caminho atrás dessa pedra.')],
  'fenda-espólio': [caveirinha('A língua ficou comigo. O selo tem uma argola solta. Vou alcançar e puxar daqui.')],
};
const PASSAGES = {
  'alameda-quiumba': [caveirinha('Acabou a briga. Deixo uma luz aqui. Quando estiver pronto, segue por ela.')],
  'jazigos-sombra': [caveirinha('Ficou rodando nas mesmas pedras. Olha lá pra frente. O caminho abriu.')],
  'ossario-sombra': [caveirinha('Esse eco soltou. Gato, mostra pra ele por onde passamos.')],
  'patio-quiumba': [caveirinha('A grade já não segura você. Vai com calma. Deixa a pressa aqui.')],
  'patio-vigia': [caveirinha('Já pode descansar desse posto. Deixo a passagem aberta pra você também.')],
  'guardiao-final': [caveirinha('O portão está livre. Se você quiser deixar a guarda, eu mostro um rumo.')],
  'camara-sombra': [caveirinha('A argola saiu. Agora o caminho tá aberto pra você também.')],
};

function readProgress(storage) {
  try {
    const saved = JSON.parse(storage?.getItem(SAVE_KEY) ?? 'null');
    if (saved?.version === 1) return saved;
  } catch {
    // Continue in memory if local storage is unavailable.
  }
  return {};
}

function save(world) {
  const { checkpoint, cleared, secrets, listened, guided, introSeen, flame, shortcut, completed,
    tongueUnlocked, tongueSealOpen, mastery, spirits, bafoUnlocked } = world;
  try {
    world.storage?.setItem(SAVE_KEY, JSON.stringify({
      version: 1, checkpoint, cleared: [...cleared], secrets: [...secrets],
      listened: [...listened], guided: [...guided], introSeen, flame, shortcut, completed,
      tongueUnlocked, tongueSealOpen, mastery, spirits, bafoUnlocked,
    }));
  } catch {
    // A denied or full store does not block the active run.
  }
}

export function createWorld(storage) {
  const saved = readProgress(storage);
  const checkpoint = Object.hasOwn(CHECKPOINTS, saved.checkpoint) ? saved.checkpoint : null;
  const cleared = new Set(Array.isArray(saved.cleared) ? saved.cleared.filter(id => Object.hasOwn(ROOMS, id)) : []);
  if (saved.tongueUnlocked !== true) cleared.delete(RIFT_ROOM);
  const secrets = new Set(Array.isArray(saved.secrets) ? saved.secrets.filter(id => Object.hasOwn(SECRET_NAMES, id)) : []);
  const listened = new Set(Array.isArray(saved.listened) ? saved.listened.filter(id => Object.hasOwn(MEMORIES, id)) : []);
  const guided = new Set(Array.isArray(saved.guided) ? saved.guided.filter(id => Object.hasOwn(PASSAGES, id)) : []);
  const start = saved.completed ? { roomId: 'portao', spawnX: 672 } : CHECKPOINTS[checkpoint];
  return {
    storage, checkpoint, cleared, secrets, listened, guided,
    roomId: start?.roomId ?? FIRST_ROOM, spawnX: start?.spawnX ?? 138,
    introSeen: !!saved.introSeen, flame: !!saved.flame, shortcut: !!saved.shortcut, completed: !!saved.completed,
    tongueUnlocked: saved.tongueUnlocked === true,
    tongueSealOpen: saved.tongueUnlocked === true && saved.tongueSealOpen === true,
    bafoUnlocked: saved.bafoUnlocked === true,
    spirits: readSpiritProgress(saved.spirits), spiritChoice: null, spiritPositions: {}, spiritSteps: {},
    mastery: {
      foice: readMastery(saved.mastery?.foice),
      daga: readMastery(saved.mastery?.daga),
      lingua: saved.tongueUnlocked === true ? readMastery(saved.mastery?.lingua) : 0,
    },
    dialogue: !saved.introSeen && !saved.completed ? INTRO[0] : null, dialogueIndex: 0,
    dialogueScene: !saved.introSeen && !saved.completed ? 'intro' : null,
    interactHeld: false, resetHeld: false, target: null, notice: '', noticeUntil: 0, now: 0,
  };
}

function readMastery(value) {
  return Number.isSafeInteger(value) && value > 0 ? Math.min(value, 60) : 0;
}

export function worldRoom(world) {
  const room = ROOMS[world.roomId];
  return world.cleared.has(room.id) || (room.id === RIFT_ROOM && world.tongueUnlocked)
    ? { ...room, enemies: [] } : room;
}

function exitState(world, side) {
  if (side === 'right' && world.roomId === FIRST_ROOM && !world.introSeen) return 'Conclua a conversa junto à oferenda.';
  if (side === 'right' && world.roomId === 'jazigos' && !world.flame) return 'Peça ao Gato para revelar a Chama da Passagem.';
  if (side === 'right' && world.roomId === 'patio' && !world.cleared.has('patio')) return 'Derrote as presenças do Pátio para avançar.';
  if (side === 'right' && world.roomId === 'arena' && !world.cleared.has('arena')) return 'Derrote o Guardião para alcançar o portão.';
  if (side === 'right' && world.roomId === RIFT_ROOM && !world.tongueSealOpen) return 'A trava da Câmara está presa. A língua da criatura alcança a argola.';
  return '';
}

function stateOf(world, item) {
  if (item.type === 'checkpoint') return world.checkpoint === item.id ? 'active' : 'available';
  if (item.type === 'shortcut') return world.shortcut ? 'open' : 'closed';
  if (item.type === 'perception') return world.flame ? 'active' : 'available';
  if (item.type === 'secret') return world.secrets.has(item.id) ? 'collected' : 'hidden';
  if (item.type === 'memory') return world.listened.has(item.id) ? 'collected' : 'hidden';
  if (item.type === 'passage') return world.guided.has(item.id) ? 'collected' : 'available';
  if (item.type === 'tongue-seal') return world.tongueSealOpen ? 'open' : 'closed';
  if (item.type === 'gate') return world.completed || world.dialogue?.crossesGate ? 'open' : 'closed';
  return 'available';
}

export function worldMarkers(world) {
  const room = ROOMS[world.roomId];
  const objects = roomObjects(world).map(item => ({ ...item, state: stateOf(world, item) }));
  const exits = Object.entries(room.exits).map(([side, id]) => ({
    id: `${side}-${id}`, type: 'exit', side, x: side === 'left' ? LEFT_EDGE : RIGHT_EDGE,
    y: FLOOR, label: ROOMS[id].name, state: exitState(world, side) ? 'closed' : 'open',
  }));
  return [...objects, ...exits];
}

function roomObjects(world) {
  const room = ROOMS[world.roomId];
  const markers = [...room.markers, ...spiritMarkers(world)];
  if (!world.cleared.has(room.id)) return markers;
  return [...markers, ...room.enemies.filter(enemy => Object.hasOwn(PASSAGES, enemy.id)).map(enemy =>
    marker(enemy.id, 'passage', enemy.x, 'Presença a encaminhar', enemy.y ?? FLOOR))];
}

function notice(world, text) {
  world.notice = text;
  world.noticeUntil = world.now + 145;
}

function enter(world, roomId, spawnX, heal = false, exitX) {
  const from = world.roomId;
  world.roomId = roomId;
  world.spawnX = spawnX;
  world.target = null;
  world.dialogueScene = null;
  world.dialogue = null;
  world.spiritChoice = null;
  const { changed, waiting } = moveSpiritRoute(world, from, roomId, spawnX, exitX);
  if (changed) save(world);
  if (waiting) notice(world, waiting);
  return { room: worldRoom(world), spawnX, heal };
}

function respawn(world) {
  const restart = CHECKPOINTS[world.checkpoint] ?? { roomId: world.introSeen ? 'alameda' : FIRST_ROOM, spawnX: 104 };
  if (world.completed) return enter(world, 'portao', 672, true);
  notice(world, world.checkpoint ? 'Retorno ao último marco ativo.' : 'Retorno ao início da travessia.');
  const transition = enter(world, restart.roomId, restart.spawnX, true);
  if (!world.introSeen) startDialogue(world, 'intro');
  return transition;
}

function dialogueScript(scene) {
  if (scene === 'intro') return INTRO;
  if (scene === 'delivery') return DELIVERY;
  return MEMORIES[scene] ?? PASSAGES[scene] ?? RIFT_DIALOGUE[scene];
}

function startDialogue(world, scene) {
  world.dialogueScene = scene;
  world.dialogueIndex = 0;
  world.dialogue = dialogueScript(scene)[0];
}

function advanceDialogue(world) {
  const scene = world.dialogueScene;
  const script = dialogueScript(scene);
  world.dialogueIndex += 1;
  world.dialogue = script[world.dialogueIndex] ?? null;
  if (world.dialogue) return;
  world.dialogueScene = null;
  if (scene === 'intro') world.introSeen = true;
  else if (scene === 'delivery') world.completed = true;
  else if (Object.hasOwn(MEMORIES, scene)) world.listened.add(scene);
  else if (Object.hasOwn(PASSAGES, scene)) {
    world.guided.add(scene);
    notice(world, 'Presença encaminhada.');
  }
  save(world);
}

function nearestItem(world, player) {
  let target = null;
  let distance = Infinity;
  for (const item of roomObjects(world)) {
    const state = stateOf(world, item);
    if (item.type === 'story' || state === 'collected' || (item.type === 'gate' && world.completed)) continue;
    if (item.type === 'tongue-seal' && world.tongueSealOpen) continue;
    if (item.type === 'perception' && world.flame) continue;
    const dx = Math.abs(player.x - item.x);
    const dy = Math.abs(player.y - item.y);
    if (dx > 64 || dy > 40 || dx + dy >= distance) continue;
    target = item;
    distance = dx + dy;
  }
  return target;
}

function useItem(world, sim, item) {
  if (item.type === 'checkpoint') {
    world.checkpoint = item.id;
    sim.player.hp = sim.player.maxHp;
    notice(world, 'Marco ativo. Vida restaurada.');
  } else if (item.type === 'perception') {
    world.flame = true;
    notice(world, 'Chama da Passagem revelada. Salto duplo liberado.');
  } else if (item.type === 'secret') {
    world.secrets.add(item.id);
    sim.player.hp = Math.min(sim.player.maxHp, sim.player.hp + 25);
    notice(world, `${SECRET_NAMES[item.id]} encontrada. Até 25 de vida recuperada.`);
  } else if (item.type === 'shortcut') {
    if (world.shortcut) {
      const destination = world.roomId === 'patio' ? 'cruzeiro' : 'patio';
      return enter(world, destination, destination === 'patio' ? 219 : 715);
    }
    if (world.roomId === 'cruzeiro') return;
    world.shortcut = true;
    notice(world, 'Grade aberta. Interaja para voltar ao Cruzeiro.');
  } else if (item.type === 'gate') {
    startDialogue(world, 'delivery');
  } else if (item.type === 'rift') {
    const transition = enter(world, RIFT_ROOM, 100);
    if (!world.tongueUnlocked) startDialogue(world, 'fenda-entrada');
    return transition;
  } else if (item.type === 'tongue-seal') {
    notice(world, world.tongueUnlocked ? 'Equipe a língua e alcance a argola com um ataque.'
      : 'O demônio controla a única arma que alcança a argola.');
    return;
  } else if (item.type === 'bafo-unlock') {
    world.bafoUnlocked = true;
    sim.player.bafoUnlocked = true;
    notice(world, 'Bafo de Dendê aprendido. Use o sopro para atingir à distância.');
  } else if (item.type.startsWith('spirit-')) {
    const message = visitSpiritMarker(world, item);
    if (message) notice(world, message);
    return;
  } else if (item.type === 'memory' || item.type === 'passage') {
    startDialogue(world, item.id);
    return;
  }
  save(world);
}

export function chooseSpiritOption(world, id) {
  const result = applySpiritOption(world, id);
  if (!result) return false;
  if (result.notice) notice(world, result.notice);
  if (result.changed) save(world);
  return true;
}

export function worldSpiritActors(world) {
  return visibleSpiritActors(world);
}

function updateRift(world, sim) {
  if (world.roomId !== RIFT_ROOM) return;
  if (!world.tongueUnlocked && sim.events?.some(event => event.type === 'tongue-acquired')) {
    world.tongueUnlocked = true;
    world.cleared.add(RIFT_ROOM);
    startDialogue(world, 'fenda-espólio');
    save(world);
  }
  const { attackBox, state, weapon } = sim.player;
  if (!world.tongueUnlocked || world.tongueSealOpen || state !== 'attack' || weapon !== 'lingua' || !attackBox) return;
  const sealTop = FLOOR - 65;
  const sealBottom = FLOOR - 16;
  if (attackBox.x + attackBox.width < TONGUE_SEAL - 10 || attackBox.x > TONGUE_SEAL + 10
    || attackBox.y + attackBox.height < sealTop || attackBox.y > sealBottom) return;
  world.tongueSealOpen = true;
  notice(world, 'A língua arrancou a trava. A Câmara dos Ecos está aberta.');
  save(world);
}

export function stepWorld(world, sim, input = {}) {
  world.now += 1;
  const mastery = sim.player.mastery;
  if (mastery && (mastery.foice !== world.mastery.foice ||
    mastery.daga !== world.mastery.daga || mastery.lingua !== world.mastery.lingua)) {
    world.mastery = { ...mastery };
    save(world);
  }
  const pressInteract = input.pressed?.interact || (input.interact && !world.interactHeld);
  const pressReset = input.pressed?.reset || (input.reset && !world.resetHeld);
  const pressDown = input.pressed?.down || (input.down && !world.downHeld);
  world.interactHeld = !!input.interact;
  world.resetHeld = !!input.reset;
  world.downHeld = !!input.down;
  if (pressReset) return respawn(world);
  if (world.spiritChoice) return;

  if (world.dialogue) {
    if (pressDown && Object.hasOwn(PASSAGES, world.dialogueScene)) {
      world.dialogue = null;
      world.dialogueScene = null;
      notice(world, 'Você pode voltar por esta presença.');
    } else if (pressInteract) advanceDialogue(world);
    return;
  }
  const room = ROOMS[world.roomId];
  updateRift(world, sim);
  if (world.dialogue) return;
  if (room.id !== RIFT_ROOM && room.enemies.length && !world.cleared.has(room.id) && sim.cleared) {
    world.cleared.add(room.id);
    if (room.id === 'arena') notice(world, 'Guardião vencido. Siga até o portão.');
    save(world);
  }
  if (sim.player.hp <= 0 || sim.outcome === 'lost') {
    world.target = null;
    return;
  }

  moveSpiritActors(world, sim);
  world.target = nearestItem(world, sim.player);
  if (pressInteract && world.target) return useItem(world, sim, world.target);
  const side = sim.player.x <= LEFT_EDGE && input.left ? 'left'
    : sim.player.x >= RIGHT_EDGE && input.right ? 'right' : null;
  if (!side || !room.exits[side]) return;
  const blocked = exitState(world, side);
  if (blocked) {
    notice(world, blocked);
    return;
  }
  const destination = room.exits[side];
  const spawnX = room.id === RIFT_ROOM && destination === 'cruzeiro' ? RIFT_ENTRANCE : side === 'left' ? 864 : 96;
  return enter(world, destination, spawnX, false, side === 'left' ? LEFT_EDGE : RIGHT_EDGE);
}

export function worldHud(world) {
  const { target } = world;
  let objective = 'Escolte a garota até o Portão Dourado.';
  if (world.roomId === FIRST_ROOM && !world.introSeen) objective = 'Ouça o pedido de Joana.';
  if (world.roomId === 'jazigos' && !world.flame) objective = 'Peça ao Gato para encontrar a passagem.';
  if (world.roomId === 'arena' && !world.cleared.has('arena')) objective = 'Enfrente o Guardião.';
  if (world.roomId === 'portao') objective = 'Entregue a garota ao Anjo de luz.';
  if (world.completed) objective = 'Travessia concluída. Próximo objetivo: investigar a maldição de Joana.';
  if (world.roomId === RIFT_ROOM) objective = world.tongueUnlocked
    ? (world.tongueSealOpen ? 'Explore a Câmara dos Ecos ou volte ao Cruzeiro.' : 'Alcance a argola com a língua.')
    : 'Derrube o demônio e use a finalização quando estiver rendido.';
  if (world.roomId === CHAMBER_ROOM) objective = 'Escute o eco e volte ao Cruzeiro quando quiser.';

  let prompt = '';
  if (world.dialogue) prompt = 'Avançar conversa';
  else if (target?.type === 'checkpoint') prompt = 'Ativar marco e restaurar vida';
  else if (target?.type === 'perception') prompt = 'Pedir percepção ao Gato';
  else if (target?.type === 'secret') prompt = 'Revelar memória com o Gato';
  else if (target?.type === 'memory') prompt = 'Escutar com o Gato';
  else if (target?.type === 'passage') prompt = 'Encaminhar a presença';
  else if (target?.type === 'spirit-npc') prompt = `Conversar com ${target.label}`;
  else if (target?.type === 'spirit-memory') prompt = `Examinar ${target.label.toLowerCase()}`;
  else if (target?.type === 'spirit-field') prompt = 'Conversar no campo';
  else if (target?.type === 'spirit-contemplation') prompt = 'Contemplar no Cruzeiro';
  else if (target?.type === 'bafo-unlock') prompt = 'Aprender Bafo de Dendê';
  else if (target?.type === 'rift') prompt = 'Explorar a Fenda da Língua';
  else if (target?.type === 'tongue-seal') prompt = 'Examinar a trava';
  else if (target?.type === 'gate') prompt = 'Acompanhar a entrega';
  else if (target?.type === 'shortcut' && world.shortcut) prompt = 'Usar atalho';
  else if (target?.id === 'grade-patio') prompt = 'Abrir grade do Cruzeiro';
  else if (target?.id === 'grade-cruzeiro') prompt = 'A grade abre pelo Pátio';

  return {
    roomId: world.roomId, roomName: ROOMS[world.roomId].name, objective, prompt,
    dialogue: world.dialogue, completed: world.completed,
    passageChoice: Boolean(world.dialogue && Object.hasOwn(PASSAGES, world.dialogueScene)),
    canInteract: !!prompt && (target?.id !== 'grade-cruzeiro' || world.shortcut),
    notice: world.now < world.noticeUntil ? world.notice : '',
    flames: Number(world.flame), secrets: world.secrets.size, secretTotal: Object.keys(SECRET_NAMES).length,
    guided: world.guided.size, listened: world.listened.size,
    escort: world.introSeen && !world.completed && ![FIRST_ROOM, 'arena', RIFT_ROOM, CHAMBER_ROOM].includes(world.roomId),
    tongueUnlocked: world.tongueUnlocked, tongueSealOpen: world.tongueSealOpen,
    bafoUnlocked: world.bafoUnlocked, spiritChoice: world.spiritChoice, spiritAlignment: spiritAlignment(world),
    gateOpen: world.completed || !!world.dialogue?.crossesGate,
  };
}
