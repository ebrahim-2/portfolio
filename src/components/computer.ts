import { display } from './Display'
import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

export function computer(
  parent: HTMLDivElement,
  toggle: () => void,
  terminal: () => void,
) {
  const renderer = new T.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  })
  const size = Math.min(
    navigator.hardwareConcurrency <= 4 ? 700 : 1100,
    Math.ceil(parent.clientWidth * Math.max(1.5, devicePixelRatio)),
  )
  renderer.setSize(size, Math.round(size * 0.9), false)
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-3.15, 3.15, 2.835, -2.835, 0.1, 50)
  camera.position.set(0, 0, 14)
  const group = new T.Group()
  scene.add(group, new T.HemisphereLight(0xfafaff, 0x928177, 1.48))
  const key = new T.DirectionalLight(0xfff7ef, 2.45)
  key.position.set(-4, 7, 5)
  scene.add(key)
  const rim = new T.DirectionalLight(0xffe6ce, 1.8)
  rim.position.set(4, 3, -4)
  scene.add(rim)
  const shell = 0xf3ecdf,
    trim = 0xc5bcae,
    ink = 0x292a29,
    red = 0xff5224
  function box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    color: number,
    r = 0.025,
  ) {
    const mesh = new T.Mesh(
      new RoundedBoxGeometry(w, h, d, 2, r),
      new T.MeshStandardMaterial({ color }),
    )
    mesh.position.set(x, y, z)
    group.add(mesh)
    return mesh
  }
  // Soft occlusion under each object follows the desk as the camera angle changes.
  const shade = document.createElement('canvas')
  shade.width = shade.height = 128
  const brush = shade.getContext('2d')!
  const fade = brush.createRadialGradient(64, 64, 0, 64, 64, 64)
  fade.addColorStop(0, '#2a1811')
  fade.addColorStop(0.58, '#28190f98')
  fade.addColorStop(1, '#301d0e00')
  brush.fillStyle = fade
  brush.fillRect(0, 0, 128, 128)
  const shadowMap = new T.CanvasTexture(shade)
  function shadow(x: number, z: number, w: number, d: number, opacity: number) {
    const mesh = new T.Mesh(
      new T.PlaneGeometry(w, d),
      new T.MeshBasicMaterial({
        map: shadowMap,
        transparent: true,
        depthWrite: false,
        opacity,
      }),
    )
    mesh.rotation.x = -Math.PI / 2
    mesh.position.set(x, -1.995, z)
    group.add(mesh)
  }
  shadow(0.22, 0.25, 5.35, 4.65, 0.52)
  shadow(0.04, 2.31, 4.95, 1.95, 0.55)
  shadow(2.35, 2.04, 1.16, 1.45, 0.52)
  box(0, 0.04, -0.4, 3.52, 3.65, 2.34, trim, 0.25)
  box(0, 0.04, 0.42, 3.64, 3.74, 1.34, shell, 0.22)
  box(0, -1.85, -0.12, 3.32, 0.27, 2.18, trim, 0.08)
  for (let i = 0; i < 13; i++)
    box(1.759, 1.25 - i * 0.07, -0.85, 0.016, 0.036, 1.05, 0x5d584e)
  for (let i = 0; i < 18; i++)
    box(-1.31 + i * 0.153, 1.867, -0.87, 0.067, 0.012, 0.76, 0x625e55, 0.005)
  box(0, 0.42, 1.06, 3.29, 2.55, 0.12, 0xb2a997, 0.15)
  box(0, 0.42, 1.095, 3.16, 2.42, 0.14, 0x71695d, 0.15)
  box(0, 0.42, 1.135, 3.01, 2.27, 0.14, ink, 0.14)
  const screen = document.createElement('canvas')
  screen.width = 800
  screen.height = 570
  const ctx = screen.getContext('2d')!
  const texture = new T.CanvasTexture(screen)
  texture.colorSpace = T.SRGBColorSpace
  // Bow the glass and round the corners without distorting the center text.
  const glass = new T.PlaneGeometry(2.91, 2.14, 64, 48)
  const vertices = glass.attributes.position
  for (let i = 0; i < vertices.count; i++) {
    const x = vertices.getX(i),
      y = vertices.getY(i)
    const u = x / 1.455,
      v = y / 1.07
    vertices.setXYZ(
      i,
      x * (1 - 0.025 * v * v - 0.035 * v ** 12 * u ** 12),
      y * (1 - 0.03 * u * u - 0.05 * v ** 12 * u ** 12),
      0.105 * (1 - u * u) * (1 - v * v),
    )
  }
  const plane = new T.Mesh(glass, new T.MeshBasicMaterial({ map: texture }))
  plane.position.set(0, 0.42, 1.21)
  group.add(plane)
  box(0, -1.64, 1.091, 3.37, 0.023, 0.012, 0xafa595)
  box(0.76, -1.16, 1.092, 1.57, 0.21, 0.035, 0xaba393, 0.045)
  box(0.76, -1.16, 1.112, 1.45, 0.12, 0.04, ink)
  box(1.31, -1.39, 1.1, 0.24, 0.08, 0.05, trim)
  box(-1.28, -1.2, 1.095, 0.4, 0.4, 0.06, 0x796653, 0.055)
  const power = box(-1.28, -1.2, 1.14, 0.31, 0.31, 0.085, red, 0.045)
  box(-1.28, -1.16, 1.183, 0.026, 0.113, 0.008, 0xffdfbc)
  box(
    0.12,
    -1.39,
    1.105,
    0.12,
    0.042,
    0.035,
    0x37bf83,
  ).material.emissive.setHex(0x239b44)
  for (let i = 0; i < 7; i++)
    box(-0.88 + i * 0.082, -1.2, 1.096, 0.036, 0.3, 0.02, 0x7b7267)
  box(0, -1.84, 2.13, 3.64, 0.22, 1.22, shell, 0.08)
  box(0, -1.73, 2.13, 3.46, 0.04, 1.07, 0x605c55)
  const keys: T.Mesh[] = []
  const keyShape = new RoundedBoxGeometry(0.221, 0.115, 0.21, 1, 0.03)
  for (let row = 0; row < 4; row++)
    for (let i = 0; i < 14; i++) {
      if (row === 3 && i >= 4 && i <= 9) continue
      const k = new T.Mesh(
        keyShape,
        new T.MeshStandardMaterial({
          color:
            (!row && !i) || (i === 13 && row === 2)
              ? red
              : i === 0 || i === 13 || row === 3
                ? trim
                : shell,
        }),
      )
      k.position.set((i - 6.5) * 0.244, -1.664, 1.76 + row * 0.248)
      keys.push(k)
      group.add(k)
    }
  box(0, -1.664, 2.505, 1.43, 0.115, 0.21, shell)
  const legends = document.createElement('canvas')
  legends.width = 1400
  legends.height = 400
  const labels = legends.getContext('2d')!
  labels.font = 'bold 42px monospace'
  labels.textAlign = 'center'
  labels.textBaseline = 'middle'
  labels.fillStyle = '#5f594f'
  ;[
    ' 1234567890-+←',
    ' QWERTYUIOP[] ',
    ' ASDFGHJKL;  ',
    '   ◇      ◇ ←↓',
  ].forEach((keys, row) => {
    Array.from(keys).forEach((k, col) =>
      labels.fillText(k, 50 + 100 * col, 50 + 100 * row),
    )
  })
  const lettering = new T.CanvasTexture(legends)
  lettering.colorSpace = T.SRGBColorSpace
  const keyLabels = new T.Mesh(
    new T.PlaneGeometry(0.244 * 14, 0.248 * 4),
    new T.MeshBasicMaterial({
      map: lettering,
      transparent: true,
      depthWrite: false,
    }),
  )
  keyLabels.rotation.x = -Math.PI / 2
  keyLabels.position.set(0, -1.604, 2.132)
  group.add(keyLabels)
  const mouse = box(2.3, -1.81, 2.04, 0.55, 0.32, 0.82, trim, 0.14)
  mouse.rotation.y = -0.22
  box(2.35, -1.66, 1.84, 0.426, 0.048, 0.27, shell).rotation.y = -0.22
  const cable = new T.CatmullRomCurve3([
    new T.Vector3(2.38, -1.83, 1.68),
    new T.Vector3(2.45, -1.9, 0.52),
    new T.Vector3(2, -1.9, -0.73),
    new T.Vector3(1.32, -1.9, -1.3),
  ])
  group.add(
    new T.Mesh(
      new T.TubeGeometry(cable, 40, 0.024, 8, false),
      new T.MeshStandardMaterial({ color: ink }),
    ),
  )
  group.scale.setScalar(0.925)
  group.position.set(0.1, 0.27, 0)
  let pitch = 0.38,
    yaw = -0.42
  group.rotation.set(pitch, yaw, 0)
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  let frame = 0,
    targetX = pitch,
    targetY = yaw,
    last = 0
  function tick(now: number) {
    frame = 0
    const ease = reduce.matches
      ? 1
      : 1 - Math.exp(-Math.min(32, now - last) / 95)
    last = now
    group.rotation.x += (targetX - group.rotation.x) * ease
    group.rotation.y += (targetY - group.rotation.y) * ease
    renderer.render(scene, camera)
    if (
      Math.abs(targetX - group.rotation.x) +
        Math.abs(targetY - group.rotation.y) >
      0.0008
    )
      render()
  }
  function render() {
    if (!frame) frame = requestAnimationFrame(tick)
  }
  let timer = 0,
    release = 0,
    pressed: T.Mesh | undefined
  function lift() {
    if (pressed) pressed.position.y = -1.664
    pressed = undefined
  }
  function type(index: number) {
    if (reduce.matches) return
    lift()
    pressed = keys[index % keys.length]
    pressed.position.y -= 0.062
    render()
    clearTimeout(release)
    release = window.setTimeout(() => {
      lift()
      render()
    }, 100)
  }
  function draw([year]: string[], on: boolean) {
    window.clearTimeout(timer)
    const angle = ['2019', '2020', '2022', '2023', '2024', '2026'].indexOf(year)
    pitch = [0.22, 0.29, 0.24, 0.32, 0.25, 0.38][angle]
    yaw = [-0.14, 0.12, -0.25, 0.18, -0.1, -0.42][angle]
    reset()
    rim.color.set(year === '2026' ? 0xffdeba : 0xbad8ff)
    const start = performance.now()
    function paint() {
      const t =
        reduce.matches || document.hidden || !on
          ? 1
          : Math.min(
              1,
              (performance.now() - start) / (year === '2026' ? 450 : 1050),
            )
      if (on) display(ctx, year, t)
      else {
        ctx.fillStyle = '#101817'
        ctx.fillRect(0, 0, 800, 570)
      }
      texture.needsUpdate = true
      if (t < 1) {
        if (year === '2019') type(Math.floor(t * 42))
        timer = window.setTimeout(paint, 58)
      }
      render()
    }
    paint()
  }
  const ray = new T.Raycaster()
  function hit(e: MouseEvent) {
    const b = parent.getBoundingClientRect()
    ray.setFromCamera(
      new T.Vector2(
        (2 * (e.clientX - b.left)) / b.width - 1,
        1 - (2 * (e.clientY - b.top)) / b.height,
      ),
      camera,
    )
    return ray.intersectObjects([power, plane, ...keys], false)[0]?.object
  }
  function click(e: MouseEvent) {
    const object = hit(e)
    if (object === power) toggle()
    if (object === plane) terminal()
    if (object && keys.includes(object as T.Mesh))
      type(keys.indexOf(object as T.Mesh))
  }
  parent.addEventListener('click', click)
  function move(e: PointerEvent) {
    parent.style.cursor = hit(e) ? 'pointer' : ''
    if (reduce.matches || e.pointerType === 'touch') return
    const b = parent.getBoundingClientRect()
    targetY = yaw + ((e.clientX - b.left) / b.width - 0.5) * 0.55
    targetX = pitch + ((e.clientY - b.top) / b.height - 0.5) * 0.17
    render()
  }
  function reset() {
    targetX = pitch
    targetY = yaw
    render()
  }
  parent.appendChild(renderer.domElement)
  parent.addEventListener('pointermove', move)
  parent.addEventListener('pointerleave', reset)
  return {
    draw,
    type,
    dispose() {
      parent.removeEventListener('pointermove', move)
      parent.removeEventListener('pointerleave', reset)
      parent.removeEventListener('click', click)
      clearTimeout(timer)
      clearTimeout(release)
      scene.traverse((o) => {
        if (o instanceof T.Mesh) {
          o.geometry.dispose()
          o.material.dispose()
        }
      })
      cancelAnimationFrame(frame)
      lettering.dispose()
      shadowMap.dispose()
      texture.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
