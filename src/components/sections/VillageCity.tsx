import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Building2, House } from 'lucide-react'
import { BRIDGES } from '../../data/stories'
import { Reveal } from '../ui/Reveal'

/** Ten lights on the arc between the village and the city, one per topic. */
const nodes = BRIDGES.map((_, i) => {
  const t = (i + 0.5) / BRIDGES.length
  return { x: 340 + t * 520, y: 300 - Math.sin(t * Math.PI) * 215 }
})

function Panorama({ index, onPick }: { index: number; onPick: (i: number) => void }) {
  return (
    <svg viewBox="0 0 1200 460" preserveAspectRatio="xMidYMax slice" className="block h-[230px] w-full sm:h-[340px] lg:h-[460px]" aria-hidden>
      <defs>
        <linearGradient id="vc-sky" x2="1"><stop stopColor="#0c5a86" /><stop offset=".5" stopColor="#2b2fa8" /><stop offset="1" stopColor="#6a2cc8" /></linearGradient>
        <linearGradient id="vc-arc" x2="1"><stop stopColor="#5df0ff" /><stop offset="1" stopColor="#ffb4e6" /></linearGradient>
        <radialGradient id="vc-g"><stop stopColor="#fff" /><stop offset=".25" stopColor="#8feaff" stopOpacity=".8" /><stop offset="1" stopColor="#8feaff" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="1200" height="460" fill="url(#vc-sky)" />
      <g fill="#fff" opacity=".6">{Array.from({ length: 60 }, (_, i) => <circle key={i} cx={(i * 211) % 1200} cy={(i * 67) % 220} r={0.8 + (i % 4) * 0.4} />)}</g>
      <path d="M0 340c140-70 260-60 400-20s300-40 460-10 240 0 340-10v160H0z" fill="#17308a" />
      <g fill="#14226e">
        <path d="M790 460V262h54v-54h44v80h34V150h52v96h36v-76l26-26 26 26v100h40v-56h50v44h48v202z" />
      </g>
      <g fill="#ffd98a">{Array.from({ length: 54 }, (_, i) => (i * 7) % 5 < 3 && <rect key={i} x={800 + (i % 18) * 21} y={300 + Math.floor(i / 18) * 26} width="8" height="12" />)}</g>
      <path d="M0 376c180-36 420-26 620 0s400 8 580 4v80H0z" fill="#0f7a78" /><path d="M0 410c200-26 480-14 700 6s340 8 500 2v42H0z" fill="#0a5a62" />
      <g fill="#ffbf7a"><path d="M66 372v-46h70v46zM182 366v-38h56v38z" /><path d="M276 372v-44h66v44z" fill="#ff9d85" /></g>
      <g fill="#c4483f"><path d="M54 328l47-32 47 32zM172 330l38-26 38 26z" /><path d="M264 330l45-30 45 30z" fill="#8a3da0" /></g>
      <g fill="#4a2350"><path d="M80 372v-26h15v26zM196 366v-22h12v22zM292 372v-26h14v26z" /></g><g fill="#fff3b8"><path d="M108 340h15v13h-15zM218 340h12v11h-12zM318 342h14v13h-14z" /></g>
      <path d="M384 382V196M364 382l20-120 20 120M372 330h24M376 296h16" stroke="#dff4ff" strokeWidth="4" fill="none" /><circle className="a-pulse" cx="384" cy="190" r="7" fill="#ff7d9d" />
      <path d="M26 384v-60" stroke="#083e4a" strokeWidth="8" /><circle cx="26" cy="302" r="30" fill="#12907f" />
      <g stroke="#7fe0a8" strokeWidth="4" strokeLinecap="round">{Array.from({ length: 24 }, (_, i) => <path key={i} d={`M${20 + i * 25} ${440 - (i % 3) * 5}l-4-14M${20 + i * 25} ${440 - (i % 3) * 5}l5-13`} />)}</g>
      <polyline points={Array.from({ length: 41 }, (_, i) => `${340 + (i / 40) * 520},${300 - Math.sin((i / 40) * Math.PI) * 215}`).join(' ')} fill="none" stroke="url(#vc-arc)" strokeWidth="4" className="a-dash" />
      {nodes.map((n, i) => (
        <g key={i} onClick={() => onPick(i)} className="cursor-pointer">
          <circle cx={n.x} cy={n.y} r="34" fill="transparent" />
          {i === index && <circle cx={n.x} cy={n.y} r="46" fill="url(#vc-g)" />}
          <circle cx={n.x} cy={n.y} r={i === index ? 13 : 8} fill={i === index ? '#fff' : '#9fdcff'} style={{ transition: 'r .3s' }} />
        </g>
      ))}
    </svg>
  )
}

export function VillageCity() {
  const [index, setIndex] = useState(0)
  const item = BRIDGES[index]
  return (
    <section id="connect" aria-labelledby="connect-title" className="bg-bg2 py-20 md:py-32">
      <div className="wrap">
        <Reveal><h2 id="connect-title" className="display max-w-[17ch] text-[clamp(1.4rem,7.4vw,1.9rem)] sm:text-[clamp(1.9rem,5.6vw,5.2rem)]">FROM VILLAGES TO GLOBAL OPPORTUNITIES.</h2></Reveal>
        <Reveal className="mt-10 overflow-hidden rounded-[28px] border border-line md:mt-14">
          <Panorama index={index} onPick={setIndex} />
          <div className="bg-solid p-5 md:p-10">
            <div role="group" aria-label="Choose a topic" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
              {BRIDGES.map((b, i) => (
                <button key={b.topic} type="button" aria-pressed={i === index} onClick={() => setIndex(i)} className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-left text-[0.98rem] font-medium leading-tight transition ${i === index ? 'border-transparent bg-[linear-gradient(100deg,#1f63ff,#7a3cff)] text-white' : 'border-line hover:border-accent'}`}>
                  <b.icon size={17} className="shrink-0" />{b.topic}
                </button>
              ))}
            </div>
            <div aria-live="polite" className="mt-8 lg:min-h-[17rem]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={item.topic} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.22 }}>
                  <h3 className="max-w-[34ch] text-[clamp(1.35rem,2.6vw,2.2rem)] font-semibold leading-tight tracking-tight">{item.idea}</h3>
                  <div className="mt-7 grid gap-4 md:grid-cols-2">
                    <div className="rounded-2xl bg-[linear-gradient(135deg,#0b6f86,#14528f)] p-6 text-white"><p className="mb-2 flex items-center gap-2 font-bold"><House size={18} />In a village</p><p className="text-lg leading-relaxed">{item.village}</p></div>
                    <div className="rounded-2xl bg-[linear-gradient(135deg,#3b35c4,#7a2cc0)] p-6 text-white"><p className="mb-2 flex items-center gap-2 font-bold"><Building2 size={18} />In a city</p><p className="text-lg leading-relaxed">{item.city}</p></div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
        <Reveal><p className="mt-14 max-w-[24ch] text-[clamp(1.6rem,4.2vw,3.6rem)] font-semibold leading-[1.12] tracking-tight md:mt-20 lg:ml-auto">Talent exists everywhere. Opportunities should reach everywhere.</p></Reveal>
      </div>
    </section>
  )
}
