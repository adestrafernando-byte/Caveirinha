import { inputWindow, isAirStrike, nextWeapon, transferStrike } from './combat-routes.mjs'

// Deterministic 60 Hz simulation independent of the renderer.
export const STEP_MS = 1000 / 60
export const DODGE_TICKS = 19
export const BAFO_ATTACK_ID = 'b-01'
export const BAFO_COOLDOWN_TICKS = 180

export const ARENA = {
  width: 960,
  height: 540,
  floor: 448,
  left: 28,
  right: 932,
  platforms: [
    { x: 258, y: 354, width: 150, height: 14 },
    { x: 548, y: 318, width: 126, height: 14 },
  ],
}

export const ATTACKS = {
  'f-01': {
    name: 'Arco de entrada', startup: 8, active: 4, recovery: 11, damage: 12,
    reach: 82, top: -51, bottom: -9, cancel: [3, 9], next: 'f-02', recoil: 2.4, dodge: [4, 9],
  },
  'f-02': {
    name: 'Retorno', startup: 7, active: 4, recovery: 10, damage: 13,
    reach: 85, top: -48, bottom: 0, cancel: [3, 8], next: 'f-03', recoil: 2.8,
    dodge: [6, 9],
  },
  'f-03': {
    name: 'Arco terminal', startup: 13, active: 5, recovery: 18, damage: 18,
    reach: 104, top: -47, bottom: 7, recoil: 5.4, dodge: [12, 17], weight: 'heavy',
  },
  'f-04': {
    name: 'Elevador', startup: 10, active: 4, recovery: 12, damage: 9,
    reach: 74, top: -75, bottom: 0, jump: [2, 7], recoil: 0.5, launch: true,
  },
  'f-05': {
    name: 'Corte aéreo', startup: 7, active: 4, recovery: 12, damage: 11,
    reach: 80, top: -52, bottom: 17, cancel: [4, 8], next: 'f-06', jump: [4, 8],
    recoil: 1.3, sustain: true,
  },
  'f-06': {
    name: 'Mergulho', startup: 9, active: 16, recovery: 16, damage: 15,
    reach: 61, top: -25, bottom: 24, recoil: 4.3, dive: true, weight: 'heavy',
  },
  'f-07': {
    name: 'Contra de foice', startup: 6, active: 4, recovery: 12, damage: 20,
    reach: 78, top: -54, bottom: 2, recoil: 4.4, counter: true,
  },
  'f-08': {
    name: 'Ceifa de lastro', startup: 13, active: 5, recovery: 19, damage: 20,
    reach: 108, top: -46, bottom: 10, recoil: 6.1, dodge: [13, 18], weight: 'heavy',
  },
  'f-10': {
    name: 'Desfecho de foice', startup: 8, active: 3, recovery: 15, damage: 12,
    reach: 50, top: -46, bottom: 5, recoil: 5.0, weight: 'heavy', finisher: true,
  },
  'd-01': {
    name: 'Estocada', startup: 4, active: 3, recovery: 8, damage: 7,
    reach: 46, top: -38, bottom: -11, cancel: [2, 7], next: 'd-02', dodge: [4, 7],
    recoil: 0.8, advance: 1.4,
  },
  'd-02': {
    name: 'Corte de volta', startup: 5, active: 3, recovery: 10, damage: 8,
    reach: 43, top: -46, bottom: -3, dodge: [3, 8], jump: [3, 8], recoil: 1.4,
  },
  'd-03': {
    name: 'Precisão aérea', startup: 5, active: 3, recovery: 8, damage: 8,
    reach: 49, top: -42, bottom: 13, recoil: 1.1, sustain: true, cancel: [3, 7], next: 'd-07',
  },
  'd-04': {
    name: 'Entrada de troca', startup: 6, active: 3, recovery: 9, damage: 8,
    reach: 54, top: -42, bottom: -7, cancel: [4, 8], next: 'd-02',
    recoil: 1.3, advance: 2.2,
  },
  'd-05': {
    name: 'Contra e reposição', startup: 4, active: 3, recovery: 8, damage: 14,
    reach: 46, top: -43, bottom: -6, recoil: 2.2, counter: true,
  },
  'd-06': {
    name: 'Estocada de impulso', startup: 7, active: 4, recovery: 12, damage: 13,
    reach: 55, top: -43, bottom: -7, recoil: 2.1, advance: 4.0, advanceOnContact: true, weight: 'medium',
  },
  'd-07': {
    name: 'Queda oblíqua', startup: 5, active: 11, recovery: 10, damage: 10,
    reach: 42, top: -29, bottom: 18, recoil: 2.4, dive: true, weight: 'medium',
  },
  'd-08': {
    name: 'Desfecho de daga', startup: 5, active: 3, recovery: 12, damage: 9,
    reach: 37, top: -45, bottom: 3, recoil: 2.8, weight: 'medium', finisher: true,
  },
  'l-01': {
    name: 'Talho de língua', startup: 7, active: 4, recovery: 10, damage: 9,
    reach: 133, top: -38, bottom: -8, recoil: 1.6, cancel: [3, 8], next: 'l-02',
  },
  'l-02': {
    name: 'Rebate', startup: 9, active: 4, recovery: 12, damage: 11,
    reach: 147, top: -52, bottom: 1, recoil: 3.5, dodge: [5, 9], weight: 'medium',
  },
  'l-03': {
    name: 'Chicote aéreo', startup: 7, active: 4, recovery: 10, damage: 9,
    reach: 123, top: -38, bottom: 17, recoil: 1.4, sustain: true,
  },
  'l-04': {
    name: 'Laço', startup: 10, active: 5, recovery: 13, damage: 11,
    reach: 145, top: -46, bottom: 4, recoil: 2, weight: 'heavy', capture: true, cancel: [3, 11],
  },
  'l-05': {
    name: 'Arremesso', startup: 6, active: 4, recovery: 14,
    reach: 90, top: -45, bottom: 4, weight: 'heavy', throw: true,
  },
  'l-06': {
    name: 'Desfecho da língua', startup: 8, active: 4, recovery: 14,
    reach: 85, top: -58, bottom: 2, weight: 'heavy', finisher: true,
  },
  'l-07': {
    name: 'Contra de língua', startup: 6, active: 4, recovery: 12, damage: 15,
    reach: 143, top: -48, bottom: 5, recoil: 3.2, counter: true, weight: 'medium',
  },
  [BAFO_ATTACK_ID]: {
    name: 'Bafo', startup: 10, active: 7, recovery: 13, damage: 7,
    reach: 96, top: -55, bottom: 2, recoil: 5.1, weight: 'medium', breath: true,
  },
}

