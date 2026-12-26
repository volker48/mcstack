import * as T from './node_modules/three/build/three.module.js'

const scene = new T.Scene()
scene.background = new T.Color(0x69caff)
const renderer = new T.WebGLRenderer({ antialias: true })
document.body.append(renderer.domElement)
const camera = new T.PerspectiveCamera(68, innerWidth / innerHeight, 0.05, 150)
function resize() {
  renderer.setSize(innerWidth, innerHeight)
  camera.aspect = innerWidth / innerHeight
  camera.updateProjectionMatrix()
}
resize()
addEventListener('resize', resize)
scene.add(new T.AmbientLight(0xffffff, 1.7))
const sun = new T.DirectionalLight(0xffedcd, 2)
sun.position.set(5, 8, 6)
scene.add(sun)

function mesh(geometry, color, x, y, z) {
  const m = new T.Mesh(geometry, new T.MeshLambertMaterial({ color, side: T.DoubleSide }))
  m.position.set(x, y, z)
  scene.add(m)
  return m
}
function box(x, y, z, w, h, d, color) {
  return mesh(new T.BoxGeometry(w, h, d), color, x, y, z)
}

for (const sign of [-1, 1]) {
  box(0, -0.5, sign * 29, 100, 1, 50, 0x83c54c)
  box(0, 0.01, sign * 10, 3, 0.02, 12, 0xd3ac75)
  box(sign * 1.5, 0.85, 0, 0.15, 0.15, 8, 0x885234)
  for (let z = -4; z <= 4; z += 2) box(sign * 1.5, 0.5, z, 0.2, 1, 0.2, 0x714127)
}
box(0, -0.08, 0, 3.2, 0.2, 8, 0xb78351)
const river = box(0, -0.36, 0, 100, 0.1, 8, 0x138bff)
function house(x, z) {
  const wood = 0x613523
  box(x, 1.5, z, 5, 3, 4, 0xfce3b1)
  for (const side of [-1, 1]) {
    box(x + side * 1.37, 3.7, z, 3.3, 0.25, 4.8, 0x923722).rotation.z = -side * 0.54
    box(x + side * 2.35, 1.5, z + 2, 0.2, 3, 0.2, wood)
    box(x + side * 1.5, 1.6, z + 2, 1, 1, 0.15, 0xffb750)
    box(x + side * 1.5, 1.6, z + 2.1, 0.08, 1, 0.1, wood)
    box(x + side * 1.5, 1.6, z + 2.1, 1, 0.08, 0.1, wood)
  }
  box(x, 2.85, z + 2, 5, 0.22, 0.25, wood)
  box(x, 1, z + 2, 1.1, 2, 0.2, wood)
  box(x + 1.6, 3.8, z, 0.6, 2, 0.6, 0x794432)
  const gable = new T.Shape()
  gable.moveTo(-2.5, 0)
  gable.lineTo(0, 1.5)
  gable.lineTo(2.5, 0)
  mesh(new T.ExtrudeGeometry(gable, { depth: 4, bevelEnabled: false }), 0xfce3b1, x, 3, z - 2)
}
house(0, -12)
house(-8, -9)
house(9, -12)
for (let i = 0; i < 48; i++) {
  const x = (i % 2 ? -1 : 1) * (4 + (i * 13 % 29))
  const z = i < 10 ? 5 + i : -5 - (i * 7 % 31)
  box(x, 1, z, 0.33, 2, 0.33, 0x78472a)
  mesh(new T.CircleGeometry(1.65, 7), 0x238343, x, 3, z)
}
export function draw({ z, angle, time }) {
  river.material.color.setHSL(0.56, 1, 0.5 + 0.05 * Math.sin(time * 5))
  camera.position.set(0, 1.7, Math.round(z * 5) / 5)
  camera.rotation.y = -angle
  renderer.render(scene, camera)
}
