const W = 1080
const H = 1350
const FAMILY = '"Archivo Variable", "Anek Devanagari Variable", "Nirmala UI", sans-serif'

function wrap(g: CanvasRenderingContext2D, text: string, width: number) {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(' ')) {
    const next = line ? `${line} ${word}` : word
    if (g.measureText(next).width <= width) line = next
    else {
      if (line) lines.push(line)
      line = word
      // Break a single word that is wider than the card.
      while (g.measureText(line).width > width) {
        let n = line.length - 1
        while (n > 1 && g.measureText(line.slice(0, n)).width > width) n--
        lines.push(line.slice(0, n))
        line = line.slice(n)
      }
    }
  }
  if (line) lines.push(line)
  return lines
}

function firework(g: CanvasRenderingContext2D, x: number, y: number, r: number, colours: string[]) {
  for (let ring = 0; ring < 3; ring++) {
    const n = 18 + ring * 10
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + ring
      const end = r * (0.42 + ring * 0.29)
      g.strokeStyle = colours[(i + ring) % colours.length]
      g.globalAlpha = 0.9 - ring * 0.22
      g.lineWidth = 5 - ring
      g.beginPath()
      g.moveTo(x + Math.cos(a) * end * 0.76, y + Math.sin(a) * end * 0.76)
      g.lineTo(x + Math.cos(a) * end, y + Math.sin(a) * end)
      g.stroke()
    }
  }
  g.globalAlpha = 1
}

/** Draws a 1080 x 1350 card, ready for a phone screen or a social post. */
export async function drawWishCard(paragraphs: string[]): Promise<Blob> {
  const text = paragraphs.join(' ')
  await Promise.all([
    document.fonts.load('600 40px "Archivo Variable"', text),
    document.fonts.load('900 expanded 40px "Archivo Variable"', '2027'),
    document.fonts.load('600 40px "Anek Devanagari Variable"', text),
  ])
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const g = canvas.getContext('2d')
  if (!g) throw new Error('Canvas is not available')

  g.fillStyle = '#080a26'
  g.fillRect(0, 0, W, H)
  for (const [x, y, r, c] of [[W, 0, 900, '#6a2cf0'], [0, H, 1000, '#0f5be8'], [W * 0.9, H, 600, '#b03ad0']] as const) {
    const grad = g.createRadialGradient(x, y, 0, x, y, r)
    grad.addColorStop(0, c)
    grad.addColorStop(1, `${c}00`)
    g.fillStyle = grad
    g.fillRect(0, 0, W, H)
  }
  g.lineCap = 'round'
  firework(g, 890, 200, 180, ['#6ff0ff', '#ffffff', '#ffd27a'])
  firework(g, 690, 110, 95, ['#ff8ac4', '#ffffff'])

  const year = g.createLinearGradient(80, 0, 640, 0)
  year.addColorStop(0, '#59ecff')
  year.addColorStop(0.55, '#7ea2ff')
  year.addColorStop(1, '#d6a3ff')
  g.fillStyle = year
  g.font = `900 expanded 190px ${FAMILY}`
  g.fillText('2027', 72, 260)

  // Use the largest type that fits.
  const top = 370
  const bottom = 1200
  let size = 56
  let blocks: string[][] = []
  for (; size > 24; size -= 2) {
    g.font = `600 ${size}px ${FAMILY}`
    blocks = paragraphs.map((p) => wrap(g, p, W - 160))
    const height = blocks.reduce((n, b) => n + b.length * size * 1.38 + size * 0.6, 0)
    if (height <= bottom - top) break
  }
  g.fillStyle = '#ffffff'
  let y = top + size
  for (const block of blocks) {
    for (const line of block) {
      g.fillText(line, 80, y)
      y += size * 1.38
    }
    y += size * 0.6
  }
  g.fillStyle = '#ffffff'
  g.globalAlpha = 0.85
  g.font = `600 32px ${FAMILY}`
  g.fillText('One world, one future.', 80, H - 72)
  g.globalAlpha = 1

  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Could not create the image'))), 'image/png'))
}

export function saveBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 10_000)
}