export const WEAPONS = {
  foice: { heavy: 'f-08', airHeavy: 'f-06', finish: 'f-10', chargeMin: 14, chargeMax: 30, maxPower: 1.60, weight: 'heavy' },
  daga: { heavy: 'd-06', airHeavy: 'd-07', finish: 'd-08', chargeMin: 10, chargeMax: 22, maxPower: 1.42, weight: 'medium' },
  lingua: { heavy: 'l-04', airHeavy: 'l-03', finish: 'l-06', chargeMin: 12, chargeMax: 26, maxPower: 1.35, weight: 'heavy' },
}

const MOTION = {
  speed: 5.0,
  groundAcceleration: 1.56,
  groundBrake: 2.06,
  reverseAcceleration: 2.58,
  airAcceleration: 0.92,
  airBrake: 0.48,
  gravity: 0.73,
  fallGravity: 0.95,
  maxFall: 15,
  firstJump: -13.2,
  secondJump: -10.75,
  launchJump: -11.4,
  shortJumpLimit: -5.65,
  shortJumpMinTicks: 3,
  coyoteTicks: 5,
  inputTicks: 7,
  dodgeExitTick: 15,
  dodgeFirstProtectedTick: 2,
  dodgeLastProtectedTick: 10,
  dodgeLastPerfectTick: 4,
  hurtDuration: 18,
  hurtProtection: 25,
  parryDuration: 8,
  parryCancelTick: 5,
  parryFirstTick: 2,
  parryLastTick: 6,
  parryCounterTicks: 20,
  swapDuration: 9,
}

const ENEMY_MOVES = {
  'q-lunge': { warning: 26, active: 5, recovery: 21, reach: 51, top: -45, bottom: 2, damage: 12, speed: 2.6 },
  'shadow-rush': { warning: 17, active: 6, recovery: 23, reach: 52, top: -46, bottom: 4, damage: 9, speed: 5.4 },
  'golem-slam': {
    warning: 42, active: 7, recovery: 34, reach: 82, top: -24, bottom: 6,
    damage: 20, speed: 0, unblockable: true,
  },
  'golem-check': { warning: 29, active: 6, recovery: 28, reach: 88, top: -58, bottom: 1, damage: 14, speed: 2.6 },
  'boss-sweep': { warning: 34, active: 6, recovery: 32, reach: 112, top: -58, bottom: 4, damage: 19, speed: 1.2 },
  'boss-charge': { warning: 31, active: 11, recovery: 30, reach: 80, top: -74, bottom: 1, damage: 22, speed: 7 },
  'boss-fissure': {
    warning: 37, active: 9, recovery: 34, reach: 150, top: -23, bottom: 4,
    damage: 24, speed: 0, unblockable: true,
  },
  'demon-lash': { warning: 35, active: 7, recovery: 31, reach: 145, top: -55, bottom: 1, damage: 16, speed: 0 },
  'demon-pounce': { warning: 28, active: 10, recovery: 30, reach: 78, top: -68, bottom: 3, damage: 21, speed: 7 },
  'demon-sweep': {
    warning: 37, active: 8, recovery: 31, reach: 135, top: -22, bottom: 4,
    damage: 20, speed: 0, unblockable: true,
  },
}

const TONGUE_HOLD_TICKS = 90
const MINOR_FOES = new Set(['quiumba', 'sombra'])

const bufferedActions = ['jump', 'attack', 'heavy', 'dodge', 'guard', 'swap', 'bafo']
const approach = (value, target, amount) =>
  value + Math.sign(target - value) * Math.min(Math.abs(target - value), amount)
const limit = (value, min, max) => Math.max(min, Math.min(max, value))

function actor(x, y, w, h, hp, facing) {
  return {
    x, y, w, h, hp, maxHp: hp, facing,
    vx: 0, vy: 0, grounded: true, state: 'idle', stateTick: 0,
    attackId: null, attackBox: null,
  }
}

function enemy({ id, kind, x, y, width, height, hp, facing, guardEnabled = kind === 'golem' }, floor) {
  return {
    ...actor(x, y ?? floor, width, height, hp, facing ?? -1),
    id, kind, cooldown: 0, pattern: 0, phase: 1, dodgeReads: 0,
    guardEnabled, guardOpenTicks: 0,
    hitPlayer: false, unblockable: false, sustainCount: 0, hurtTicks: 9,
  }
}

const defaultEnemies = [
  { id: 'quiumba-1', kind: 'quiumba', x: 377, width: 36, height: 44, hp: 38 },
  { id: 'guardiao-1', kind: 'guardiao', x: 759, width: 52, height: 76, hp: 86 },
]

const gradeScale = [
  ['D', 0, 0, 0], ['C', 12, 1, 0], ['B', 30, 3, 1], ['A', 55, 5, 2], ['S', 90, 7, 3],
]

function combatStyle(previous) {
  return {
    score: previous?.score ?? 0, rank: previous?.rank ?? 'D', bestRank: previous?.bestRank ?? 'D',
    variety: previous?.variety ?? 0, techniques: previous?.techniques ?? 0,
    moves: [...(previous?.moves ?? [])], methods: [...(previous?.methods ?? [])],
    rewards: [...(previous?.rewards ?? [])],
  }
}

function setStyleScore(sim, amount) {
  const { style } = sim
  style.score = limit(style.score + amount, 0, 120)
  const index = gradeScale.findLastIndex(([, score, variety, techniques]) =>
    style.score >= score && style.variety >= variety && style.techniques >= techniques)
  style.rank = gradeScale[index][0]
  const best = gradeScale.findIndex(([rank]) => rank === style.bestRank)
  if (index > best) style.bestRank = style.rank
}

function awardStyle(sim, enemy, name, points, method = false, variation = '') {
  const { style } = sim
  const entry = JSON.stringify([enemy.id, name, variation])
  if (style.rewards.includes(entry)) return false
  style.rewards.push(entry)
  const acts = method ? style.methods : style.moves
  if (!acts.includes(name)) acts.push(name)
  style.variety = style.moves.length
  style.techniques = style.methods.length
  setStyleScore(sim, points)
  return true
}

export function masteryLevel(xp) {
  return xp >= 40 ? 3 : xp >= 18 ? 2 : 1
}

function initialMastery(progress) {
  return Object.fromEntries(Object.keys(WEAPONS).map((weapon) => {
    const xp = progress?.[weapon]
    return [weapon, Number.isFinite(xp) ? limit(Math.floor(xp), 0, 60) : 0]
  }))
}

function grantMastery(sim, amount) {
  const { player } = sim
  const { weapon, mastery } = player
  const previous = masteryLevel(mastery[weapon])
  mastery[weapon] = Math.min(60, mastery[weapon] + amount)
  const level = masteryLevel(mastery[weapon])
  if (level > previous) event(sim, 'mastery-level', player, { weapon, level, xp: mastery[weapon] })
}

