import { audio } from './audio'

const PALETTE = ['#22d3ee', '#4d8dff', '#3b6cff', '#8b5cff', '#c05cff', '#ff5ca8', '#ffc24d']
/** Fireworks that open into the symbols developers type all day. */
const SHAPES = ['2027', '</>', '{ }', '&&', '=>', '*']

interface Rocket { x: number; y: number; vy: number; vx: number; ty: number; color: string; shape?: string; loud: boolean }
interface Spark { x: number; y: number; vx: number; vy: number; age: number; life: number; color: string; size: number; g: number; drag: number }
interface Flash { x: number; y: number; age: number; color: string }
interface Paper { x: number; y: number; vx: number; vy: number; rot: number; vr: number; w: number; h: number; color: string; age: number; sway: number }

const rand = (a: number, b: number) => a + Math.random() * (b - a)
const pick = <T,>(list: readonly T[]): T => list[Math.floor(Math.random() * list.length)]

/** One full-viewport canvas draws every firework and all confetti. It sleeps when nothing is alive. */
class FxEngine {
  private canvas?: HTMLCanvasElement
  private ctx?: CanvasRenderingContext2D
  private w = 0
  private h = 0
  private raf = 0
  private last = 0
  private rockets: Rocket[] = []
  private sparks: Spark[] = []
  private flashes: Flash[] = []
  private paper: Paper[] = []
  private shapes = new Map<string, [number, number][]>()
  private timers = new Set<number>()
  private reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

  get reduced() {
    return this.reducedQuery.matches
  }
  private get small() {
    return this.w < 700
  }

