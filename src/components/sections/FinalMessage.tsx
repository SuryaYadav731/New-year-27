import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUp, Sparkles } from 'lucide-react'
import { fx } from '../../lib/fx'
import { scrollToId } from '../../lib/hooks'
import { Button } from '../ui/Button'
import { Embers } from '../ui/Embers'
import { Reveal } from '../ui/Reveal'

const LINES = [
  ['the developer', 'waiting for an opportunity.'],
  ['the engineer', 'fixing production bugs.'],
  ['the graduate', 'searching for direction.'],
  ['the professional', 'starting again.'],
  ['the recruiter', 'searching for talent.'],
  ['the manager', 'supporting a team.'],
  ['the founder', 'building something from nothing.'],
] as const

function Line({ who, rest }: { who: string; rest: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.98', 'end 0.7'] })
  const opacity = useTransform(scrollYProgress, [0, 1], [0.15, 1])
  const x = useTransform(scrollYProgress, [0, 1], [60, 0])
  return (
    <motion.p ref={ref} style={fx.reduced ? undefined : { opacity, x }} className="border-b border-line py-[.55em] text-[clamp(1.3rem,3.7vw,3.4rem)] font-semibold leading-[1.15] tracking-tight">
      To {who} <span className="text-muted">{rest}</span>
    </motion.p>
  )
}

export function FinalMessage() {
  return (
    <section id="message" aria-labelledby="message-title" className="relative overflow-clip pt-24 md:pt-40">
      <Embers density={0.5} />
      <div className="wrap relative">
        <Reveal><h2 id="message-title" className="display max-w-[14ch] text-[clamp(1.9rem,7vw,6.75rem)]">TO EVERYONE WHO IS STILL TRYING...</h2></Reveal>
        <div className="mt-14 md:mt-24">{LINES.map(([who, rest]) => <Line key={who} who={who} rest={rest} />)}</div>
        <Reveal className="py-20 md:py-36">
          <p className="max-w-[30ch] text-[clamp(1.45rem,3.6vw,3.25rem)] font-semibold leading-[1.22] tracking-tight lg:ml-auto">
            May 2027 bring you meaningful opportunities, stronger skills, supportive people and the courage to build something extraordinary.
          </p>
        </Reveal>
        <div className="space-y-10 pb-24 md:space-y-16 md:pb-40">
          <Reveal><p className="display max-w-[20ch] text-[clamp(1.45rem,4.7vw,4.4rem)]">YOUR JOB TITLE DOES NOT DEFINE YOUR VALUE.</p></Reveal>
          <Reveal><p className="display max-w-[20ch] text-[clamp(1.45rem,4.7vw,4.4rem)] lg:ml-auto">YOUR CURRENT SITUATION DOES NOT DEFINE YOUR FUTURE.</p></Reveal>
        </div>
      </div>
      <div className="relative bg-[linear-gradient(100deg,#0c62e6,#3a35e0_50%,#7424d6)] py-24 text-white md:py-36">
        <div className="wrap">
          <Reveal>
            <p className="text-[clamp(1.15rem,2.6vw,2.2rem)] font-semibold leading-snug">KEEP BUILDING. KEEP LEARNING. KEEP MOVING.</p>
            <p className="display mt-6 text-[clamp(2.3rem,10.4vw,10.5rem)] leading-[.95]">HAPPY NEW YEAR 2027!</p>
            <div className="mt-12 flex flex-wrap gap-3">
              <Button variant="white" onClick={() => fx.show()}><Sparkles size={19} />Light up the sky</Button>
              <Button variant="outline" onClick={() => scrollToId('top')}><ArrowUp size={18} />Back to the start</Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
