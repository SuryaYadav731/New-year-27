import { useRef, useState } from 'react'
import { PenLine, RotateCcw, X } from 'lucide-react'
import { useNavigate } from 'react-router'
import { GROUPS, PROFESSIONS, type Profession } from '../../data/professions'
import { fx } from '../../lib/fx'
import { trackLight } from '../../lib/hooks'
import { professionStore } from '../../lib/state'
import { Section } from '../ui/Section'

function Badge({ item, hue }: { item: Profession; hue: number }) {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const front = useRef<HTMLButtonElement>(null)
  const back = useRef<HTMLButtonElement>(null)
  const Icon = item.icon

  const flip = (next: boolean) => {
    setOpen(next)
    if (next) {
      const r = front.current!.getBoundingClientRect()
      fx.burst(r.left + r.width / 2, r.top + r.height / 3)
    }
    // The other face stops being inert after this render, so move focus then.
    requestAnimationFrame(() => (next ? back : front).current?.focus({ preventScroll: true }))
  }

  return (
    <li className="flip w-[min(76vw,280px)] shrink-0 snap-center sm:w-auto" data-open={open}>
      <div className="flip-inner">
        <button
          ref={front}
          type="button"
          inert={open}
          onClick={() => flip(true)}
          onPointerMove={trackLight}
          className="lit group flex min-h-[23.5rem] flex-col rounded-3xl border border-line bg-solid p-5 text-left transition-colors hover:border-accent"
        >
          <span aria-hidden className="mx-auto h-2.5 w-14 rounded-full border border-line bg-bg" />
          <span aria-hidden className="relative my-5 grid flex-1 place-items-center overflow-hidden rounded-2xl text-white" style={{ background: `linear-gradient(145deg, hsl(${hue} 88% 46%), hsl(${hue + 42} 78% 42%))` }}>
            <Icon size={128} strokeWidth={0.7} className="absolute -bottom-6 -right-6 opacity-25" />
            <Icon size={54} strokeWidth={1.6} className="relative transition duration-500 group-hover:-rotate-6 group-hover:scale-125" />
          </span>
          <span className="block text-[1.2rem] font-bold leading-tight [font-stretch:112%]">{item.role}</span>
          <span className="mt-1.5 block text-[0.95rem] leading-snug text-muted">{item.runsOn}</span>
        </button>
        <div inert={!open} className="flex min-h-[23.5rem] flex-col rounded-3xl p-5 text-white" style={{ background: `linear-gradient(155deg, hsl(${hue} 80% 32%), hsl(${hue + 42} 68% 30%))` }}>
          <div className="flex items-start justify-between gap-2">
            <p className="text-[0.95rem] font-semibold leading-snug">To every {item.role}</p>
            <button ref={back} type="button" aria-label={`Close the ${item.role} wish`} onClick={() => flip(false)} className="-mr-2 -mt-2 grid size-11 shrink-0 place-items-center rounded-full hover:bg-white/15"><X size={19} /></button>
          </div>
          <p className="mt-2 text-[1.05rem] font-semibold leading-snug">{item.wish}</p>
          <p className="mb-4 mt-3 border-t border-white/30 pt-3 text-[0.98rem] leading-snug text-white/90">{item.motivation}</p>
          <button
            type="button"
            className="mt-auto flex min-h-11 items-center gap-2 rounded-xl bg-white/15 px-3.5 text-left text-[0.95rem] font-semibold hover:bg-white/25"
            onClick={() => {
              professionStore.set(item.role)
              void navigate('/wishes')
            }}
          >
            <PenLine size={16} className="shrink-0" />Make it personal
          </button>
        </div>
      </div>
    </li>
  )
}

export function Professions() {
  const [round, setRound] = useState(0)
  const [group, setGroup] = useState<Profession['group'] | 'Everyone'>('Everyone')
  const shown = PROFESSIONS.filter((p) => group === 'Everyone' || p.group === group)
  return (
    <Section id="professions" level={1} title="2027 for every profession" intro="Every honest job holds up a part of the world. Turn over your badge, then turn over one for somebody you are thankful for.">
      <div role="group" aria-label="Filter professions" className="mb-6 flex flex-wrap gap-2">
        {(['Everyone', ...GROUPS] as const).map((g) => (
          <button key={g} type="button" aria-pressed={group === g} onClick={() => setGroup(g)} className={`min-h-11 rounded-full border px-4 font-medium transition ${group === g ? 'border-transparent bg-[linear-gradient(100deg,#1f63ff,#7a3cff)] text-white' : 'border-line hover:border-accent'}`}>{g}</button>
        ))}
      </div>
      <ul
        key={`${group}-${round}`}
        className="no-scrollbar -mx-[max(1rem,4vw)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[max(1rem,4vw)] py-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 md:grid-cols-3 xl:grid-cols-5"
      >
        {shown.map((p, i) => <Badge key={p.role} item={p} hue={192 + ((i * 17) % 68)} />)}
      </ul>
      <button type="button" onClick={() => setRound(round + 1)} className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-accent">
        <RotateCcw size={17} />Turn all badges back
      </button>
    </Section>
  )
}
