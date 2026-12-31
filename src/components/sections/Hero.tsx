import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, PenLine, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router'
import { fx } from '../../lib/fx'
import { scrollToId, useCountdown, useOnScreen } from '../../lib/hooks'
import { themeStore, toast } from '../../lib/state'
import { useStore } from '../../lib/store'
import { Button } from '../ui/Button'

const HeroScene = lazy(() => import('../HeroScene'))

const GLYPHS = [
  { text: '</>', x: 7, y: 17, s: 1.5, d: 30 },
  { text: '{ }', x: 90, y: 20, s: 1.8, d: -42 },
  { text: '=>', x: 71, y: 13, s: 1.2, d: 22 },
  { text: '&&', x: 34, y: 12, s: 1.1, d: -20 },
  { text: ';', x: 95, y: 50, s: 2.1, d: 34 },
  { text: '01', x: 3, y: 47, s: 1.1, d: -28 },
  { text: 'fn()', x: 53, y: 59, s: 1.2, d: 26 },
  { text: '[ ]', x: 82, y: 58, s: 1.4, d: 40 },
  { text: '#', x: 21, y: 68, s: 1.4, d: -34 },
  { text: '??', x: 96, y: 82, s: 1.2, d: 18 },
]

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.2, 0.8, 0.2, 1] as const },
})

export function Hero() {
  const theme = useStore(themeStore)
  const section = useRef<HTMLElement>(null)
  const year = useRef<HTMLParagraphElement>(null)
  const [live, setLive] = useState(false)
  const [warp, setWarp] = useState(0)
  const [entering, setEntering] = useState(false)
  const timer = useRef(0)
  const onReady = useCallback(() => setLive(true), [])
  const visible = useOnScreen(section, '-30% 0px -30% 0px')
  const navigate = useNavigate()
  const onMidnight = useCallback(() => {
    fx.show()
    toast('Happy New Year 2027!')
  }, [])
  const { arrived, parts } = useCountdown(onMidnight)

  // Quiet fireworks in the background while the hero is in view.
  useEffect(() => {
    if (!visible || fx.reduced) return
    const fire = () => {
      if (document.hidden) return
      const left = Math.random() < 0.5
      fx.launch(window.innerWidth * (left ? 0.08 + Math.random() * 0.25 : 0.67 + Math.random() * 0.25), window.innerHeight * (0.14 + Math.random() * 0.2), { shape: fx.randomShape() })
    }
    const first = window.setTimeout(fire, 1900)
    const id = window.setInterval(fire, 3400)
    return () => {
      window.clearTimeout(first)
      window.clearInterval(id)
    }
  }, [visible])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const enter = () => {
    if (entering) return
    if (fx.reduced) {
      void navigate('/celebrate')
      return
    }
    setEntering(true)
    setWarp((n) => n + 1)
    fx.launch(window.innerWidth / 2, window.innerHeight * 0.36, { shape: '2027', loud: true })
    timer.current = window.setTimeout(() => void navigate('/celebrate'), 1500)
  }

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    e.currentTarget.style.setProperty('--px', (e.clientX / window.innerWidth - 0.5).toFixed(3))
    e.currentTarget.style.setProperty('--py', (e.clientY / window.innerHeight - 0.5).toFixed(3))
  }
  const onClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button, a')) return
    fx.launch(e.clientX, e.clientY, { shape: fx.randomShape(), loud: true })
  }

  return (
    <section
      id="top"
      ref={section}
      onPointerMove={onMove}
      onClick={onClick}
      className="relative flex min-h-svh flex-col overflow-clip bg-[radial-gradient(90%_70%_at_75%_100%,rgb(122_60_255/.3),transparent),radial-gradient(80%_70%_at_12%_95%,rgb(20_120_255/.28),transparent)] pt-20"
    >
      <Suspense fallback={null}>
        <HeroScene yearRef={year} theme={theme} warp={warp} onReady={onReady} />
      </Suspense>
      <div aria-hidden className="pointer-events-none absolute inset-0 font-mono font-bold text-accent">
        {GLYPHS.map((g, i) => (
          <span
            key={g.text}
            className={`absolute transition-transform duration-500 ease-out ${i > 4 || i === 2 ? 'max-md:hidden' : ''}`}
            style={{ left: `${g.x}%`, top: `${g.y}%`, transform: `translate(calc(var(--px, 0) * ${g.d * 2}px - 50%), calc(var(--py, 0) * ${g.d * 2}px))` }}
          >
            <span className="glyph block opacity-60" style={{ fontSize: `${g.s}rem`, animationDelay: `${-i * 1.7}s` }}>{g.text}</span>
          </span>
        ))}
      </div>

      <div className="relative flex flex-1 items-center justify-center" aria-hidden>
        <motion.p ref={year} className="hero-year whitespace-nowrap text-center" initial={{ opacity: 0 }} animate={{ opacity: live ? (theme === 'dark' ? 0.22 : 0.42) : 1 }} transition={{ duration: 1.2 }}>
          <span>20</span><span>27</span>
        </motion.p>
      </div>

      <div className="wrap relative grid items-end gap-7 pb-8 md:pb-12 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <motion.div {...rise(0.5)}>
          <h1 className="display whitespace-nowrap text-[clamp(1.15rem,6vw,3rem)] lg:text-[clamp(1.7rem,2.85vw,2.95rem)]">
            <span className="sr-only">2027. </span>
            <span className="block">A NEW YEAR.</span> <span className="block">A NEW BEGINNING.</span> <span className="block">A NEW POSSIBILITY.</span>
          </h1>
        </motion.div>
        <motion.div {...rise(0.75)} className="lg:justify-self-end">
          <p className="max-w-[56ch] text-[clamp(1rem,1.25vw,1.15rem)] leading-relaxed text-muted">Whether you live in a village or a city, whether you are a student or a professional, whether you are building a business or searching for your first opportunity, <strong className="font-bold text-ink">YOUR DREAMS MATTER.</strong></p>
          <p className="mb-5 mt-3 font-medium tabular-nums" role="timer" aria-live="off">
            {arrived ? 'It is 2027 where you are. Happy New Year!' : (
              <>Midnight in <span className="text-accent">{parts.filter((p, i) => i > 0 || p.value > 0).map((p) => `${p.value}${p.label[0]}`).join(' ')}</span></>
            )}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button onClick={enter} aria-disabled={entering}><Sparkles size={19} />Celebrate 2027</Button>
            <Button variant="glass" onClick={() => scrollToId('dreams')}>Explore the Experience<ArrowDown size={18} /></Button>
            <Button variant="glass" onClick={() => void navigate('/wishes')}><PenLine size={18} />Make Your 2027 Wish</Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
