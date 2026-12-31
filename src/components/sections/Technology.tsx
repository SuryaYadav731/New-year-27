import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, Plus } from 'lucide-react'
import { useNavigate } from 'react-router'
import { TECHNOLOGIES, type Phase } from '../../data/technologies'
import { addItem, itemStore, toast } from '../../lib/state'
import { useStore } from '../../lib/store'
import { Section } from '../ui/Section'

const PHASES: Phase[] = ['Everyday now', 'Growing up in 2027', 'On the horizon']

export function Technology() {
  const [index, setIndex] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const rail = useRef<HTMLDivElement>(null)
  const items = useStore(itemStore)
  const navigate = useNavigate()
  const tech = TECHNOLOGIES[index]
  const Icon = tech.icon

  const select = (next: number, focus = false) => {
    const i = (next + TECHNOLOGIES.length) % TECHNOLOGIES.length
    setIndex(i)
    const tab = tabs.current[i]
    if (focus) tab?.focus({ preventScroll: true })
    // Scroll only the rail, never the page.
    if (tab && rail.current) {
      const r = tab.getBoundingClientRect()
      const box = rail.current.getBoundingClientRect()
      rail.current.scrollBy({ left: r.left + r.width / 2 - box.left - box.width / 2, behavior: 'smooth' })
    }
  }
  const onKey = (e: React.KeyboardEvent) => {
    const go: Record<string, number> = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: TECHNOLOGIES.length - 1 }
    if (!(e.key in go)) return
    e.preventDefault()
    select(go[e.key], true)
  }
  const learn = (skill: string) => {
    if (addItem('skill', skill)) toast(`${skill} added to your command center`, { label: 'View', run: () => void navigate('/command-center') })
    else toast(`${skill} is already on your list`)
  }

  return (
    <Section id="technology" level={1} title="The future of technology" intro="Eighteen ideas in plain words. No background needed. Choose a stop on the line." className="bg-bg2">
      <div ref={rail} className="no-scrollbar -mx-[max(1rem,4vw)] overflow-x-auto px-[max(1rem,4vw)] ">
        <div role="tablist" aria-label="Technologies" onKeyDown={onKey} className="relative flex w-max min-w-full">
          <div aria-hidden className="absolute inset-x-0 top-[83px] h-[3px] rounded bg-[linear-gradient(90deg,#22d3ee,#3b6cff_55%,#8b4dff)]" />
          {PHASES.map((phase) => {
            const group = TECHNOLOGIES.map((t, i) => ({ t, i })).filter(({ t }) => t.phase === phase)
            return (
              <div key={phase} role="presentation" className="flex flex-col" style={{ flex: group.length }}>
                <p role="presentation" className="h-10 whitespace-nowrap pl-3 text-[1.05rem] font-semibold">{phase}</p>
                <div role="presentation" className="flex">
                  {group.map(({ t, i }) => {
                    const on = i === index
                    return (
                      <button
                        key={t.name}
                        ref={(el) => { tabs.current[i] = el }}
                        type="button"
                        role="tab"
                        id={`tech-tab-${i}`}
                        aria-selected={on}
                        aria-controls="tech-panel"
                        tabIndex={on ? 0 : -1}
                        onClick={() => select(i)}
                        className={`group relative flex w-[106px] flex-1 flex-col items-center rounded-2xl px-1 pb-3 pt-4 text-center text-[0.95rem] leading-tight transition-colors ${on ? 'font-bold text-ink' : 'text-muted hover:text-ink'}`}
                      >
                        <span className={`relative mb-3 grid size-14 place-items-center rounded-full border-[3px] transition duration-300 ${on ? 'scale-110 border-transparent bg-[linear-gradient(135deg,#1f63ff,#7a3cff)] text-white shadow-[0_0_34px_#5a5bff]' : 'border-line bg-solid group-hover:border-accent'}`}>
                          <t.icon size={23} />
                        </span>
                        {t.name}
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div id="tech-panel" role="tabpanel" aria-labelledby={`tech-tab-${index}`} tabIndex={0} className="glass relative mt-6 overflow-hidden rounded-[28px] p-6 md:p-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={tech.name} initial={{ opacity: 0, x: 34 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.26 }} className="grid gap-8 lg:min-h-[470px] lg:grid-cols-[1.3fr_1fr] lg:gap-16">
            <Icon aria-hidden size={340} strokeWidth={0.5} className="a-bob pointer-events-none absolute -bottom-24 -right-16 text-accent opacity-[.13]" />
            <div className="relative">
              <h3 className="display text-[clamp(1.5rem,3.4vw,2.9rem)]">{tech.name}</h3>
              <p className="mt-4 text-xl font-semibold text-accent">{tech.headline}</p>
              <p className="mt-4 max-w-[60ch] text-lg text-muted">{tech.explanation}</p>
              <h4 className="mt-7 font-bold">Why it matters</h4>
              <p className="mt-2 max-w-[60ch] text-lg text-muted">{tech.why}</p>
            </div>
            <div className="relative grid content-start gap-7 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <h4 className="mb-3 font-bold">In real life</h4>
                <ul className="grid gap-x-5 gap-y-1.5 text-muted lg:grid-cols-2">{tech.applications.map((a) => <li key={a}>{a}</li>)}</ul>
              </div>
              <div>
                <h4 className="mb-3 font-bold">Skills to learn, tap to add to your plan</h4>
                <ul className="flex flex-wrap gap-2">
                  {tech.skills.map((s) => {
                    const added = items.some((i) => i.kind === 'skill' && i.title.toLowerCase() === s.toLowerCase())
                    return (
                      <li key={s}>
                        <button type="button" onClick={() => learn(s)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-solid px-4 text-left font-medium hover:border-accent">
                          {added ? <Check size={16} className="text-accent" /> : <Plus size={16} className="text-accent" />}{s}
                          {added && <span className="sr-only">(added)</span>}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
              <div className="rounded-2xl bg-[linear-gradient(120deg,#0c62c8,#5a30d0)] p-5 text-white sm:col-span-2 lg:col-span-1">
                <h4 className="font-bold">Your first step</h4>
                <p className="mt-1.5 leading-relaxed">{tech.start}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="relative mt-8 flex items-center gap-2">
          <button type="button" aria-label="Previous technology" onClick={() => select(index - 1)} className="glass grid size-12 place-items-center rounded-full hover:border-accent"><ArrowLeft size={19} /></button>
          <button type="button" aria-label="Next technology" onClick={() => select(index + 1)} className="glass grid size-12 place-items-center rounded-full hover:border-accent"><ArrowRight size={19} /></button>
        </div>
      </div>
    </Section>
  )
}
