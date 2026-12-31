import { useEffect, useRef } from 'react'
import { fx } from '../../lib/fx'

/** Slow glowing particles that rise and lean away from the pointer. Fills its positioned parent. */
export function Embers({ density = 1 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const g = canvas.getContext('2d')
    if (!g) return
    let w = 0
    let h = 0
    let raf = 0
    let visible = false
    let last = 0
    const pointer = { x: -999, y: -999 }

    const sprites = ['60,220,245', '80,125,255', '150,100,255'].map((rgb) => {
      const c = document.createElement('canvas')
      c.width = c.height = 48
      const s = c.getContext('2d')!
      const grad = s.createRadialGradient(24, 24, 0, 24, 24, 24)
      grad.addColorStop(0, `rgba(${rgb},1)`)
      grad.addColorStop(0.2, `rgba(${rgb},.5)`)
      grad.addColorStop(1, `rgba(${rgb},0)`)
      s.fillStyle = grad
      s.fillRect(0, 0, 48, 48)
      return c
    })
    type P = { x: number; y: number; z: number; o: number; c: number }
    let ps: P[] = []

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      g.clearRect(0, 0, w, h)
      for (const p of ps) {
        p.y -= (8 + p.z * 26) * dt
        const dx = p.x - pointer.x
        const dy = p.y - pointer.y
        const d = Math.hypot(dx, dy)
        if (d < 130) {
          p.x += (dx / (d || 1)) * (130 - d) * dt * 1.6
          p.y += (dy / (d || 1)) * (130 - d) * dt * 1.6
        }
        if (p.y < -20) {
          p.y = h + 20
          p.x = Math.random() * w
        }
        const size = 7 + p.z * 24
        g.globalAlpha = (0.35 + 0.5 * p.z) * (0.65 + 0.35 * Math.sin(now / 900 + p.o))
        g.drawImage(sprites[p.c], p.x + Math.sin(now / 2600 + p.o) * 14 - size / 2, p.y - size / 2, size, size)
      }
      if (visible && !fx.reduced) raf = requestAnimationFrame(draw)
    }
    const start = () => {
      cancelAnimationFrame(raf)
      last = performance.now()
      raf = requestAnimationFrame(draw)
    }
    const ro = new ResizeObserver(() => {
      const dpr = Math.min(devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      g.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.min(130, Math.round(((w * h) / 11000) * density))
      ps = Array.from({ length: n }, (_, i) => ({ x: Math.random() * w, y: Math.random() * h, z: Math.random() ** 2, o: Math.random() * 9, c: i % 3 }))
      start()
    })
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) start()
    })
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      pointer.x = e.clientX - r.left
      pointer.y = e.clientY - r.top
    }
    ro.observe(canvas)
    io.observe(canvas)
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', move)
    }
  }, [density])

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />
}
