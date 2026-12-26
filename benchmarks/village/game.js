import { draw } from './visuals.js'

const keys = new Set()
const state = { z: 12, angle: 0, time: 0 }
addEventListener('keydown', e => keys.add(e.code))
addEventListener('keyup', e => keys.delete(e.code))
addEventListener('blur', () => keys.clear())

function tick(dt) {
  if (keys.has('KeyR')) Object.assign(state, { z: 12, angle: 0, time: 0 })
  state.z = Math.max(-6, Math.min(12, state.z + 4 * dt * (keys.has('KeyS') - keys.has('KeyW'))))
  state.angle += dt * (keys.has('ArrowRight') - keys.has('ArrowLeft'))
  state.time += dt
  document.querySelector('output').textContent = state.z <= -6
    ? 'Welcome to Brookvale!   ·   R to restart'
    : 'Reach the inn   ·   W / S walk   ·   ← / → look'
  draw(state)
  return { ...state }
}

tick(0)
if (location.search === '?capture') {
  window.tick = tick
} else {
  let previous = performance.now()
  function frame(now) {
    tick(Math.min((now - previous) / 1000, 0.1))
    previous = now
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}