export function createSimulation(options = {}) {
  const {
    arena: geometry = ARENA, spawnX = 128, spawnY,
    enemies = defaultEnemies, player: progress = {}, campaign = false, style,
  } = options
  const arena = { ...ARENA, ...geometry }
  const maxHp = progress.maxHp ?? 100
  const tongueUnlocked = Boolean(progress.tongueUnlocked)
  const bafoUnlocked = Boolean(progress.bafoUnlocked)
  const bafoCooldown = bafoUnlocked && Number.isFinite(progress.bafoCooldown)
    ? limit(Math.floor(progress.bafoCooldown), 0, BAFO_COOLDOWN_TICKS) : 0
  const weapon = Object.hasOwn(WEAPONS, progress.weapon) && (progress.weapon !== 'lingua' || tongueUnlocked)
    ? progress.weapon : 'foice'
  return {
    arena, campaign, cleared: false, options, style: combatStyle(style),
    tick: 0,
    player: {
      ...actor(spawnX, spawnY ?? arena.floor, 30, 54, maxHp, progress.facing ?? 1),
      hp: limit(progress.hp ?? maxHp, 0, maxHp),
      weapon, previousWeapon: weapon, combo: 0, comboTicks: 0, parryWindow: 0,
      canDoubleJump: progress.canDoubleJump ?? true, finisherTarget: null,
      tongueUnlocked, grabbedEnemyId: null, tongueHoldTicks: 0,
      bafoUnlocked, bafoCooldown,
      mastery: initialMastery(progress.mastery),
      canAirDodge: progress.canAirDodge ?? !campaign, airDodge: false, airDodgeUsed: false,
      chargeTicks: 0, chargeRatio: 0, charged: false, attackPower: 1,
      invulnerable: 0, dodgeDirection: 1, coyote: 0, jumps: 0, boostJump: false, jumpAge: 0,
      attackHits: new Set(), attackLanded: false, launchedTarget: false, counterTicks: 0,
      queuedSwapStrike: null, forcedRecovery: false, airChainSwap: false, airFloatUsed: false, airFloat: 0,
    },
    enemies: enemies.map((definition) => enemy(definition, arena.floor)),
    events: [],
    outcome: 'playing',
    hitstop: 0,
    previous: {},
    buffered: {},
  }
}

function event(sim, type, source, details = {}) {
  sim.events.push({
    type, x: source.x, y: source.y, facing: source.facing,
    id: source.id ?? 'player', ...details,
  })
}

function setState(entity, state) {
  entity.state = state
  entity.stateTick = 0
  entity.attackId = null
  entity.attackBox = null
}

function freeState(player) {
  if (player.grounded) return Math.abs(player.vx) > 0.2 ? 'run' : 'idle'
  return player.vy < 0 ? 'jump' : 'fall'
}

function releasePlayer(player) {
  setState(player, freeState(player))
}

function onGroundAction(player, state) {
  setState(player, state)
  player.vx = 0
}

function overlaps(a, b) {
  return a.x < b.x + b.width && a.x + a.width > b.x
    && a.y < b.y + b.height && a.y + a.height > b.y
}

function bodyBox(entity) {
  return { x: entity.x - entity.w / 2, y: entity.y - entity.h, width: entity.w, height: entity.h }
}

function hitBox(entity, move, fromX = entity.x) {
  const start = entity.facing === 1
    ? Math.min(fromX, entity.x) - 3
    : Math.min(fromX, entity.x) - move.reach
  return {
    x: start,
    y: entity.y + move.top,
    width: move.reach + 3 + Math.abs(entity.x - fromX),
    height: move.bottom - move.top,
  }
}

function moveActor(entity, arena) {
  const startY = entity.y
  const nextX = entity.x + entity.vx
  entity.x = limit(nextX, arena.left + entity.w / 2, arena.right - entity.w / 2)
  if (entity.x !== nextX) entity.vx = 0
  entity.y += entity.vy
  entity.grounded = false
  if (entity.vy < 0) return

  let surface = arena.floor
  for (const platform of arena.platforms) {
    const over = entity.x + entity.w / 2 > platform.x && entity.x - entity.w / 2 < platform.x + platform.width
    if (over && startY <= platform.y && entity.y >= platform.y && platform.y < surface) {
      surface = platform.y
    }
  }
  if (entity.y >= surface) {
    entity.y = surface
    entity.vy = 0
    entity.grounded = true
  }
}

function edge(sim, input, action) {
  return Boolean(input.pressed?.[action] || (input[action] && !sim.previous[action]))
}

function collectInput(sim, input) {
  const { player } = sim
  for (const action of bufferedActions) {
    if (edge(sim, input, action)) {
      if (action === 'bafo' && (!player.bafoUnlocked || player.bafoCooldown || player.grabbedEnemyId)) continue
      const move = player.state === 'attack' ? ATTACKS[player.attackId] : null
      const window = action !== 'bafo' && move && inputWindow(player.attackId, move, action)
      const wait = window ? move.startup + move.active + window[0] - 1 - player.stateTick : 0
      sim.buffered[action] = {
        ticks: Math.max(MOTION.inputTicks, wait + 1),
        up: Boolean(input.up), down: Boolean(input.down),
        forward: player.facing > 0 ? Boolean(input.right && !input.left) : Boolean(input.left && !input.right),
      }
    }
  }
  sim.previous = {
    jump: Boolean(input.jump), attack: Boolean(input.attack), dodge: Boolean(input.dodge),
    heavy: Boolean(input.heavy), guard: Boolean(input.guard), swap: Boolean(input.swap),
    bafo: Boolean(input.bafo), reset: Boolean(input.reset),
  }
}

function ageBuffer(sim) {
  for (const action of bufferedActions) {
    const queued = sim.buffered[action]
    if (!queued) continue
    queued.ticks -= 1
    if (queued.ticks <= 0) delete sim.buffered[action]
  }
}

function inWindow(tick, window) {
  return window != null && tick >= window[0] && tick <= window[1]
}

function recoveryTick(player, move) {
  return player.stateTick - move.startup - move.active + 1
}

function isGroundFree(player) {
  return player.state === 'idle' || player.state === 'run'
}

function isFree(player) {
  return isGroundFree(player) || player.state === 'jump' || player.state === 'fall'
}

function startAttack(player, id, power = 1) {
  setState(player, 'attack')
  player.attackId = id
  player.attackPower = ATTACKS[id].breath ? 1 : power * (1 + (masteryLevel(player.mastery[player.weapon]) - 1) * 0.04)
  player.charged = power > 1
  player.finisherTarget = null
  player.chargeTicks = 0
  player.chargeRatio = 0
  player.attackHits = new Set()
  player.attackLanded = false
  player.launchedTarget = false
  player.forcedRecovery = false
  player.counterTicks = 0
  if (!player.grounded && !player.airFloatUsed && ATTACKS[id].sustain) {
    player.airFloatUsed = true
    player.airFloat = 6
    player.vy = Math.min(player.vy, 2.4)
  }
}

