// A short animation per chapter. The final frame doubles as the reduced-motion view.
export function display(
  ctx: CanvasRenderingContext2D,
  year: string,
  progress: number,
) {
  const mint = '#a7ffce',
    light = '#deffee',
    shadow = '#123d33'
  const label = (
    value: string,
    x: number,
    y: number,
    size = 50,
    color = mint,
    align: CanvasTextAlign = 'left',
  ) => {
    ctx.textAlign = align
    ctx.fillStyle = color
    ctx.font = 'bold ' + size + 'px monospace'
    ctx.fillText(value, x, y)
  }
  function panel(x: number, y: number, w: number, h: number, color = shadow) {
    ctx.beginPath()
    ctx.roundRect(x, y, w, h, 16)
    ctx.fillStyle = color
    ctx.fill()
  }
  const backdrop = ctx.createRadialGradient(380, 240, 10, 400, 285, 470)
  backdrop.addColorStop(0, '#153c32')
  backdrop.addColorStop(1, '#041411')
  ctx.fillStyle = backdrop
  ctx.fillRect(0, 0, 800, 570)
  ctx.shadowColor = '#4dd998'
  ctx.shadowBlur = 7
  switch (year) {
    case '2019': {
      label('JS / 2019', 66, 108, 46)
      const code = 'console.log("Hi!")'
      label(code.slice(0, Math.ceil(progress * 25)), 66, 248, 61, light)
      label(progress > 0.78 ? '> Hi! _' : '> _', 66, 399, 70)
      break
    }
    case '2020':
      label('Fastwork', 69, 118, 83, light)
      ;['Design', 'Build', 'Release'].forEach((item, i) => {
        const done = progress > (i + 1) * 0.26
        panel(72, 176 + i * 110, 65, 65, done ? mint : '#356855')
        if (done) label('✓', 80, 233 + i * 110, 64, shadow)
        label(item, 180, 233 + i * 110, 61)
      })
      break
    case '2022':
      label('Talabya', 400, 99, 72, light, 'center')
      ctx.fillStyle = mint
      ctx.fillRect(394, 213, 12, 175)
      ctx.fillRect(205, 310, 390, 10)
      for (const x of [200, 590]) ctx.fillRect(x, 310, 10, 80)
      panel(226, 144, 348, 108, mint)
      label('Orders', 400, 217, 60, shadow, 'center')
      if (progress > 0.25) {
        panel(52, 381, 313, 102)
        label('Shop', 206, 452, 56, light, 'center')
      }
      if (progress > 0.56) {
        panel(431, 381, 313, 102)
        label('Admin', 587, 452, 56, light, 'center')
      }
      break
    case '2023':
      label('Ehjezlee', 66, 105, 70, light)
      for (let i = 0; i < 10; i++) {
        const x = 67 + (i % 5) * 135,
          y = 157 + Math.floor(i / 5) * 118,
          booked = i === 7 && progress > 0.45
        panel(x, y, 113, 97, booked ? mint : '#255547')
        label(
          String(i + 10),
          x + 54,
          y + 68,
          54,
          booked ? shadow : light,
          'center',
        )
      }
      label(progress > 0.45 ? '17 / Booked' : '17 / Available', 67, 478, 56)
      break
    case '2024':
      label('AI search', 68, 106, 65, light)
      ;['Near the beach', 'What budget?', 'Under $200'].forEach((msg, i) => {
        if (progress < i * 0.32) return
        const x = i === 1 ? 64 : 170
        panel(x, 150 + i * 118, 560, 96, i === 1 ? mint : '#265345')
        label(msg, x + 22, 215 + i * 118, 55, i === 1 ? shadow : light)
      })
      break
    default:
      label('– 2026 –', 400, 137, 54, mint, 'center')
      ctx.shadowBlur = 17
      label('Mosaed', 400, 325, 141, light, 'center')
      label('> Founder _', 400, 446, 55, mint, 'center')
  }
  ctx.shadowBlur = 0
  ctx.fillStyle = '#00120d35'
  for (let y = 0; y < 570; y += 6) ctx.fillRect(0, y, 800, 2)
  const shine = ctx.createLinearGradient(0, 0, 290, 500)
  shine.addColorStop(0, '#f5ffff51')
  shine.addColorStop(0.46, '#dbffff0d')
  shine.addColorStop(0.47, '#ffffff00')
  ctx.fillStyle = shine
  ctx.fillRect(0, 0, 800, 570)
  // Staggered pixel dissolve, confined to the glass.
  if (progress < 0.22) {
    ctx.fillStyle = '#081e19'
    for (let x = 0; x < 800; x += 40)
      for (let y = 0; y < 570; y += 38) {
        if (((x * 17 + y * 13) % 101) / 101 > progress / 0.22)
          ctx.fillRect(x, y, 40, 38)
      }
  }
}
