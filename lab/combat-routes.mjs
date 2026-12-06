// Routes expressed in recovery ticks. A blocked or missed hit never enables a weapon link.
const transfer = {
  'f-01': { window: [3, 9], to: 'd-04' },
  'f-02': { window: [3, 9], to: 'd-04' },
  'f-04': { window: [3, 9], to: 'd-04' },
  'f-05': { window: [3, 9], to: 'd-03' },
  'd-01': { window: [2, 7], to: 'f-01' },
  'd-02': { window: [3, 8], to: 'f-04' },
  'd-03': { window: [2, 7], to: 'f-05' },
  'd-04': { window: [3, 8], to: 'f-01' },
  'l-01': { window: [3, 8], to: 'f-01' },
  'l-02': { window: [4, 9], to: 'f-04' },
  'l-03': { window: [3, 8], to: 'f-05' },
}

export function nextWeapon(player) {
  if (player.weapon === 'foice') return 'daga'
  return player.weapon === 'daga' && player.tongueUnlocked ? 'lingua' : 'foice'
}

export function isAirStrike(strike) {
  return strike === 'd-03' || strike === 'f-05' || strike === 'l-03'
}

export function transferStrike(player, recovery) {
  if (!player.attackLanded || (!player.grounded && player.airChainSwap)) return null
  const route = transfer[player.attackId]
  if (!route || recovery < route.window[0] || recovery > route.window[1]) return null
  if (isAirStrike(route.to) !== !player.grounded) return null
  if (nextWeapon(player) === 'lingua') return player.grounded ? 'l-01' : 'l-03'
  return route.to
}

export function inputWindow(attackId, move, action) {
  if (action === 'swap') return transfer[attackId]?.window
  if (action === 'dodge') return move.dodge
  if (action === 'jump') return move.jump
  return action === 'heavy' || move.next ? move.cancel : null
}