function basicAttack(player, command) {
  if (player.weapon === 'lingua') {
    if (!player.grounded) return 'l-03'
    return player.counterTicks > 0 ? 'l-07' : 'l-01'
  }
  if (player.counterTicks > 0 && player.grounded) return player.weapon === 'foice' ? 'f-07' : 'd-05'
  if (player.weapon === 'daga') {
    if (!player.grounded) return command.down ? 'd-07' : 'd-03'
    return 'd-01'
  }
  if (!player.grounded) return command.down ? 'f-06' : 'f-05'
  return command.up ? 'f-04' : 'f-01'
}

function chainAttack(player, move, command) {
  if (!player.grounded) {
    if (move.next === 'd-07' && !command.down) return null
    return move.next
  }
  if (move.next === 'f-06') return 'f-01'
  if (move.next === 'd-07') return 'd-01'
  if (command.down) return WEAPONS[player.weapon].heavy
  if (player.weapon === 'foice' && command.up) return 'f-04'
  if (player.attackId === 'd-01' && command.forward) return 'd-04'
  return move.next
}

function beginCharge(sim) {
  const { player } = sim
  onGroundAction(player, 'charge')
  player.chargeTicks = 0
  player.chargeRatio = 0
  player.charged = false
  event(sim, 'charge', player, { weapon: player.weapon, weight: WEAPONS[player.weapon].weight })
}

function tickCharge(sim, input) {
  const { player } = sim
  const weapon = WEAPONS[player.weapon]
  if (!player.grounded || sim.buffered.dodge || sim.buffered.guard) {
    player.chargeTicks = 0
    player.chargeRatio = 0
    releasePlayer(player)
    return false
  }
  if (!input.heavy) {
    const power = player.chargeTicks < weapon.chargeMin
      ? 1 : 1.15 + (weapon.maxPower - 1.15)
        * ((player.chargeTicks - weapon.chargeMin) / (weapon.chargeMax - weapon.chargeMin))
    startAttack(player, weapon.heavy, power)
    return true
  }
  player.chargeTicks = Math.min(weapon.chargeMax, player.chargeTicks + 1)
  player.chargeRatio = player.chargeTicks / weapon.chargeMax
  if (player.chargeTicks === weapon.chargeMin) {
    event(sim, 'charge-ready', player, { weapon: player.weapon, weight: weapon.weight })
  }
  return true
}

function tryFinisher(sim, move) {
  const { player } = sim
  const box = hitBox(player, ATTACKS[move])
  const target = sim.enemies.find((enemy) => enemy.hp > 0 && overlaps(box, bodyBox(enemy))
    && (enemy.state === 'yield' || (player.weapon !== 'lingua' && enemy.grounded
      && enemy.state === 'hurt' && MINOR_FOES.has(enemy.kind) && enemy.hp <= enemy.maxHp * 0.25)))
  if (!target) return false
  startAttack(player, move)
  player.finisherTarget = target.id
  return true
}

function grabbedEnemy(sim) {
  const { grabbedEnemyId } = sim.player
  return sim.enemies.find((enemy) => enemy.id === grabbedEnemyId && enemy.state === 'grabbed')
}

function releaseTongue(sim) {
  const { player } = sim
  const enemy = grabbedEnemy(sim)
  if (enemy) {
    setState(enemy, 'hurt')
    enemy.hurtTicks = 13
    enemy.vy = 1
  }
  player.grabbedEnemyId = null
  player.tongueHoldTicks = 0
  return enemy
}

function followTongue(sim) {
  const { player, arena } = sim
  if (!player.grabbedEnemyId) return
  const enemy = grabbedEnemy(sim)
  player.tongueHoldTicks -= 1
  if (!enemy || (player.tongueHoldTicks <= 0 && !['l-05', 'l-06'].includes(player.attackId))) {
    releaseTongue(sim)
    return
  }
  enemy.x = limit(player.x + player.facing * 39, arena.left + enemy.w / 2, arena.right - enemy.w / 2)
  enemy.y = player.y - 11
  enemy.facing = -player.facing
  enemy.grounded = false
}

function captureTongue(sim, enemy) {
  const { player } = sim
  if (player.grabbedEnemyId || !MINOR_FOES.has(enemy.kind) || enemy.state === 'thrown') return false
  setState(enemy, 'grabbed')
  enemy.vx = 0
  enemy.vy = 0
  player.grabbedEnemyId = enemy.id
  player.tongueHoldTicks = TONGUE_HOLD_TICKS
  player.attackHits.add(enemy.id)
  player.attackLanded = true
  sim.hitstop = Math.max(sim.hitstop, 3)
  event(sim, 'tongue-capture', enemy, { attackId: player.attackId, targetId: enemy.id })
  if (awardStyle(sim, enemy, 'capture', 6, true)) grantMastery(sim, 2)
  followTongue(sim)
  return true
}

function throwTongue(sim) {
  const { player } = sim
  const enemy = releaseTongue(sim)
  if (!enemy) return
  setState(enemy, 'thrown')
  const damage = Math.min(enemy.hp, 12)
  enemy.throwFatal = damage === enemy.hp
  enemy.hp = Math.max(1, enemy.hp - damage)
  enemy.throwHitIds = new Set()
  enemy.vx = player.facing * 11
  enemy.vy = -6
  enemy.grounded = false
  player.attackLanded = true
  sim.hitstop = Math.max(sim.hitstop, 3)
  event(sim, 'tongue-throw', enemy, { attackId: player.attackId, targetId: enemy.id, damage })
  if (awardStyle(sim, enemy, 'throw', 8, true)) grantMastery(sim, 2)
}

function jump(sim, pursuit) {
  const player = sim.player
  const first = player.grounded || player.coyote > 0
  if (!first && (!player.canDoubleJump || player.jumps >= 2)) return false
  setState(player, 'jump')
  player.jumps = first ? 1 : 2
  player.vy = pursuit ? MOTION.launchJump : first ? MOTION.firstJump : MOTION.secondJump
  player.coyote = 0
  player.grounded = false
  player.boostJump = true
  player.jumpAge = 0
  event(sim, 'jump', player, { count: player.jumps, pursuit })
  return true
}

function swap(sim, strike) {
  const player = sim.player
  releaseTongue(sim)
  setState(player, 'swap')
  player.previousWeapon = player.weapon
  player.weapon = nextWeapon(player)
  player.queuedSwapStrike = strike
  if (strike && !player.grounded) player.airChainSwap = true
  if (!strike) player.counterTicks = 0
  event(sim, 'swap', player, { weapon: player.weapon, strike })
}

