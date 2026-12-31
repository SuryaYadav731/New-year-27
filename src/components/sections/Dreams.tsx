import { useState } from 'react'
import { DREAMS } from '../../data/stories'
import { DreamScene } from '../DreamScene'
import { Reveal } from '../ui/Reveal'
import { PlusMark } from '../ui/RevealCard'

function DreamCard({ dream }: { dream: (typeof DREAMS)[number] }) {
  const [open, setOpen] = useState(false)
  return (
    <button type="button" aria-expanded={open} data-open={open} onClick={() => setOpen(!open)} className="dream group relative flex aspect-[4/4.9] w-full flex-col justify-end overflow-hidden rounded-[28px] text-left text-white">
      <span className="absolute inset-0 transition-transform duration-1000 ease-out group-hover:scale-[1.045]"><DreamScene name={dream.scene} /></span>
      <span className="relative grid bg-[linear-gradient(transparent,rgb(5_7_28/.82)_32%,rgb(5_7_28/.95))] p-6 pt-20">
        <span aria-hidden={open} className={`flex items-end justify-between gap-4 transition duration-500 [grid-area:1/1] ${open ? '-translate-y-3 opacity-0' : ''}`}>
          <span className="min-w-0">
            <span className="display block text-[1.45rem]">{dream.title}</span>
            <span className="mt-2 block leading-snug text-[#d5dbfa]">{dream.text}</span>
          </span>
          <PlusMark />
        </span>
        <span aria-hidden={!open} className={`self-end text-[clamp(1.3rem,1.8vw,1.6rem)] font-semibold leading-[1.22] transition duration-500 [grid-area:1/1] ${open ? 'delay-150' : 'translate-y-4 opacity-0'}`}>{dream.message}</span>
      </span>
    </button>
  )
}

export function Dreams() {
  return (
    <section id="dreams" aria-labelledby="dreams-title" className="relative py-20 md:py-32">
      <div className="wrap">
        <Reveal className="mb-12 md:mb-20">
          <h2 id="dreams-title" className="display max-w-[15ch] text-[clamp(1.9rem,6.4vw,6rem)]">One world, millions of dreams</h2>
          <p className="mt-6 max-w-[34ch] text-[clamp(1.25rem,2.2vw,1.9rem)] font-semibold leading-snug text-accent">Different backgrounds. Different dreams. One future. One humanity.</p>
          <p className="mt-4 max-w-[52ch] text-lg text-muted">Six people are still awake tonight. Tap a scene to bring the morning.</p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {DREAMS.map((d, i) => <Reveal key={d.scene} delay={(i % 3) * 0.1}><DreamCard dream={d} /></Reveal>)}
        </div>
      </div>
    </section>
  )
}
