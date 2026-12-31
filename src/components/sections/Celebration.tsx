import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Moon, Music, PartyPopper, Sparkles, Sun, Volume2, VolumeX } from 'lucide-react'
import { audio, musicStore, soundStore } from '../../lib/audio'
import { fx } from '../../lib/fx'
import { useCountdown, useOnScreen } from '../../lib/hooks'
import { themeStore, toggleTheme, toast } from '../../lib/state'
import { useStore } from '../../lib/store'
import { Button } from '../ui/Button'
import { Embers } from '../ui/Embers'

export function Celebration() {
  const section = useRef<HTMLElement>(null)
  const visible = useOnScreen(section, '-35% 0px -35% 0px')
  const theme = useStore(themeStore)
  const music = useStore(musicStore)
  const sound = useStore(soundStore)
  const [roll, setRoll] = useState(0)

  const celebrate = useCallback(() => {
    fx.show()
    setRoll((n) => n + 1)
  }, [])
  const onMidnight = useCallback(() => {
    celebrate()
    toast('Happy New Year 2027!')
  }, [celebrate])
  const { arrived, parts } = useCountdown(onMidnight)

  useEffect(() => {
    if (!visible || fx.reduced) return
    fx.launch(undefined, undefined, { shape: '2027' })
    const id = window.setInterval(() => {
      if (!document.hidden) fx.launch(undefined, undefined, { shape: fx.randomShape() })
    }, 1500)
    return () => window.clearInterval(id)
  }, [visible])

  const onSky = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button, input, label')) return
    fx.launch(e.clientX, e.clientY, { shape: fx.randomShape(), loud: true })
  }
  const pill = 'inline-flex min-h-12 items-center gap-2.5 rounded-full border px-5 font-semibold transition'

  return (
    <section id="celebrate" ref={section} aria-labelledby="celebrate-title" onClick={onSky} className="night relative flex min-h-svh cursor-crosshair select-none flex-col overflow-clip night-sky">
      <Embers />
      <svg aria-hidden viewBox="0 0 1440 200" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-[16%] w-full text-[#070720]" fill="currentColor">
        <path d="M0 200V120h70V78h58v62h40V52h26V30h10v22h30v88h52V96h84v50h34V64l48-22v96h60V88h40V70h38v66h62V38h14V12h8v26h40v104h50V92h76v40h30V58h64v80h44V84h56v52h36V44l30-20 30 20v96h48V102h72v34h32V72h50v62h40V94h66v106z" />
        <g className="a-pulse" fill="#6fd9ff">{Array.from({ length: 44 }, (_, i) => <rect key={i} x={14 + i * 33} y={148 + ((i * 29) % 40)} width="5" height="7" opacity={0.35 + ((i * 7) % 6) / 10} />)}</g>
      </svg>

      <div className="wrap relative flex flex-1 flex-col items-center justify-center gap-7 py-28 text-center md:gap-9">
        <h1 id="celebrate-title" className="text-[clamp(1.35rem,2.6vw,2.2rem)] font-semibold leading-tight">
          <span className="sr-only">2027. </span>{arrived ? 'Happy New Year. It is finally here.' : 'Tap anywhere in the sky.'}
        </h1>
        <p aria-hidden className="display flex text-[min(25vw,42svh,22rem)] leading-[.86] [font-weight:900]">
          {['2', '0', '2'].map((d, i) => (
            <motion.span key={`${i}-${roll}`} className="grad-text pb-[.04em]" initial={{ y: 0 }} animate={roll ? { y: ['0%', '-13%', '0%'] } : { y: '0%' }} transition={{ delay: i * 0.09, duration: 0.6 }}>{d}</motion.span>
          ))}
          <span className="relative inline-block overflow-clip">
            <span className="invisible pb-[.04em]">7</span>
            <motion.span key={roll} className="absolute inset-x-0 top-0 flex flex-col" initial={{ y: '0%' }} whileInView={{ y: '-50%' }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 1.5, delay: 0.5, ease: [0.7, 0, 0.2, 1] }}>
              <span className="grad-text pb-[.04em]">6</span><span className="grad-text pb-[.04em]">7</span>
            </motion.span>
          </span>
        </p>
        {!arrived && (
          <dl role="timer" aria-label="Time until 2027" className="flex gap-5 tabular-nums sm:gap-10">
            {parts.map((p) => <div key={p.label} className="flex flex-col-reverse"><dt className="text-[0.95rem] text-muted">{p.label}</dt><dd className="display text-[clamp(1.6rem,4vw,2.75rem)]">{String(p.value).padStart(2, '0')}</dd></div>)}
          </dl>
        )}
        <div className="flex flex-wrap justify-center gap-3">
          <Button onClick={celebrate} className="!px-8 !text-lg"><Sparkles size={21} />Celebrate 2027</Button>
          <Button variant="glass" onClick={() => (fx.reduced ? toast('Confetti is off because your device asks for reduced motion') : fx.confetti())}><PartyPopper size={19} />Confetti</Button>
        </div>
        <div className="glass flex flex-wrap items-center justify-center gap-2 rounded-[28px] p-2.5">
          <button type="button" aria-pressed={music} onClick={() => audio.toggleMusic()} className={`${pill} ${music ? 'border-accent text-accent' : 'border-transparent hover:border-line'}`}><Music size={18} />{music ? 'Music on' : 'Music off'}</button>
          <button
            type="button"
            aria-pressed={sound.effects}
            onClick={() => {
              soundStore.set((p) => ({ ...p, effects: !p.effects }))
              audio.boom(0.7)
            }}
            className={`${pill} ${sound.effects ? 'border-accent text-accent' : 'border-transparent hover:border-line'}`}
          >
            {sound.effects ? <Volume2 size={18} /> : <VolumeX size={18} />}{sound.effects ? 'Effects on' : 'Effects off'}
          </button>
          <label className="flex min-h-12 items-center gap-3 px-3 font-semibold">Volume
            <input type="range" min={0} max={100} value={Math.round(sound.volume * 100)} className="range !w-28" style={{ '--v': `${sound.volume * 100}%` } as React.CSSProperties} onChange={(e) => audio.setVolume(Number(e.target.value) / 100)} />
          </label>
          <button type="button" onClick={toggleTheme} className={`${pill} border-transparent hover:border-line`}>{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}{theme === 'dark' ? 'Light theme' : 'Dark theme'}</button>
        </div>
      </div>
    </section>
  )
}
