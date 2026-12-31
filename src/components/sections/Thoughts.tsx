import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Copy, RefreshCw, Share2 } from 'lucide-react'
import { THOUGHTS } from '../../data/stories'
import { copyText, shareText } from '../../lib/share'
import { Button } from '../ui/Button'

/** Everyone sees the same first thought on a given local day. */
const today = () => {
  const d = new Date()
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5) % THOUGHTS.length
}

export function Thoughts() {
  const [index, setIndex] = useState(today)
  const thought = THOUGHTS[index]
  const another = () => setIndex((now) => (now + 1 + Math.floor(Math.random() * (THOUGHTS.length - 1))) % THOUGHTS.length)

  return (
    <section id="thoughts" aria-labelledby="thoughts-title" className="bg-[linear-gradient(120deg,#0a6fb8,#2b3be0_55%,#6d28cf)] py-20 text-white md:py-32">
      <div className="wrap">
        <h2 id="thoughts-title" className="text-[clamp(1.2rem,2.2vw,1.75rem)] font-semibold">A THOUGHT FOR EVERYONE.</h2>
        <div aria-live="polite" className="flex min-h-[15rem] items-center py-8 sm:min-h-[17rem] lg:min-h-[23rem]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p key={index} initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.35 }} className="display max-w-[24ch] text-balance text-[clamp(1.6rem,5vw,4.6rem)] leading-[1.08]">
              {thought}
            </motion.p>
          </AnimatePresence>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="white" onClick={another}><RefreshCw size={18} />Another thought</Button>
          <Button variant="outline" onClick={() => copyText(thought, 'Thought')}><Copy size={18} />Copy</Button>
          <Button variant="outline" onClick={() => shareText(thought, 'thought')}><Share2 size={18} />Share</Button>
        </div>
      </div>
    </section>
  )
}