function updatePlayerState(sim, input, direction) {
  const player = sim.player
  if (player.invulnerable > 0) player.invulnerable -= 1
  if (player.counterTicks > 0) player.counterTicks -= 1
  if (player.bafoCooldown > 0) {
    player.bafoCooldown -= 1
    if (!player.bafoCooldown) event(sim, 'bafo-ready', player, { attackId: BAFO_ATTACK_ID })
  }
  if (player.comboTicks > 0) {
    player.comboTicks -= 1
    if (!player.comboTicks) player.combo = 0
  }
  player.parryWindow = 0
  if (player.state === 'charge' && tickCharge(sim, input)) return
  if (player.state === 'hurt' && player.stateTick >= MOTION.hurtDuration) releasePlayer(player)
  if (player.state === 'dodge' && (
    player.stateTick >= (player.airDodge ? 12 : DODGE_TICKS) || (player.stateTick >= MOTION.dodgeExitTick
      && (sim.buffered.jump || sim.buffered.attack || sim.buffered.heavy || sim.buffered.guard))
  )) {
    player.airDodge = false
    releasePlayer(player)
  }
  if (player.state === 'parry' && player.stateTick >= MOTION.parryDuration) releasePlayer(player)
  if (player.state === 'swap' && player.stateTick >= (player.queuedSwapStrike ? 4 : MOTION.swapDuration)) {
    releasePlayer(player)
    if (player.queuedSwapStrike) {
      const strike = player.queuedSwapStrike
      player.queuedSwapStrike = null
      startAttack(player, isAirStrike(strike) === !player.grounded ? strike : basicAttack(player, {}))
      return
    }
  }
  if (player.state === 'guard' && !input.guard && player.stateTick > MOTION.parryLastTick) releasePlayer(player)
  if (player.state === 'attack') {
    const move = ATTACKS[player.attackId]
    if (player.stateTick >= move.startup + move.active + move.recovery) releasePlayer(player)
  }

  const activeMove = player.state === 'attack' ? ATTACKS[player.attackId] : null
  const recovery = activeMove ? recoveryTick(player, activeMove) : 0
  const free = isFree(player)
  if (free && direction) player.facing = direction

  const airborneDodge = !player.grounded && player.canAirDodge && !player.airDodgeUsed
  if (sim.buffered.dodge && (player.grounded || airborneDodge)
    && (free || player.state === 'guard' || inWindow(recovery, activeMove?.dodge))) {
    delete sim.buffered.dodge
    if (airborneDodge) {
      setState(player, 'dodge')
      player.airDodge = true
      player.airDodgeUsed = true
      player.boostJump = false
      player.airFloat = 0
      player.vy = 0
    } else onGroundAction(player, 'dodge')
    player.dodgeDirection = direction || player.facing
    player.facing = player.dodgeDirection
    event(sim, 'dodge', player, { airborne: airborneDodge })
    return
  }
  if (sim.buffered.guard && isGroundFree(player)) {
    delete sim.buffered.guard
    onGroundAction(player, 'guard')
    return
  }
  const chainSwap = activeMove ? transferStrike(player, recovery) : null
  if (sim.buffered.swap && (free || chainSwap)) {
    delete sim.buffered.swap
    swap(sim, chainSwap)
    return
  }

  const pursuit = activeMove?.launch && player.launchedTarget
  const canJump = free || (inWindow(recovery, activeMove?.jump) && (!activeMove.launch || pursuit))
  if (sim.buffered.jump && canJump && jump(sim, pursuit)) delete sim.buffered.jump

  if (sim.buffered.bafo && isFree(player) && player.bafoUnlocked && !player.bafoCooldown
    && !player.grabbedEnemyId) {
    delete sim.buffered.bafo
    delete sim.buffered.attack
    delete sim.buffered.heavy
    startAttack(player, BAFO_ATTACK_ID)
    event(sim, 'bafo-start', player, { attackId: BAFO_ATTACK_ID })
    return
  }

  if (sim.buffered.heavy && (isFree(player) || inWindow(recovery, activeMove?.cancel))) {
    const command = sim.buffered.heavy
    delete sim.buffered.heavy
    delete sim.buffered.attack
    const weapon = WEAPONS[player.weapon]
    const captive = grabbedEnemy(sim)
    if (captive) {
      const finish = command.down && captive.hp <= captive.maxHp * 0.35
      startAttack(player, finish ? 'l-06' : 'l-05')
      if (finish) player.finisherTarget = captive.id
      return
    }
    if (command.down && player.grounded && tryFinisher(sim, weapon.finish)) return
    if (player.grounded && input.heavy) beginCharge(sim)
    else startAttack(player, player.grounded ? weapon.heavy : weapon.airHeavy)
    return
  }
  const command = sim.buffered.attack
  const parryFollowup = player.state === 'parry' && player.stateTick >= MOTION.parryCancelTick
  if (command && (isFree(player) || parryFollowup)) {
    delete sim.buffered.attack
    startAttack(player, basicAttack(player, command))
  } else if (command && activeMove?.next && inWindow(recovery, activeMove.cancel)) {
    const next = chainAttack(player, activeMove, command)
    if (next) {
      delete sim.buffered.attack
      startAttack(player, next)
    }
  }
}

function movePlayer(sim, input, direction) {
  const player = sim.player
  const grounded = player.grounded
  const move = player.state === 'attack' ? ATTACKS[player.attackId] : null
  if (player.state === 'dodge') {
    const speed = player.airDodge ? 8.5 - player.stateTick * 0.45
      : player.stateTick <= 8 ? 7.8 : Math.max(1.2, 7.8 - (player.stateTick - 8) * 0.87)
    player.vx = speed * player.dodgeDirection
  } else if (move?.advance && player.stateTick < move.startup + move.active && grounded
    && (!move.advanceOnContact || player.stateTick >= move.startup)) {
    player.vx = move.advance * player.facing
  } else if (isFree(player) || (!grounded && player.state !== 'hurt' && !move?.dive)) {
    const max = isFree(player) ? MOTION.speed : MOTION.speed * 0.7
    const reversing = direction && player.vx * direction < 0
    const acceleration = grounded
      ? direction ? (reversing ? MOTION.reverseAcceleration : MOTION.groundAcceleration) : MOTION.groundBrake
      : direction ? MOTION.airAcceleration : MOTION.airBrake
    player.vx = approach(player.vx, direction * max, acceleration)
  } else {
    player.vx = approach(player.vx, 0, player.state === 'hurt' ? 0.35 : 1.8)
  }

  if (move?.dive && player.stateTick >= move.startup
    && player.stateTick < move.startup + move.active && !grounded) {
    player.airFloat = 0
    player.vy = Math.max(player.vy, 9)
    player.vx = player.facing * 3.8
  }
  player.jumpAge += 1
  if (player.boostJump && player.jumpAge >= MOTION.shortJumpMinTicks && !input.jump
    && player.vy < MOTION.shortJumpLimit) {
    player.vy = MOTION.shortJumpLimit
    player.boostJump = false
  }
  const freshGravity = player.vy < 0 ? MOTION.gravity : MOTION.fallGravity
  const gravity = player.airFloat > 0 ? freshGravity * 0.48 : freshGravity
  if (player.airFloat > 0) player.airFloat -= 1
  if (player.state === 'dodge' && player.airDodge && player.stateTick < 6) player.vy = 0
  else player.vy = Math.min(player.vy + gravity, MOTION.maxFall)
  const landingSpeed = player.vy
  moveActor(player, sim.arena)
  if (player.grounded) {
    player.coyote = MOTION.coyoteTicks
    player.jumps = 0
    player.boostJump = false
    player.airChainSwap = false
    player.airDodgeUsed = false
    player.airFloatUsed = false
    player.airFloat = 0
    if (!grounded) event(sim, 'land', player, { speed: landingSpeed, attackId: player.attackId })
  } else if (!grounded) {
    player.coyote = Math.max(0, player.coyote - 1)
  }
  if (isFree(player)) {
    const next = freeState(player)
    if (player.state !== next) setState(player, next)
  }
  if (player.state === 'guard' && inWindow(player.stateTick, [MOTION.parryFirstTick, MOTION.parryLastTick])) {
    player.parryWindow = MOTION.parryLastTick - player.stateTick + 1
  }
  if (player.state === 'dodge' && inWindow(player.stateTick, [MOTION.dodgeFirstProtectedTick, MOTION.dodgeLastProtectedTick])) {
    player.invulnerable = Math.max(player.invulnerable, 1)
  }
}

