const FLOOR = 448;

const SOULS = {
  celina: {
    name: 'Celina', route: ['cruzeiro', 'alameda', 'oferenda'], start: 260, field: 700,
    memory: 630, memoryLabel: 'Balança de Celina',
    offer: 'Vendia lá na alameda. Tem coisa minha espalhada pelo caminho. Você me acompanha até o campo?',
    investigation: 'A balança está na Alameda. Procure a inscrição sob o prato.',
    recollection: 'Celina anotava sob o prato quem comprava fiado. Morreu de febre em casa. A vizinha ficou com a banca até a feira fechar.',
    atField: 'Agora eu lembro de quem vinha atrás de mim. Chegamos. Posso seguir daqui ou descansar aqui um pouco.',
  },
  abel: {
    name: 'Abel', route: ['camara-dos-ecos', 'fenda-da-lingua', 'camara-dos-ecos'], start: 330, field: 805,
    memory: 600, memoryLabel: 'Marcas de Abel',
    offer: 'Meu nome ficou riscado perto da argola. Me acompanha até lá? Quero saber o que sobrou.',
    investigation: 'As marcas estão na Fenda, antes da argola. Veja se ainda dá pra ler.',
    recollection: 'Abel consertava a grade quando o teto cedeu. Os riscos marcavam a altura para a filha passar sem bater a cabeça.',
    atField: 'Agora sei o que era aquele barulho. Posso partir, ficar um tempo aqui ou deixar o eco se apagar.',
  },
};

const OUTCOMES = new Set(['light', 'dissipated', 'neutral', 'released']);
const APPROACHES = new Set(['waiting', 'investigating', 'declined', 'escort']);
const mark = (id, type, x, label, soul) => ({ id, type, x, y: FLOOR, label, soul });
const option = (id, label) => ({ id, label });

export function readSpiritProgress(saved) {
  const quests = Object.fromEntries(Object.entries(SOULS).map(([id, soul]) => {
    const entry = saved?.quests?.[id];
    const approach = APPROACHES.has(entry?.approach) ? entry.approach : 'waiting';
    const memory = entry?.memory === true;
    const leg = approach === 'escort' && Number.isSafeInteger(entry?.leg) && entry.leg >= 0
      ? Math.min(entry.leg, soul.route.length - 1) : 0;
    const result = memory && leg === soul.route.length - 1 && OUTCOMES.has(entry?.result) ? entry.result : null;
    return [id, { approach, memory, leg, result }];
  }));
  const serene = Array.isArray(saved?.serene) ? [...new Set(saved.serene)].filter(id =>
    Object.hasOwn(quests, id) && ['light', 'dissipated'].includes(quests[id].result)) : [];
  return { quests, serene };
}

export function spiritAlignment(world) {
  const { quests, serene } = world.spirits;
  const score = Object.entries(quests).reduce((sum, [id, quest]) => {
    if (serene.includes(id)) return sum;
    return sum + (quest.result === 'light' ? 1 : quest.result === 'dissipated' ? -1 : 0);
  }, 0);
  return { score, label: score > 0 ? 'Luz' : score < 0 ? 'Sombra' : 'Equilíbrio', sereneCount: serene.length,
    resolvedCount: Object.values(quests).filter(quest => quest.result).length };
}

export function spiritMarkers(world) {
  const markers = [];
  for (const [id, soul] of Object.entries(SOULS)) {
    const quest = world.spirits.quests[id];
    if (quest.result) continue;
    const end = soul.route.length - 1;
    if (world.roomId === soul.route[0] && quest.approach !== 'escort') {
      markers.push(mark(`${id}-offer`, 'spirit-npc', soul.start, soul.name, id));
    }
    if (world.roomId === soul.route[1] && quest.approach !== 'waiting' && quest.approach !== 'declined' && !quest.memory) {
      markers.push(mark(`${id}-memory`, 'spirit-memory', soul.memory, soul.memoryLabel, id));
    }
    if (quest.approach === 'escort' && quest.leg === end && world.roomId === soul.route[end]) {
      markers.push(mark(`${id}-field`, 'spirit-field', soul.field, `Campo de ${soul.name}`, id));
    }
  }
  if (world.roomId === 'cruzeiro') {
    if (spiritAlignment(world).score) markers.push(mark('contemplar', 'spirit-contemplation', 120, 'Contemplação'));
    if (!world.bafoUnlocked) markers.push(mark('bafo', 'bafo-unlock', 820, 'Vestígio do Bafo de Dendê'));
  }
  return markers;
}

function openChoice(world, id, stage, title, text, options) {
  world.spiritChoice = { id, stage, title, text, options };
}

export function visitSpiritMarker(world, item) {
  const id = item.soul;
  const soul = SOULS[id];
  const quest = world.spirits.quests[id];
  if (item.type === 'spirit-npc') {
    openChoice(world, id, 'offer', soul.name, soul.offer, [option('acompanhar', 'Acompanhar'),
      option('investigar', 'Investigar primeiro'), option('recusar', 'Recusar por agora'), option('sair', 'Voltar')]);
  } else if (item.type === 'spirit-memory') {
    openChoice(world, id, 'memory', soul.memoryLabel, soul.recollection, [option('lembrar', 'Guardar a memória'), option('sair', 'Voltar')]);
  } else if (item.type === 'spirit-field') {
    if (Math.abs((world.spiritPositions[id] ?? soul.start) - soul.field) > 52) {
      return `Espere ${soul.name} se aproximar do campo.`;
    }
    const choices = quest.memory ? [option('luz', 'Encaminhar à luz'), option('libertar', 'Libertar sem indicar um destino'),
      option('neutro', 'Deixar em paz'), option('dissipar', 'Considerar dissipar')] : [option('sair', 'Voltar e investigar')];
    if (quest.memory) choices.push(option('sair', 'Decidir mais tarde'));
    openChoice(world, id, 'field', soul.name, quest.memory ? soul.atField
      : `O campo está livre. Ainda falta escutar a memória na ${id === 'celina' ? 'Alameda' : 'Fenda'}.`, choices);
  } else if (item.type === 'spirit-contemplation') {
    openChoice(world, 'contemplar', 'contemplation', 'Contemplação', 'O silêncio assenta uma decisão. O que aconteceu permanece.',
      [option('serenar', 'Serenar um nível'), option('sair', 'Voltar')]);
  }
}

