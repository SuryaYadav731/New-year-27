import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { fx } from '../../lib/fx'
import { Button } from '../ui/Button'
import { Embers } from '../ui/Embers'
import { Reveal } from '../ui/Reveal'

const PEOPLE = ['A farmer', 'A student', 'A developer', 'A teacher', 'A mother', 'A father', 'A business owner', 'A person searching for a job']

/** The closing message of the homepage. */
export function Together() {
  return (
    <section id="together" aria-labelledby="together-title" className="night night-sky relative overflow-clip py-24 md:py-40">
      <Embers density={0.8} />
      <div className="wrap relative">
        <Reveal><h2 id="together-title" className="display text-[clamp(1.9rem,6.6vw,6.2rem)]"><span className="block">2027.</span> <span className="block">ONE WORLD,</span> <span className="block">ONE FUTURE.</span></h2></Reveal>
        <ul className="mt-14 md:mt-24">
          {PEOPLE.map((p, i) => (
            <motion.li key={p} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '0px 0px -12% 0px' }} transition={{ duration: 0.7, delay: 0.05 * (i % 2) }} className="flex flex-wrap items-baseline justify-between gap-x-6 border-b border-line py-[.5em] text-[clamp(1.3rem,3.4vw,3rem)] font-semibold leading-tight tracking-tight">
              {p} <span className="text-muted">has dreams.</span>
            </motion.li>
          ))}
        </ul>
        <Reveal className="py-16 md:py-28">
          <p className="max-w-[26ch] text-[clamp(1.3rem,3vw,2.6rem)] font-semibold leading-[1.3] tracking-tight lg:ml-auto">Different journeys. Different struggles. Different professions. Different backgrounds. But one thing connects us all:</p>
        </Reveal>
        <Reveal>
          <p className="display text-[clamp(1.9rem,7.6vw,7.4rem)]"><span className="grad-text">THE HOPE FOR A BETTER TOMORROW.</span></p>
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5">
            <p className="text-[clamp(1.3rem,2.6vw,2.2rem)] font-semibold">HAPPY NEW YEAR 2027!</p>
            <Button onClick={() => fx.show()}><Sparkles size={19} />Light up the sky</Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
