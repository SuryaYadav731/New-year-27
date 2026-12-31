import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, Download, MessageCircle, RefreshCw, Share2, Sparkles } from 'lucide-react'
import { PROFESSIONS } from '../../data/professions'
import { AGES, LANGUAGES, STYLES, WISH_VARIANTS, buildWish, type WishInput } from '../../data/wishes'
import { fx } from '../../lib/fx'
import { copyText, shareText, whatsappUrl } from '../../lib/share'
import { professionStore, toast } from '../../lib/state'
import { useStore } from '../../lib/store'
import { drawWishCard, saveBlob } from '../../lib/wishCard'
import { Button } from '../ui/Button'
import { Section } from '../ui/Section'

type Field = 'name' | 'place' | 'profession' | 'goal'
const FIELDS: { key: Field; label: string; optional?: boolean; placeholder: string; error?: string; max: number }[] = [
  { key: 'name', label: 'Name', placeholder: 'Surya', error: 'Add a name so the wish has someone to greet.', max: 40 },
  { key: 'profession', label: 'Profession', placeholder: 'Teacher, farmer, student...', error: 'Add a profession, or choose one from the list.', max: 50 },
  { key: 'place', label: 'Village or city', optional: true, placeholder: 'Varanasi', max: 40 },
  { key: 'goal', label: 'Goal for 2027', optional: true, placeholder: 'Learn something new', max: 90 },
]
const CHOICE = 'flex min-h-11 items-center rounded-full border border-line px-4 font-medium transition peer-checked:border-transparent peer-checked:bg-[linear-gradient(100deg,#1f63ff,#7a3cff)] peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-accent hover:border-accent'

interface Result { paragraphs: string[]; key: number; input: WishInput; variant: number }