export function applySpiritOption(world, id) {
  const choice = world.spiritChoice;
  if (!choice?.options.some(entry => entry.id === id)) return null;
  world.spiritChoice = null;
  if (id === 'sair') return { changed: false };
  const quest = world.spirits.quests[choice.id];
  if (choice.stage === 'offer') {
    quest.approach = { acompanhar: 'escort', investigar: 'investigating', recusar: 'declined' }[id];
    if (id === 'acompanhar') world.spiritPositions[choice.id] = SOULS[choice.id].start;
    return { changed: true, notice: id === 'investigar' ? SOULS[choice.id].investigation
      : id === 'acompanhar' ? `${SOULS[choice.id].name} segue com você. Procure a memória no caminho.`
        : 'Você pode voltar e conversar depois.' };
  }
  if (choice.stage === 'memory') {
    quest.memory = true;
    return { changed: true, notice: 'Memória guardada.' };
  }
  if (choice.stage === 'field' && id === 'dissipar') {
    openChoice(world, choice.id, 'confirm', `Dissipar ${SOULS[choice.id].name}?`,
      'A presença vai se desfazer de vez. Se ainda estiver em dúvida, volte à escolha.',
      [option('confirmar-dissipar', 'Confirmar dissipação'), option('cancelar-dissipar', 'Voltar à escolha')]);
    return { changed: false };
  }
  if (id === 'cancelar-dissipar') {
    visitSpiritMarker(world, { type: 'spirit-field', soul: choice.id });
    return { changed: false };
  }
  if (choice.stage === 'field' || choice.stage === 'confirm') {
    quest.result = { luz: 'light', libertar: 'released', neutro: 'neutral', 'confirmar-dissipar': 'dissipated' }[id];
    return { changed: true, notice: { light: 'A presença seguiu à luz.', neutral: 'A presença ficou em paz no campo.',
      released: 'A presença escolhe o próprio caminho.', dissipated: 'A presença se desfez.' }[quest.result] };
  }
  const score = spiritAlignment(world).score;
  const settled = Object.entries(world.spirits.quests).find(([soul, candidate]) =>
    !world.spirits.serene.includes(soul) && candidate.result === (score > 0 ? 'light' : 'dissipated'));
  if (score === 0 || !settled) return { changed: false };
  world.spirits.serene.push(settled[0]);
  return { changed: true, notice: 'A ressonância serenou um nível. A decisão foi preservada.' };
}

export function moveSpiritRoute(world, from, to, spawnX, exitX) {
  let changed = false;
  let waiting = null;
  for (const [id, soul] of Object.entries(SOULS)) {
    const quest = world.spirits.quests[id];
    if (quest.approach !== 'escort' || quest.result) continue;
    const next = quest.leg + 1;
    if (exitX !== undefined && soul.route[quest.leg] === from && soul.route[next] === to) {
      if (Math.abs((world.spiritPositions[id] ?? soul.start) - exitX) <= 128) {
        quest.leg = next;
        world.spiritPositions[id] = Math.max(72, Math.min(spawnX, 888));
        world.spiritSteps[id] = 0;
        changed = true;
      } else {
        waiting = `${soul.name} esperou na sala anterior. Volte para retomar a escolta.`;
      }
    }
    if (soul.route[quest.leg] === to && world.spiritPositions[id] === undefined && quest.leg > 0) {
      world.spiritPositions[id] = Math.max(72, Math.min(spawnX, 888));
    }
  }
  return { changed, waiting };
}

export function moveSpiritActors(world, sim) {
  for (const [id, soul] of Object.entries(SOULS)) {
    const quest = world.spirits.quests[id];
    if (quest.approach !== 'escort' || quest.result || soul.route[quest.leg] !== world.roomId) continue;
    const previous = world.spiritPositions[id] ?? soul.start;
    const end = quest.leg === soul.route.length - 1;
    const destination = Math.max(55, Math.min(end ? soul.field : sim.player.x - (sim.player.facing ?? 1) * 46, 905));
    const blocked = sim.enemies?.some(enemy => enemy.hp > 0 && Math.abs(enemy.x - previous) < 105);
    const offset = blocked ? 0 : Math.max(-3.6, Math.min(destination - previous, 3.6));
    world.spiritPositions[id] = previous + offset;
    world.spiritSteps[id] = offset;
  }
}

export function visibleSpiritActors(world) {
  return Object.entries(SOULS).flatMap(([id, soul]) => {
    const quest = world.spirits.quests[id];
    const escorted = quest.approach === 'escort';
    if (quest.result && quest.result !== 'neutral') return [];
    if (world.roomId !== soul.route[escorted ? quest.leg : 0]) return [];
    const offset = world.spiritSteps[id] ?? 0;
    const x = quest.result === 'neutral' ? soul.field : escorted ? (world.spiritPositions[id] ?? soul.start) : soul.start;
    return [{ id, kind: id, name: soul.name, x, y: FLOOR, facing: offset < 0 ? -1 : 1,
      state: offset ? 'run' : 'idle', stateTick: world.now, w: 30, h: 54, grounded: true }];
  });
}