  attach(canvas: HTMLCanvasElement) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d') ?? undefined
    this.resize()
    window.addEventListener('resize', this.resize)
    return () => {
      window.removeEventListener('resize', this.resize)
      cancelAnimationFrame(this.raf)
      this.raf = 0
      this.timers.forEach((t) => clearTimeout(t))
      this.timers.clear()
      this.rockets = []
      this.sparks = []
      this.flashes = []
      this.paper = []
    }
  }

  private resize = () => {
    if (!this.canvas || !this.ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    this.w = window.innerWidth
    this.h = window.innerHeight
    this.canvas.width = this.w * dpr
    this.canvas.height = this.h * dpr
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  private wake() {
    if (this.raf || !this.ctx) return
    this.last = performance.now()
    this.raf = requestAnimationFrame(this.frame)
  }

  private later(ms: number, fn: () => void) {
    const id = window.setTimeout(() => {
      this.timers.delete(id)
      fn()
    }, ms)
    this.timers.add(id)
  }

  /** Points of a word, centred on 0,0 and normalised to a height of 1. */
  private points(text: string) {
    const cached = this.shapes.get(text)
    if (cached) return cached
    const c = document.createElement('canvas')
    const size = 64
    const g = c.getContext('2d', { willReadFrequently: true })!
    const font = `800 ${size}px "Archivo Variable", sans-serif`
    g.font = font
    c.width = Math.ceil(g.measureText(text).width) + 8
    c.height = size + 20
    g.font = font
    g.textBaseline = 'middle'
    g.fillText(text, 4, c.height / 2)
    const px = g.getImageData(0, 0, c.width, c.height).data
    const out: [number, number][] = []
    for (let y = 0; y < c.height; y += 4)
      for (let x = 0; x < c.width; x += 4)
        if (px[(y * c.width + x) * 4 + 3] > 120) out.push([(x - c.width / 2) / size, (y - c.height / 2) / size])
    this.shapes.set(text, out)
    return out
  }

  /** Send a rocket up to the given viewport point. */
  launch(x = rand(this.w * 0.12, this.w * 0.88), y = rand(this.h * 0.12, this.h * 0.42), opts: { shape?: string; loud?: boolean } = {}) {
    if (!this.ctx) return
    if (this.reduced) {
      this.burst(x, y, pick(PALETTE), opts.shape)
      if (opts.loud) audio.boom(0.6)
      return
    }
    const from = Math.min(this.h, y + this.h * 0.75)
    this.rockets.push({ x: x + rand(-30, 30), y: from, vx: 0, vy: -Math.max(620, (from - y) * 1.7), ty: y, color: pick(PALETTE), shape: opts.shape, loud: opts.loud ?? false })
    const r = this.rockets[this.rockets.length - 1]
    r.vx = (x - r.x) / ((from - y) / -r.vy || 1)
    this.wake()
  }

  burst(x: number, y: number, color = pick(PALETTE), shape?: string) {
    const max = this.small ? 900 : 2200
    if (this.sparks.length > max) this.sparks.splice(0, this.sparks.length - max)
    this.flashes.push({ x, y, age: 0, color })
    const still = this.reduced
    if (shape) {
      const pts = this.points(shape)
      const scale = Math.min(this.w * 0.62, 460) / (shape.length > 3 ? 2.6 : 2)
      const drag = 3.4
      for (const [px, py] of pts) {
        const tx = px * scale + rand(-2, 2)
        const ty = py * scale + rand(-2, 2)
        this.sparks.push({
          x: still ? x + tx : x, y: still ? y + ty : y,
          vx: still ? 0 : tx * drag, vy: still ? 0 : ty * drag,
          age: 0, life: rand(1.7, 2.5), color: Math.random() < 0.25 ? '#ffffff' : color, size: this.small ? 1.7 : 2.3, g: still ? 0 : 14, drag,
        })
      }
    } else {
      const n = this.small ? 60 : 110
      const power = rand(260, 430) * (this.small ? 0.72 : 1)
      const ring = Math.random() < 0.3
      const second = pick(PALETTE)
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + rand(-0.05, 0.05)
        const v = ring ? power : power * Math.sqrt(Math.random())
        const d = still ? v * 0.4 : 0
        this.sparks.push({
          x: x + Math.cos(a) * d, y: y + Math.sin(a) * d,
          vx: still ? 0 : Math.cos(a) * v, vy: still ? 0 : Math.sin(a) * v,
          age: 0, life: rand(1, 2), color: i % 3 ? color : second, size: rand(1.4, 2.6), g: still ? 0 : 95, drag: 1.9,
        })
      }
    }
    this.wake()
  }

  confetti(count = 160) {
    if (!this.ctx || this.reduced) return
    const n = this.small ? Math.round(count * 0.55) : count
    for (let i = 0; i < n; i++) {
      const left = i % 2 === 0
      this.paper.push({
        x: left ? -10 : this.w + 10, y: this.h * rand(0.55, 0.85),
        vx: (left ? 1 : -1) * rand(0.15, 0.95) * Math.min(this.w, 1300), vy: -rand(0.7, 1.55) * this.h,
        rot: rand(0, 6), vr: rand(-9, 9), w: rand(6, 11), h: rand(9, 17), color: pick(PALETTE), age: 0, sway: rand(0, 6),
      })
    }
    this.wake()
  }

  /** The full celebration. */
  show() {
    this.launch(this.w / 2, this.h * 0.34, { shape: '2027', loud: true })
    this.later(500, () => this.confetti(180))
    const shots = this.reduced ? 2 : this.small ? 8 : 14
    for (let i = 0; i < shots; i++)
      this.later(700 + i * 330, () =>
        this.launch(undefined, undefined, { shape: i % 4 === 3 ? pick(SHAPES.slice(1)) : undefined, loud: true }),
      )
  }

  randomShape() {
    return Math.random() < 0.3 ? pick(SHAPES) : undefined
  }

  private frame = (now: number) => {
    const g = this.ctx!
    const dt = Math.min((now - this.last) / 1000, 0.04)
    this.last = now
    g.clearRect(0, 0, this.w, this.h)
    g.lineCap = 'round'

    this.rockets = this.rockets.filter((r) => {
      r.x += r.vx * dt
      r.y += r.vy * dt
      const grad = g.createLinearGradient(r.x, r.y, r.x - r.vx * 0.09, r.y - r.vy * 0.09)
      grad.addColorStop(0, r.color)
      grad.addColorStop(1, 'transparent')
      g.strokeStyle = grad
      g.lineWidth = 3
      g.beginPath()
      g.moveTo(r.x, r.y)
      g.lineTo(r.x - r.vx * 0.09, r.y - r.vy * 0.09)
      g.stroke()
      if (r.y > r.ty) return true
      this.burst(r.x, r.ty, r.color, r.shape)
      if (r.loud) audio.boom(rand(0.5, 1))
      return false
    })

    this.flashes = this.flashes.filter((f) => {
      f.age += dt
      const k = 1 - f.age / 0.45
      if (k <= 0) return false
      const radius = 170 * (1.3 - k * 0.5)
      const grad = g.createRadialGradient(f.x, f.y, 0, f.x, f.y, radius)
      grad.addColorStop(0, f.color)
      grad.addColorStop(1, 'transparent')
      g.globalAlpha = k * 0.5
      g.fillStyle = grad
      g.fillRect(f.x - radius, f.y - radius, radius * 2, radius * 2)
      return true
    })

    this.sparks = this.sparks.filter((s) => {
      s.age += dt
      if (s.age >= s.life) return false
      const damp = Math.exp(-s.drag * dt)
      s.vx *= damp
      s.vy = s.vy * damp + s.g * dt
      s.x += s.vx * dt
      s.y += s.vy * dt
      const k = 1 - s.age / s.life
      g.globalAlpha = Math.min(1, k * 1.6) * (k < 0.4 ? rand(0.55, 1) : 1)
      g.strokeStyle = s.color
      g.lineWidth = s.size
      g.beginPath()
      g.moveTo(s.x, s.y)
      g.lineTo(s.x - s.vx * 0.05, s.y - s.vy * 0.05 + 0.01)
      g.stroke()
      return true
    })

    this.paper = this.paper.filter((p) => {
      p.age += dt
      p.vx *= Math.exp(-1.6 * dt)
      p.vy = Math.min(p.vy * Math.exp(-1.1 * dt) + 900 * dt, 230)
      p.x += (p.vx + Math.sin(p.age * 3 + p.sway) * 40) * dt
      p.y += p.vy * dt
      p.rot += p.vr * dt
      if (p.y > this.h + 30 && p.vy > 0) return false
      g.save()
      g.globalAlpha = 1
      g.translate(p.x, p.y)
      g.rotate(p.rot)
      g.scale(1, Math.cos(p.age * 7 + p.sway))
      g.fillStyle = p.color
      g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
      g.restore()
      return true
    })

    g.globalAlpha = 1
    const alive = this.rockets.length + this.sparks.length + this.paper.length + this.flashes.length
    if (alive) this.raf = requestAnimationFrame(this.frame)
    else {
      this.raf = 0
      g.clearRect(0, 0, this.w, this.h)
    }
  }
}

export const fx = new FxEngine()