function enemyMove(enemy, player) {
  if (enemy.kind === 'quiumba') return 'q-lunge'
  if (enemy.kind === 'sombra') return 'shadow-rush'
  if (enemy.kind === 'golem') return enemy.pattern % 2 ? 'golem-check' : 'golem-slam'
  if (enemy.kind === 'demonio') {
    if (enemy.phase === 2 && enemy.dodgeReads >= 2) return 'demon-sweep'
    if (enemy.phase === 2 && player && enemy.pattern % 3 === 2
      && Math.abs(player.x - enemy.x) > 103) return 'demon-pounce'
    const sequence = enemy.phase === 1 ? ['demon-lash', 'demon-pounce', 'demon-sweep']
      : ['demon-sweep', 'demon-pounce', 'demon-lash', 'demon-pounce']
    return sequence[enemy.pattern % sequence.length]
  }
  const sequence = enemy.phase === 1
    ? ['boss-sweep', 'boss-charge', 'boss-fissure']
    : ['boss-fissure', 'boss-charge', 'boss-sweep', 'boss-sweep']
  return sequence[enemy.pattern % sequence.length]
}

function warningTicks(enemy, move) {
  return move.warning - (enemy.phase === 2 ? 4 : 0)
}

function beginEnemyAttack(sim, enemy, id) {
  setState(enemy, 'telegraph')
  enemy.attackId = id
  enemy.unblockable = Boolean(ENEMY_MOVES[id].unblockable)
  enemy.hitPlayer = false
  enemy.vx = 0
  enemy.pattern += 1
  if (id === 'demon-sweep') enemy.dodgeReads = 0
  event(sim, 'telegraph', enemy, { attackId: id, unblockable: enemy.unblockable })
}

function keepEnemyAttack(enemy, state) {
  const id = enemy.attackId
  setState(enemy, state)
  enemy.attackId = id
}

function resolveThrown(sim, projectile) {
  for (const target of sim.enemies) {
    if (target === projectile || !target.hp || !MINOR_FOES.has(target.kind) ||
      ['grabbed', 'thrown', 'yield'].includes(target.state) || projectile.throwHitIds.has(target.id)
      || !overlaps(bodyBox(projectile), bodyBox(target))) continue
    projectile.throwHitIds.add(target.id)
    const damage = Math.min(target.hp, 8)
    target.hp -= damage
    event(sim, 'hit', target, { attackId: 'l-05', damage, weight: 'heavy', reaction: 'throw' })
    if (!target.hp) {
      setState(target, 'dead')
      event(sim, 'defeat', target)
    } else {
      setState(target, 'hurt')
      target.hurtTicks = 14
      target.vx = projectile.vx * 0.35
    }
  }
  if (projectile.grounded || projectile.stateTick >= 28) {
    if (projectile.throwFatal) {
      projectile.hp = 0
      setState(projectile, 'dead')
      event(sim, 'defeat', projectile)
    } else {
      setState(projectile, 'hurt')
      projectile.hurtTicks = 16
    }
    projectile.throwHitIds = null
  }
}

function updateEnemy(sim, enemy, guardiaoAwake) {
  if (['dead', 'yield', 'grabbed'].includes(enemy.state)) return
  const previousX = enemy.x
  const { player } = sim
  enemy.stateTick += 1
  enemy.cooldown = Math.max(0, enemy.cooldown - 1)
  enemy.guardOpenTicks = Math.max(0, enemy.guardOpenTicks - 1)
  if (enemy.state === 'thrown') {
    enemy.vy = Math.min(enemy.vy + MOTION.gravity, MOTION.maxFall)
    moveActor(enemy, sim.arena)
    resolveThrown(sim, enemy)
    return
  }
  const move = ENEMY_MOVES[enemy.attackId]
  if (enemy.state === 'telegraph' && enemy.stateTick >= warningTicks(enemy, move)) {
    keepEnemyAttack(enemy, 'attack')
    event(sim, 'swing', enemy, { attackId: enemy.attackId })
  } else if (enemy.state === 'attack' && enemy.stateTick >= move.active) {
    keepEnemyAttack(enemy, 'recover')
  } else if (enemy.state === 'recover' && enemy.stateTick >= move.recovery) {
    setState(enemy, 'idle')
    enemy.cooldown = enemy.phase === 2 ? 9 : 14
  } else if (enemy.state === 'hurt' && enemy.stateTick >= enemy.hurtTicks) {
    setState(enemy, enemy.grounded ? 'idle' : 'airborne')
    enemy.cooldown = Math.max(enemy.cooldown, 9)
  }

  switch (enemy.state) {
    case 'idle':
    case 'walk': {
      const dx = player.x - enemy.x
      const candidate = enemyMove(enemy, player)
      const next = ENEMY_MOVES[candidate]
      const awake = enemy.kind !== 'guardiao' || guardiaoAwake
      const canReach = Math.abs(dx) < next.reach
        + (candidate === 'boss-charge' || candidate === 'demon-pounce' ? 42 : 6)
      const nearHeight = Math.abs(player.y - enemy.y) < 50
      enemy.facing = Math.sign(dx) || enemy.facing
      if (awake && canReach && nearHeight && enemy.cooldown === 0) {
        beginEnemyAttack(sim, enemy, candidate)
      } else if (awake && !canReach) {
        if (enemy.state !== 'walk') setState(enemy, 'walk')
        const pace = { quiumba: 2.25, sombra: 2.9, golem: 1.25, demonio: 1.95 }
        const speed = pace[enemy.kind] ?? (enemy.phase === 2 ? 2.45 : 1.8)
        enemy.vx = speed * enemy.facing
      } else {
        if (enemy.state !== 'idle') setState(enemy, 'idle')
        enemy.vx = 0
      }
      break
    }
    case 'attack':
      enemy.vx = move.speed * enemy.facing
      break
    case 'hurt':
    case 'airborne':
      enemy.vx = approach(enemy.vx, 0, 0.32)
      break
    default:
      enemy.vx = 0
  }

  enemy.vy = Math.min(enemy.vy + MOTION.gravity, MOTION.maxFall)
  moveActor(enemy, sim.arena)
  if (enemy.grounded) {
    enemy.sustainCount = 0
    if (enemy.state === 'airborne') {
      setState(enemy, 'recover')
      enemy.attackId = enemyMove(enemy)
    }
  }
  enemy.attackBox = enemy.state === 'attack' || enemy.state === 'telegraph'
    ? hitBox(enemy, ENEMY_MOVES[enemy.attackId], previousX)
    : null
}