export function WishGenerator() {
  const picked = useStore(professionStore)
  const [input, setInput] = useState<WishInput>({ name: '', place: '', profession: '', age: '', goal: '', language: 'en', style: 'Motivational' })
  const [errors, setErrors] = useState<Partial<Record<Field, boolean>>>({})
  const [result, setResult] = useState<Result | null>(null)
  const [drawing, setDrawing] = useState(false)
  const refs = useRef<Partial<Record<Field, HTMLInputElement | null>>>({})
  const card = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!picked) return
    setInput((i) => ({ ...i, profession: picked }))
    setErrors((e) => ({ ...e, profession: false }))
    professionStore.set('')
  }, [picked])

  const make = (from: WishInput, variant: number) =>
    setResult((r) => ({ paragraphs: buildWish(from, variant), key: (r?.key ?? 0) + 1, input: from, variant }))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const missing = FIELDS.filter((f) => !f.optional && !input[f.key].trim())
    setErrors(Object.fromEntries(missing.map((f) => [f.key, true])))
    if (missing.length) {
      refs.current[missing[0].key]?.focus()
      return
    }
    make(input, Math.floor(Math.random() * WISH_VARIANTS))
    const r = card.current?.getBoundingClientRect()
    if (r) {
      if (r.top > window.innerHeight * 0.5 || r.bottom < 200) card.current?.scrollIntoView({ block: 'start', behavior: fx.reduced ? 'auto' : 'smooth' })
      else fx.burst(r.left + r.width / 2, Math.max(120, r.top + 60))
    }
  }

  const download = async () => {
    if (!result) return
    setDrawing(true)
    try {
      const blob = await drawWishCard(result.paragraphs)
      const slug = result.input.name.trim().toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, '-').replace(/^-|-$/g, '')
      saveBlob(blob, `2027-wish-${slug || 'card'}.png`)
      toast('Wish card saved as an image')
    } catch {
      toast('The image could not be created. Try copying the wish instead.')
    } finally {
      setDrawing(false)
    }
  }

  const text = result?.paragraphs.join('\n\n') ?? ''
  let word = 0
  return (
    <Section id="wishes" level={1} title="Make your 2027 wish" intro="A personal message in English, Hindi or Hinglish. It is written in your browser, and nothing you type is stored.">
      <div className="grid gap-5 lg:grid-cols-[1.08fr_1fr]">
        <form noValidate onSubmit={submit} className="glass rounded-[28px] p-5 sm:p-8">
          <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
            {FIELDS.map((f) => (
              <div key={f.key} className="min-w-0">
                <label htmlFor={`wish-${f.key}`} className="mb-2 block font-semibold">{f.label}{f.optional && <span className="font-normal text-muted"> (optional)</span>}</label>
                <input
                  id={`wish-${f.key}`}
                  ref={(el) => { refs.current[f.key] = el }}
                  className={`field ${errors[f.key] ? '!border-[#ff5c86]' : ''}`}
                  value={input[f.key]}
                  placeholder={f.placeholder}
                  maxLength={f.max}
                  autoComplete="off"
                  list={f.key === 'profession' ? 'profession-list' : undefined}
                  aria-required={!f.optional}
                  aria-invalid={errors[f.key] || undefined}
                  aria-describedby={errors[f.key] ? `wish-${f.key}-error` : undefined}
                  onChange={(e) => {
                    setInput({ ...input, [f.key]: e.target.value })
                    if (errors[f.key]) setErrors({ ...errors, [f.key]: false })
                  }}
                />
                {errors[f.key] && <p id={`wish-${f.key}-error`} className="mt-2 text-[0.95rem] font-medium text-[light-dark(#b8113f,#ff93ae)]">{f.error}</p>}
              </div>
            ))}
            <datalist id="profession-list">{PROFESSIONS.map((p) => <option key={p.role} value={p.role} />)}</datalist>
            <div className="sm:col-span-2">
              <label htmlFor="wish-age" className="mb-2 block font-semibold">Age group<span className="font-normal text-muted"> (optional)</span></label>
              <select id="wish-age" className="field" value={input.age} onChange={(e) => setInput({ ...input, age: e.target.value as WishInput['age'] })}>
                <option value="">Prefer not to say</option>
                {AGES.map((a) => <option key={a}>{a}</option>)}
              </select>
            </div>
            <fieldset className="min-w-0 sm:col-span-2">
              <legend className="mb-2 font-semibold">Language</legend>
              <div className="flex flex-wrap gap-2">
                {LANGUAGES.map((l) => (
                  <label key={l.id} className="cursor-pointer">
                    <input type="radio" name="language" value={l.id} checked={input.language === l.id} onChange={() => setInput({ ...input, language: l.id })} className="peer sr-only" />
                    <span className={CHOICE}>{l.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset className="min-w-0 sm:col-span-2">
              <legend className="mb-2 font-semibold">Message style</legend>
              <div className="flex flex-wrap gap-2">
                {STYLES.map((s) => (
                  <label key={s} className="cursor-pointer">
                    <input type="radio" name="style" value={s} checked={input.style === s} onChange={() => setInput({ ...input, style: s })} className="peer sr-only" />
                    <span className={CHOICE}>{s}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
          <Button type="submit" className="mt-8 w-full"><Sparkles size={19} />Generate wish</Button>
        </form>

        <div ref={card} className="night night-card relative flex min-h-[28rem] scroll-mt-24 flex-col overflow-hidden rounded-[28px] p-6 md:p-9">
          <p aria-hidden className="display pointer-events-none absolute -bottom-[0.16em] -right-[0.04em] text-[clamp(7rem,17vw,15rem)] leading-none text-white/[.07]">2027</p>
          <p className="sr-only" aria-live="polite" data-wish lang={result?.input.language === 'en' ? 'en' : 'hi'}>{text}</p>
          {result ? (
            <>
              <div key={result.key} aria-hidden className="relative my-auto space-y-[.75em] text-[clamp(1.15rem,1.75vw,1.5rem)] font-semibold leading-[1.45] [overflow-wrap:anywhere]">
                {result.paragraphs.map((p, n) => (
                  <p key={n}>
                    {p.split(' ').map((w, i) => (
                      <motion.span key={i} className="inline-block max-w-full whitespace-pre-wrap" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(word++ * 0.028, 2.2), duration: 0.4 }}>{w + ' '}</motion.span>
                    ))}
                  </p>
                ))}
              </div>
              <div className="relative mt-8 flex flex-wrap gap-2.5">
                <Button variant="white" onClick={() => make(result.input, result.variant + 1)}><RefreshCw size={18} />Generate another</Button>
                <a href={whatsappUrl(text)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#12753c] px-6 py-3 font-semibold leading-tight text-white transition hover:bg-[#0f8a45] active:scale-[.97]"><MessageCircle size={18} />WhatsApp</a>
                <Button variant="outline" onClick={download} disabled={drawing}><Download size={18} />{drawing ? 'Creating card' : 'Download card'}</Button>
                <Button variant="outline" onClick={() => copyText(text, 'Wish')}><Copy size={18} />Copy</Button>
                <Button variant="outline" onClick={() => shareText(text, 'wish')}><Share2 size={18} />Share</Button>
              </div>
            </>
          ) : (
            <p className="relative my-auto max-w-[20ch] text-[clamp(1.5rem,3vw,2.5rem)] font-semibold leading-tight">Someone you know could use a kind sentence today.</p>
          )}
        </div>
      </div>
    </Section>
  )
}
