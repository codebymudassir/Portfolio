import * as THREE from 'three'

function roundedPanel(width, height, radius) {
  const x = width / 2
  const y = height / 2
  const shape = new THREE.Shape()
  shape.absarc(x - radius, y - radius, radius, 0, Math.PI / 2)
  shape.absarc(radius - x, y - radius, radius, Math.PI / 2, Math.PI)
  shape.absarc(radius - x, radius - y, radius, Math.PI, 1.5 * Math.PI)
  shape.absarc(x - radius, radius - y, radius, 1.5 * Math.PI, 2 * Math.PI)
  return shape
}

function makeFrame(image) {
  const group = new THREE.Group()
  const rim = new THREE.ExtrudeGeometry(roundedPanel(3.1, 4.1, 0.21), {
    depth: 0.08, bevelThickness: 0.045, bevelSize: 0.045, bevelSegments: 4,
  })
  const frame = new THREE.Mesh(rim, new THREE.MeshPhongMaterial({
    color: 0x29282a, specular: 0xffddbc, shininess: 35,
  }))
  frame.position.z = -0.14
  group.add(frame)

  const face = new THREE.ShapeGeometry(roundedPanel(3, 4, 0.17))
  const { position, uv } = face.attributes
  for (let i = 0; i < position.count; i++) {
    uv.setXY(i, position.getX(i) / 3 + 0.5, position.getY(i) / 4 + 0.5)
  }
  const photo = new THREE.Texture(image)
  photo.colorSpace = THREE.SRGBColorSpace
  photo.needsUpdate = true
  group.add(new THREE.Mesh(face, new THREE.MeshBasicMaterial({ map: photo })))
  return group
}

// Concentric copper wires and moving satellites share one tilted orbital plane.
function makeOrbit() {
  const orbit = new THREE.Group()
  const points = []
  for (let i = 0; i < 16; i++) {
    const radius = 2.19 + i * 0.035
    const wire = new THREE.Mesh(
      new THREE.TorusGeometry(radius, i === 5 ? 0.009 : 0.003, 4, 160),
      new THREE.MeshBasicMaterial({
        color: i === 5 ? 0xffb96b : 0xff7421,
        transparent: true, opacity: i === 5 ? 1 : 0.6 - i * 0.032, depthWrite: false,
      })
    )
    wire.rotation.x = i * 0.009
    orbit.add(wire)
    if (i % 5 === 0) {
      const satellite = new THREE.Mesh(
        new THREE.SphereGeometry(i === 10 ? 0.115 : 0.062, 24, 16),
        new THREE.MeshPhongMaterial({ color: 0xff8436, specular: 0xffffdd, shininess: 14 })
      )
      wire.add(satellite)
      points.push({ satellite, radius })
    }
  }
  return { orbit, points }
}

export function mountPortrait(host, image) {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true })
  if (!context) return
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
  canvas.setAttribute('aria-hidden', 'true')
  host.append(canvas)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30)
  camera.position.z = 10
  const frame = makeFrame(image)
  const { orbit, points } = makeOrbit()
  const key = new THREE.DirectionalLight(0xfff4de, 3.6)
  const rim = new THREE.DirectionalLight(0xff813d, 5)
  key.position.set(-3, 5, 3)
  rim.position.set(4, 1, -1)
  scene.add(frame, orbit, key, rim, new THREE.HemisphereLight(0xffe1c9, 0x5c5166, 1.3))

  const pointer = new THREE.Vector2()
  const tilt = new THREE.Vector2()
  const coarse = matchMedia('(pointer: coarse)').matches
  const move = e => pointer.set(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5)
  let animation, previous = 0, progress = 0
  let visible = false
  const scroll = () => {
    const rect = host.getBoundingClientRect()
    progress = THREE.MathUtils.clamp((-rect.top + Math.min(rect.height * 0.16, 90)) / rect.height, 0, 1)
  }
  const resize = new ResizeObserver(() => {
    renderer.setSize(host.clientWidth, host.clientWidth, false)
    scroll()
  })
  resize.observe(host)

  function render(now) {
    animation = requestAnimationFrame(render)
    if (now - previous < (coarse ? 33 : 16)) return
    previous = now
    const time = now * 0.001
    tilt.lerp(pointer, 0.075)
    frame.rotation.set(0.04 + tilt.y * 0.26 - progress * 0.46,
      -0.26 + tilt.x * 0.48 + progress * 1.34, -0.066 + progress * 0.18)
    frame.position.y = Math.sin(time * 0.9) * 0.042 - progress * 0.5
    orbit.rotation.set(-1.33 + 0.05 * Math.sin(time * 0.7) + progress * 0.36,
      tilt.x * 0.2, 0.36 - progress * 1.16 + tilt.y * 0.16, 'ZXY')
    orbit.position.y = -0.12
    points.forEach(({ satellite, radius }, i) => {
      const angle = time * (0.15 + i * 0.025) + i * 1.57 + progress * 3
      satellite.position.set(radius * Math.cos(angle), radius * Math.sin(angle), 0)
    })
    renderer.render(scene, camera)
    if (!host.classList.contains('rendered')) host.classList.add('rendered')
  }

  function updateVisibility() {
    cancelAnimationFrame(animation)
    if (visible && !document.hidden && !context.isContextLost()) animation = requestAnimationFrame(render)
  }
  function onLoss() {
    cancelAnimationFrame(animation)
    host.classList.remove('rendered')
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    updateVisibility()
  })
  observer.observe(host)
  document.addEventListener('visibilitychange', updateVisibility)
  canvas.addEventListener('webglcontextlost', onLoss)
  canvas.addEventListener('webglcontextrestored', updateVisibility)
  if (!coarse) window.addEventListener('pointermove', move)
  window.addEventListener('scroll', scroll, { passive: true })

  return () => {
    onLoss()
    observer.disconnect()
    resize.disconnect()
    document.removeEventListener('visibilitychange', updateVisibility)
    canvas.removeEventListener('webglcontextlost', onLoss)
    canvas.removeEventListener('webglcontextrestored', updateVisibility)
    window.removeEventListener('pointermove', move)
    window.removeEventListener('scroll', scroll)
    scene.traverse(obj => {
      obj.geometry?.dispose()
      obj.material?.map?.dispose()
      obj.material?.dispose()
    })
    renderer.dispose()
    canvas.remove()
  }
}