function openGuard(sim, enemy, duration, source, attackId) {
  enemy.guardOpenTicks = duration
  setState(enemy, 'hurt')
  enemy.hurtTicks = 18
  enemy.vx = 0
  event(sim, 'guard-break', enemy, { source, attackId, duration })
  awardStyle(sim, enemy, 'guard-break', 9, true)
}

function resolveGuard(sim, enemy) {
  const { player } = sim
  player.attackHits.add(enemy.id)
  if (!enemy.guardEnabled || enemy.guardOpenTicks > 0) return false
  if (player.attackId === WEAPONS[player.weapon].heavy) {
    openGuard(sim, enemy, player.charged ? 86 : 54, 'heavy', player.attackId)
    return false
  }
  sim.hitstop = Math.max(sim.hitstop, 2)
  event(sim, 'guard-clash', enemy, { attackId: player.attackId })
  return true
}

function damageEnemy(sim, enemy, move) {
  const { player } = sim
  if (enemy.state === 'yield' && !move.finisher) return
  if (move.capture && captureTongue(sim, enemy)) return
  const guardWasClosed = enemy.guardEnabled && enemy.guardOpenTicks === 0
  if (resolveGuard(sim, enemy)) return
  player.attackLanded = true
  player.combo += 1
  player.comboTicks = 72
  const weight = move.weight ?? 'light'
  const braced = (enemy.kind === 'guardiao' || enemy.kind === 'demonio'
    || (enemy.kind === 'golem' && !enemy.guardOpenTicks))
    && (enemy.state === 'telegraph' || enemy.state === 'attack')
  const absorbed = braced && weight !== 'heavy' && !move.counter
  const damage = move.finisher ? enemy.hp
    : Math.max(1, Math.round(move.damage * player.attackPower * (absorbed ? 0.45 : 1)))
  enemy.hp = Math.max(0, enemy.hp - damage)
  const launched = enemy.hp > 0 && MINOR_FOES.has(enemy.kind) && move.launch && enemy.grounded
  if (launched) player.launchedTarget = true
  const reaction = launched ? 'launch' : move.finisher ? 'finish' : move.dive ? 'slam'
    : move.counter ? 'counter' : move.breath ? 'breath' : weight
  const pause = move.finisher || move.counter || player.charged ? 4 : weight === 'heavy' ? 3 : 2
  sim.hitstop = Math.max(sim.hitstop, pause)
  if (move.breath) awardStyle(sim, enemy, 'bafo', 6, true)
  else if (awardStyle(sim, enemy, player.attackId, 4)) grantMastery(sim, 2)
  if (!player.grounded || move.dive) awardStyle(sim, enemy, 'aerial', 5, true)
  if (player.charged && awardStyle(sim, enemy, 'charged', 7, true)) grantMastery(sim, 2)
  if (move.counter && awardStyle(sim, enemy, 'counter', 7, true)) grantMastery(sim, 2)
  if (move.finisher) {
    if (awardStyle(sim, enemy, 'finisher', 8, true)) grantMastery(sim, 2)
    event(sim, 'finisher', enemy, { attackId: player.attackId })
    if (player.attackId === 'l-06' && enemy.id === player.grabbedEnemyId) {
      releaseTongue(sim)
      event(sim, 'tongue-finish', enemy, { attackId: player.attackId, targetId: enemy.id })
    }
  }
  event(sim, 'hit', enemy, {
    attackId: player.attackId, damage, combo: player.combo, weight, charged: player.charged, absorbed,
    launched: Boolean(launched), reaction,
  })
  if (!enemy.hp) {
    if (enemy.kind === 'demonio' && !move.finisher) {
      enemy.hp = 1
      setState(enemy, 'yield')
      enemy.vx = 0
      enemy.vy = 0
      event(sim, 'demon-yield', enemy)
      return
    }
    if (enemy.id === player.grabbedEnemyId) releaseTongue(sim)
    setState(enemy, 'dead')
    event(sim, 'defeat', enemy)
    if (enemy.kind === 'demonio' && !player.tongueUnlocked) {
      player.tongueUnlocked = true
      player.previousWeapon = player.weapon
      player.weapon = 'lingua'
      event(sim, 'tongue-acquired', player, { targetId: enemy.id, weapon: player.weapon })
    }
    return
  }
  if (enemy.state === 'grabbed' || enemy.state === 'thrown') return
  if (enemy.kind === 'guardiao' || enemy.kind === 'demonio') {
    if (enemy.phase === 1 && enemy.hp * 2 <= enemy.maxHp) {
      enemy.phase = 2
      enemy.pattern = 0
      if (enemy.kind === 'guardiao') enemy.guardEnabled = true
      event(sim, 'phase', enemy, { phase: 2 })
    }
    if ((move.counter || (player.charged && weight === 'heavy'))
      && enemy.state !== 'attack' && enemy.state !== 'telegraph') {
      setState(enemy, 'hurt')
      enemy.hurtTicks = 14
    }
    return
  }
  if (move.breath && !MINOR_FOES.has(enemy.kind)) return
  if (enemy.kind === 'golem' && weight !== 'heavy' && !player.charged && !move.counter
    && (enemy.state === 'telegraph' || enemy.state === 'attack')) return
  setState(enemy, 'hurt')
  enemy.hurtTicks = guardWasClosed ? 18 : launched || move.dive || move.counter
    ? 13 : 7 + Math.floor(move.recoil * player.attackPower)
  enemy.vx = player.facing * move.recoil * Math.min(player.attackPower, 1.3)
  if (launched) {
    enemy.vy = -9.6
    enemy.grounded = false
    enemy.sustainCount = 0
  } else if (!enemy.grounded && move.sustain && enemy.sustainCount < 2) {
    enemy.vy = -3.8
    enemy.sustainCount += 1
  } else if (!enemy.grounded && (move.dive || enemy.sustainCount >= 2)) {
    enemy.vy = Math.max(enemy.vy, 4)
  }
}

