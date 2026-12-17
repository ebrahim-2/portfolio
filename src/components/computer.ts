import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

export function computer(parent: HTMLDivElement) {
  const renderer = new T.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  })
  renderer.setSize(1100, 990, false)
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-3.15, 3.15, 2.835, -2.835, 0.1, 50)
  camera.position.set(0, 0, 14)
  const group = new T.Group()
  scene.add(group, new T.HemisphereLight(0xfffaf3, 0xbfaaa2, 1.6))
  const key = new T.DirectionalLight(0xfff9eb, 2.15)
  key.position.set(-4, 7, 5)
  scene.add(key)
  const rim = new T.DirectionalLight(0xffdeba, 1.25)
  rim.position.set(4, 3, -4)
  scene.add(rim)
  const shell = 0xeee5d2,
    trim = 0xb7ab97,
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
  box(0, 0.04, -0.4, 3.52, 3.65, 2.34, trim, 0.25)
  box(0, 0.04, 0.42, 3.64, 3.74, 1.34, shell, 0.22)
  box(0, -1.85, -0.12, 3.32, 0.27, 2.18, trim, 0.08)
  for (let i = 0; i < 13; i++)
    box(1.759, 1.25 - i * 0.07, -0.85, 0.016, 0.036, 1.05, 0x5d584e)
  box(0, 0.42, 1.07, 3.17, 2.43, 0.16, trim, 0.15)
  box(0, 0.42, 1.135, 3.01, 2.27, 0.14, ink, 0.14)
  const screen = document.createElement('canvas')
  screen.width = 800
  screen.height = 570
  const ctx = screen.getContext('2d')!
  const texture = new T.CanvasTexture(screen)
  texture.colorSpace = T.SRGBColorSpace
  const plane = new T.Mesh(
    new T.PlaneGeometry(2.8, 2),
    new T.MeshBasicMaterial({ map: texture }),
  )
  plane.position.set(0, 0.42, 1.21)
  group.add(plane)
  box(0.76, -1.16, 1.093, 1.45, 0.12, 0.04, ink)
  box(1.31, -1.39, 1.1, 0.24, 0.08, 0.05, trim)
  box(-1.27, -1.2, 1.1, 0.32, 0.31, 0.07, red, 0.04)
  for (let i = 0; i < 7; i++)
    box(-0.88 + i * 0.082, -1.2, 1.096, 0.036, 0.3, 0.02, 0x7b7267)
  box(0, -1.84, 2.13, 3.64, 0.22, 1.22, shell, 0.08)
  box(0, -1.73, 2.13, 3.46, 0.04, 1.07, 0x605c55)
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
      group.add(k)
    }
  box(0, -1.664, 2.505, 1.43, 0.115, 0.21, shell)
  const mouse = box(2.18, -1.81, 1.89, 0.55, 0.32, 0.82, trim, 0.14)
  mouse.rotation.y = -0.22
  const cable = new T.CatmullRomCurve3([
    new T.Vector3(2.25, -1.83, 1.56),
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
  group.position.set(0.03, 0.33, 0)
  group.rotation.order = 'YXZ'
  group.rotation.set(0.3, -0.44, 0)
  let frame = 0
  function render() {
    if (!frame)
      frame = requestAnimationFrame(() => {
        frame = 0
        renderer.render(scene, camera)
      })
  }
  function draw([year, topic, role]: string[]) {
    ctx.fillStyle = '#122824'
    ctx.fillRect(0, 0, 800, 570)
    ctx.fillStyle = '#87edb8'
    ctx.font = '44px monospace'
    ctx.fillText('> ebrahim / ' + year, 60, 106)
    ctx.fillStyle = '#adffd1'
    ctx.shadowColor = '#53fca1'
    ctx.shadowBlur = 22
    ctx.font = 'bold 123px monospace'
    ctx.fillText(topic, 52, 300, 695)
    ctx.font = '50px monospace'
    ctx.fillText(role + ' _', 60, 417)
    ctx.shadowBlur = 0
    for (let y = 0; y < 570; y += 6) {
      ctx.fillStyle = '#00120d40'
      ctx.fillRect(0, y, 800, 2)
    }
    texture.needsUpdate = true
    render()
  }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  function move(e: PointerEvent) {
    if (reduce.matches || e.pointerType === 'touch') return
    const b = parent.getBoundingClientRect()
    group.rotation.y = -0.44 + ((e.clientX - b.left) / b.width - 0.5) * 0.85
    group.rotation.x = 0.3 + ((e.clientY - b.top) / b.height - 0.5) * 0.36
    render()
  }
  function reset() {
    group.rotation.set(0.3, -0.44, 0)
    render()
  }
  parent.appendChild(renderer.domElement)
  parent.addEventListener('pointermove', move)
  parent.addEventListener('pointerleave', reset)
  return {
    draw,
    dispose() {
      parent.removeEventListener('pointermove', move)
      parent.removeEventListener('pointerleave', reset)
      scene.traverse((o) => {
        if (o instanceof T.Mesh) {
          o.geometry.dispose()
          o.material.dispose()
        }
      })
      cancelAnimationFrame(frame)
      texture.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
