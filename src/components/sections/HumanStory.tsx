import { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { Eye, FileText } from 'lucide-react'
import { fx } from '../../lib/fx'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'

const PARAGRAPHS = [
  'Dear HR professionals, recruiters and employers,',
  'Behind every resume is a person with dreams, responsibilities, challenges and hopes.',
  'Some candidates come from big cities. Some come from small towns and villages.',
  'Some have years of experience. Some are waiting for their first opportunity.',
  'Skills matter. Experience matters. But curiosity, honesty, adaptability and potential matter too.',
  'Give people a fair opportunity to demonstrate what they can do.',
]
const CLOSING =
  'Sometimes the best employee is not the person with the longest resume, but the person who is ready to grow.'
const RESUME = [
  { line: 'Career gap, two years', story: 'Looked after a parent. Came back ready to work.' },
  { line: 'No degree listed', story: 'Learned at night, from library books and free courses.' },
  { line: 'Three jobs in four years', story: 'Two of those startups closed. Stayed until the last day, both times.' },
  { line: 'Professional experience: none', story: 'Four finished projects. Nobody has asked to see them yet.' },
]

function Word({ text, range, progress }: { text: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.3, 1])
  return <motion.span style={{ opacity }}>{text} </motion.span>
}

function Paragraph({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.88', 'end 0.5'] })
  if (fx.reduced) return <p>{text}</p>
  const words = text.split(' ')
  return (
    <p ref={ref} className="relative">
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => <Word key={i} text={w} progress={scrollYProgress} range={[i / (words.length + 3), (i + 3) / (words.length + 3)]} />)}
      </span>
    </p>
  )
}

export function HumanStory() {
  const [story, setStory] = useState(false)
  return (
    <section id="story" aria-labelledby="story-title" className="relative bg-[linear-gradient(165deg,#1238cc,#3b1fb4_60%,#5a1fae)] pb-24 pt-32 text-white md:pb-40 md:pt-44">
      <div className="wrap">
        <Reveal>
          <h1 id="story-title" className="display max-w-[17ch] text-[clamp(1.8rem,6.6vw,6.25rem)]">BEHIND EVERY RESUME, THERE IS A HUMAN STORY.</h1>
        </Reveal>
        <div className="mt-16 grid gap-14 md:mt-28 lg:grid-cols-[minmax(0,25rem)_1fr] lg:gap-20">
          <div className="lg:order-1">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <div className="relative -rotate-2 rounded-lg bg-white p-6 text-[#15143a] shadow-[0_40px_80px_-20px_rgb(5_5_50/.7)] sm:p-8">
                  <div aria-hidden className="mb-6 flex items-center gap-4 border-b-2 border-[#15143a] pb-5">
                    <span className="size-14 shrink-0 rounded-full bg-[linear-gradient(135deg,#22d3ee,#5a4bff)]" />
                    <span className="flex-1 space-y-2.5"><span className="block h-3.5 w-3/4 rounded bg-[#15143a]" /><span className="block h-2 w-1/2 rounded bg-[#b9bddb]" /></span>
                  </div>
                  <ul aria-live="polite" className="space-y-3">
                    {RESUME.map((r, i) => (
                      <li key={r.line} className="grid min-h-[4.6rem] items-center border-b border-[#dcdff2] pb-3">
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.span key={String(story)} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22, delay: i * 0.07 }} className={story ? 'font-semibold leading-snug text-[#3a22c9]' : 'leading-snug text-[#4a4d70]'}>
                            {story ? r.story : r.line}
                          </motion.span>
                        </AnimatePresence>
                      </li>
                    ))}
                  </ul>
                </div>
                <Button variant="white" className="mt-9" aria-pressed={story} onClick={() => setStory(!story)}>
                  {story ? <FileText size={18} /> : <Eye size={18} />}{story ? 'Show the resume' : 'Show the story'}
                </Button>
              </Reveal>
            </div>
          </div>
          <div className="space-y-[1.1em] text-[clamp(1.35rem,2.7vw,2.4rem)] font-semibold leading-[1.26] tracking-tight lg:order-2 lg:pb-16">
            {PARAGRAPHS.map((p) => <Paragraph key={p} text={p} />)}
          </div>
        </div>
        <Reveal><blockquote className="mt-20 border-t border-white/35 pt-10 md:mt-28 md:pt-16"><p className="display max-w-[30ch] text-[clamp(1.4rem,4vw,3.8rem)] leading-[1.1]">{CLOSING}</p></blockquote></Reveal>
      </div>
    </section>
  )
}