function inBafoCone(player, enemy, move) {
  const front = (enemy.x - player.x) * player.facing + enemy.w / 2
  if (front < 8) return false
  const expansion = limit(front / move.reach, 0, 1)
  const middle = player.y - 33 + (player.grounded ? 0 : expansion * 12)
  const halfHeight = 7 + expansion * 15
  return enemy.y > middle - halfHeight && enemy.y - enemy.h < middle + halfHeight
}

function resolvePlayerAttack(sim, previousX, landed) {
  const { player } = sim
  if (player.state !== 'attack') return
  const move = ATTACKS[player.attackId]
  const active = player.stateTick >= move.startup && player.stateTick < move.startup + move.active
  const diveContact = move.dive && landed && player.stateTick < move.startup + move.active
  player.attackBox = null
  if ((active || diveContact) && !player.forcedRecovery) {
    if (player.stateTick === move.startup || (diveContact && player.stateTick < move.startup)) {
      event(sim, 'swing', player, { attackId: player.attackId, weight: move.weight ?? 'light', charged: player.charged })
      if (move.breath) {
        player.bafoCooldown = BAFO_COOLDOWN_TICKS
        event(sim, 'bafo-fired', player, { attackId: player.attackId, cooldown: player.bafoCooldown })
      }
    }
    player.attackBox = hitBox(player, move, previousX)
    if (move.throw) {
      if (player.stateTick === move.startup) throwTongue(sim)
      return
    }
    for (const enemy of sim.enemies) {
      if (move.finisher && enemy.id !== player.finisherTarget) continue
      const capturedFinisher = move.finisher && player.grabbedEnemyId === enemy.id
      if (enemy.hp && !player.attackHits.has(enemy.id)
        && (capturedFinisher || overlaps(player.attackBox, bodyBox(enemy)))
        && (!move.breath || inBafoCone(player, enemy, move))) {
        damageEnemy(sim, enemy, move)
      }
    }
  }
  if (diveContact) {
    player.stateTick = move.startup + move.active - 1
    player.forcedRecovery = true
  }
}

function damagePlayer(sim, enemy, move) {
  const { player } = sim
  const front = Math.sign(enemy.x - player.x) === player.facing
  const canGuard = player.state === 'guard' && front && !move.unblockable
  if (canGuard && player.parryWindow) {
    onGroundAction(player, 'parry')
    player.parryWindow = 0
    player.counterTicks = MOTION.parryCounterTicks
    const attackId = enemy.attackId
    keepEnemyAttack(enemy, 'recover')
    if (enemy.guardEnabled) openGuard(sim, enemy, 78, 'parry', attackId)
    sim.hitstop = Math.max(sim.hitstop, 4)
    awardStyle(sim, enemy, 'parry', 10, true, attackId)
    event(sim, 'parry', player, { attackerId: enemy.id, attackId })
    return
  }
  if (canGuard) {
    player.hp = Math.max(1, player.hp - Math.max(1, Math.floor(move.damage * 0.22)))
    player.vx = enemy.facing * 2.6
    player.invulnerable = 10
    setStyleScore(sim, -2)
    event(sim, 'guard', player, { attackerId: enemy.id })
    return
  }
  player.hp = Math.max(0, player.hp - move.damage)
  releaseTongue(sim)
  player.attackHits.clear()
  player.counterTicks = 0
  player.queuedSwapStrike = null
  player.airFloat = 0
  player.boostJump = false
  player.airDodge = false
  player.chargeTicks = 0
  player.chargeRatio = 0
  player.charged = false
  setState(player, player.hp ? 'hurt' : 'dead')
  player.vx = enemy.facing * 4.8
  player.vy = -4
  player.invulnerable = MOTION.hurtProtection
  player.combo = 0
  player.comboTicks = 0
  setStyleScore(sim, -8)
  event(sim, 'hurt', player, { attackerId: enemy.id, damage: move.damage })
}

function resolveEnemyAttacks(sim) {
  for (const enemy of sim.enemies) {
    if (!sim.player.hp) break
    if (enemy.state === 'attack' && enemy.attackBox && !enemy.hitPlayer
      && overlaps(enemy.attackBox, bodyBox(sim.player))) {
      const move = ENEMY_MOVES[enemy.attackId]
      const dodging = sim.player.state === 'dodge' && inWindow(sim.player.stateTick,
        [MOTION.dodgeFirstProtectedTick, MOTION.dodgeLastProtectedTick])
      if (dodging && !move.unblockable) {
        enemy.hitPlayer = true
        if (enemy.kind === 'demonio') enemy.dodgeReads = Math.min(2, enemy.dodgeReads + 1)
        const perfect = sim.player.stateTick <= MOTION.dodgeLastPerfectTick
        if (perfect) {
          awardStyle(sim, enemy, 'perfect-dodge', 11, true, enemy.attackId)
          sim.hitstop = Math.max(sim.hitstop, 2)
        }
        event(sim, 'evade', sim.player, { attackerId: enemy.id, attackId: enemy.attackId, perfect })
        if (perfect) event(sim, 'perfect-dodge', sim.player, { attackerId: enemy.id, attackId: enemy.attackId })
        continue
      }
      if (sim.player.invulnerable > (dodging && move.unblockable ? 1 : 0)) continue
      enemy.hitPlayer = true
      damagePlayer(sim, enemy, move)
    }
  }
}

// The caller retains sim and supplies held booleans or optional one-step pressed edges.
// events belongs to this call and should be consumed before the next step.
export function step(sim, input = {}) {
  sim.events = []
  if (edge(sim, input, 'reset')) {
    Object.assign(sim, createSimulation(sim.options))
    sim.previous.reset = Boolean(input.reset)
    event(sim, 'reset', sim.player)
    return sim
  }
  collectInput(sim, input)
  if (sim.outcome !== 'playing') return sim
  sim.tick += 1
  if (sim.hitstop > 0) {
    sim.hitstop -= 1
    return sim
  }

  const { player } = sim
  const previousX = player.x
  const wasGrounded = player.grounded
  const direction = Number(Boolean(input.right)) - Number(Boolean(input.left))
  player.stateTick += 1
  updatePlayerState(sim, input, direction)
  movePlayer(sim, input, direction)
  followTongue(sim)
  const guardiaoAwake = sim.enemies.every(enemy =>
    enemy.kind !== 'quiumba' || enemy.hp === 0) || player.x >= sim.arena.width * 0.7
  for (const enemy of sim.enemies) updateEnemy(sim, enemy, guardiaoAwake)
  resolveEnemyAttacks(sim)
  if (player.hp) resolvePlayerAttack(sim, previousX, !wasGrounded && player.grounded)
  ageBuffer(sim)

  if (!player.hp) {
    sim.outcome = 'lost'
    event(sim, 'loss', player)
  } else if (!sim.cleared && sim.enemies.every(enemy => enemy.hp === 0)) {
    sim.cleared = true
    if (!sim.campaign) sim.outcome = 'won'
    event(sim, 'victory', player)
  }
  return sim
}
