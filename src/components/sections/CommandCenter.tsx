import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, FolderGit2, GraduationCap, HeartHandshake, HeartPulse, House, Laptop, Pencil, Plus, Sprout, Store, Target, Trash2, Wallet, X, type LucideIcon } from 'lucide-react'
import { fx } from '../../lib/fx'
import { KINDS, addItem, itemStore, patchItem, removeItem, toast, type Item, type Kind } from '../../lib/state'
import { useStore } from '../../lib/store'
import { Button } from '../ui/Button'
import { Section } from '../ui/Section'

const META: Record<Kind, { label: string; icon: LucideIcon; hint: string; starter: string }> = {
  education: { label: 'Education', icon: GraduationCap, hint: 'Finish my certificate course', starter: 'Read one chapter every day' },
  goal: { label: 'Career', icon: Target, hint: 'Lead a project from start to finish', starter: 'Update my resume and apply for five jobs' },
  business: { label: 'Business', icon: Store, hint: 'Open my online shop', starter: 'Talk to ten possible customers' },
  health: { label: 'Health', icon: HeartPulse, hint: 'Walk thirty minutes a day', starter: 'Sleep before eleven on weekdays' },
  family: { label: 'Family', icon: House, hint: 'Eat dinner together on Sundays', starter: 'Call home every week' },
  financial: { label: 'Financial', icon: Wallet, hint: 'Build a small emergency fund', starter: 'Write down what I spend for a month' },
  personal: { label: 'Personal development', icon: Sprout, hint: 'Speak up in one meeting a week', starter: 'Learn one new thing every month' },
  skill: { label: 'Technology skills', icon: Laptop, hint: 'Learn spreadsheets properly', starter: 'Practise typing and email every day' },
  project: { label: 'Projects', icon: FolderGit2, hint: 'Ship my portfolio site', starter: 'Finish and share one side project' },
  social: { label: 'Social contribution', icon: HeartHandshake, hint: 'Teach a child to read', starter: 'Volunteer one day a month' },
}
const average = (items: Item[]) => (items.length ? Math.round(items.reduce((n, i) => n + i.progress, 0) / items.length) : 0)
const ICON_BUTTON = 'grid size-11 shrink-0 place-items-center rounded-full text-muted transition hover:bg-panel hover:text-ink'

function Stats({ items }: { items: Item[] }) {
  const overall = average(items)
  const done = items.filter((i) => i.progress === 100).length
  const active = items.filter((i) => i.progress > 0 && i.progress < 100).length
  const R = 84
  const length = 2 * Math.PI * R
  return (
    <aside aria-label="Progress statistics" className="glass rounded-[28px] p-6 md:p-8 lg:sticky lg:top-28 lg:self-start">
      <div className="flex flex-col items-center gap-7 sm:flex-row lg:flex-col">
        <div className="relative w-52 shrink-0" role="img" aria-label={`Overall progress ${overall} percent`}>
          <svg viewBox="0 0 200 200" className="block -rotate-90">
            <defs><linearGradient id="ring" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#8b4dff" /><stop offset=".5" stopColor="#3b6cff" /><stop offset="1" stopColor="#22d3ee" /></linearGradient></defs>
            <circle cx="100" cy="100" r={R} fill="none" stroke="var(--line)" strokeWidth="15" />
            <motion.circle cx="100" cy="100" r={R} fill="none" stroke="url(#ring)" strokeWidth="15" strokeLinecap="round" strokeDasharray={length} initial={false} animate={{ strokeDashoffset: length * (1 - overall / 100), opacity: overall ? 1 : 0 }} transition={{ duration: 0.7, ease: 'easeOut' }} />
          </svg>
          <div className="absolute inset-0 grid place-content-center text-center">
            <span className="display text-5xl tabular-nums">{overall}%</span>
            <span className="mt-1 text-muted">of your 2027</span>
          </div>
        </div>
        <dl className="grid w-full grid-cols-3 text-center">
          {([['Total', items.length], ['Active', active], ['Done', done]] as const).map(([label, value]) => (
            <div key={label} className="flex flex-col-reverse"><dt className="text-[0.95rem] text-muted">{label}</dt><dd className="display text-3xl tabular-nums">{value}</dd></div>
          ))}
        </dl>
      </div>
      <ul className="mt-8 space-y-4">
        {items.length === 0 && <li className="text-center text-muted">Your categories will appear here.</li>}
        {KINDS.filter((k) => items.some((i) => i.kind === k)).map((k) => {
          const mine = items.filter((i) => i.kind === k)
          return (
            <li key={k}>
              <div className="mb-1.5 flex justify-between gap-3 text-[0.98rem]"><span className="font-semibold">{META[k].label}</span><span className="tabular-nums text-muted">{average(mine)}%</span></div>
              <div aria-hidden className="h-2 overflow-hidden rounded-full bg-line"><motion.div className="h-full rounded-full bg-[linear-gradient(90deg,#22b8e6,#6a4dff)]" initial={false} animate={{ width: `${average(mine)}%` }} transition={{ duration: 0.6 }} /></div>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}

function Row({ item }: { item: Item }) {
  const [draft, setDraft] = useState<string | null>(null)
  const done = item.progress === 100
  const Icon = META[item.kind].icon

  const complete = (e: React.MouseEvent) => {
    patchItem(item.id, done ? { progress: item.before ?? 0 } : { progress: 100, before: item.progress })
    if (done) return
    const r = e.currentTarget.getBoundingClientRect()
    fx.burst(r.left + r.width / 2, r.top + r.height / 2)
    const all = itemStore.get()
    if (all.length > 1 && all.every((i) => i.progress === 100)) {
      fx.confetti()
      toast('Everything on your 2027 list is done. Remarkable.')
    }
  }
  const save = (e: React.FormEvent) => {
    e.preventDefault()
    const title = draft?.trim()
    if (!title) return
    patchItem(item.id, { title })
    setDraft(null)
  }

  return (
    <motion.li layout="position" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 40 }} transition={{ duration: 0.28 }} className="rounded-2xl border border-line bg-solid p-3 sm:p-4">
      {draft !== null ? (
        <form onSubmit={save} className="flex flex-wrap items-center gap-2">
          <input autoFocus aria-label={`Edit ${item.title}`} className="field min-w-0 flex-[1_1_12rem]" maxLength={100} value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === 'Escape' && setDraft(null)} />
          <button type="submit" disabled={!draft.trim()} aria-label="Save" className={`${ICON_BUTTON} !text-accent disabled:opacity-40`}><Check size={20} /></button>
          <button type="button" aria-label="Cancel editing" className={ICON_BUTTON} onClick={() => setDraft(null)}><X size={20} /></button>
        </form>
      ) : (
        <div className="flex items-start gap-1.5 sm:gap-3">
          <button type="button" role="checkbox" aria-checked={done} aria-label={`Complete ${item.title}`} onClick={complete} className="grid size-11 shrink-0 place-items-center">
            <span className={`grid size-7 place-items-center rounded-full border-2 transition ${done ? 'border-transparent bg-[linear-gradient(135deg,#1f63ff,#7a3cff)] text-white' : 'border-muted hover:border-accent'}`}>{done && <Check size={17} strokeWidth={3} />}</span>
          </button>
          <div className="min-w-0 flex-1 pt-1.5">
            <p className={`font-semibold leading-snug [overflow-wrap:anywhere] ${done ? 'text-muted line-through' : ''}`}>{item.title}</p>
            <p className="mt-1 flex items-center gap-1.5 text-[0.92rem] text-muted"><Icon size={15} />{META[item.kind].label}</p>
          </div>
          <button type="button" aria-label={`Edit ${item.title}`} className={ICON_BUTTON} onClick={() => setDraft(item.title)}><Pencil size={17} /></button>
          <button type="button" aria-label={`Delete ${item.title}`} className={`${ICON_BUTTON} -ml-1.5 sm:-ml-3`} onClick={() => removeItem(item.id)}><Trash2 size={17} /></button>
        </div>
      )}
      <div className="flex items-center gap-4 pl-2 sm:pl-14">
        <input type="range" min={0} max={100} step={5} value={item.progress} aria-label={`Progress on ${item.title}`} className="range" style={{ '--v': `${item.progress}%` } as React.CSSProperties} onChange={(e) => patchItem(item.id, { progress: Number(e.target.value) })} />
        <span className="w-12 text-right font-semibold tabular-nums">{item.progress}%</span>
      </div>
    </motion.li>
  )
}

export function CommandCenter() {
  const items = useStore(itemStore)
  const [kind, setKind] = useState<Kind>('goal')
  const [title, setTitle] = useState('')
  const [chosen, setFilter] = useState<Kind | 'all'>('all')
  const used = KINDS.filter((k) => items.some((i) => i.kind === k))
  // A category disappears with its last goal, so fall back to the full list.
  const filter = chosen !== 'all' && used.includes(chosen) ? chosen : 'all'
  const shown = items.filter((i) => filter === 'all' || i.kind === filter)

  const add = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    if (!addItem(kind, title)) {
      toast('That is already on your list')
      return
    }
    setTitle('')
    if (filter !== 'all') setFilter(kind)
  }

  return (
    <Section id="command" level={1} title="MAKE 2027 YOUR YEAR." intro="Your personal command center. Add goals, move the sliders as you go, and come back any time. Everything is saved in this browser only." className="bg-bg2">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,23rem)_1fr]">
        <Stats items={items} />
        <div className="glass rounded-[28px] p-4 sm:p-6 md:p-8">
          <form onSubmit={add} className="grid gap-3 sm:grid-cols-[13rem_1fr_auto] sm:items-end">
            <div>
              <label htmlFor="item-kind" className="mb-2 block font-semibold">Category</label>
              <select id="item-kind" className="field" value={kind} onChange={(e) => setKind(e.target.value as Kind)}>{KINDS.map((k) => <option key={k} value={k}>{META[k].label}</option>)}</select>
            </div>
            <div className="min-w-0">
              <label htmlFor="item-title" className="mb-2 block font-semibold">What will you do?</label>
              <input id="item-title" className="field" maxLength={100} autoComplete="off" placeholder={META[kind].hint} value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <Button type="submit" disabled={!title.trim()}><Plus size={19} />Add</Button>
          </form>

          <div role="group" aria-label="Filter the list" className="my-6 flex flex-wrap gap-1.5">
            {(['all', ...used] as const).map((k) => (
              <button key={k} type="button" aria-pressed={filter === k} onClick={() => setFilter(k)} className={`min-h-11 rounded-full border px-4 font-medium transition ${filter === k ? 'border-accent text-ink' : 'border-transparent text-muted hover:text-ink'}`}>
                {k === 'all' ? 'All' : META[k].label} <span className="tabular-nums">{k === 'all' ? items.length : items.filter((i) => i.kind === k).length}</span>
              </button>
            ))}
          </div>

          <ul className="space-y-3">
            <AnimatePresence initial={false} mode="popLayout">{shown.map((i) => <Row key={i.id} item={i} />)}</AnimatePresence>
          </ul>
          {shown.length === 0 && (
            <div className="rounded-2xl border-2 border-dashed border-line p-6 sm:p-8">
              <p className="text-xl font-semibold">The year is still blank.</p>
              <p className="mt-1 text-muted">Add your own above, or start with one of these.</p>
              <div className="mt-5 flex flex-col items-start gap-2">
                {(['education', 'health', 'family', 'financial', 'skill'] as const).map((k) => {
                  const Icon = META[k].icon
                  return <button key={k} type="button" onClick={() => addItem(k, META[k].starter)} className="flex min-h-11 items-center gap-2.5 rounded-2xl border border-line bg-solid px-4 py-2 text-left font-medium hover:border-accent"><Icon size={17} className="shrink-0 text-accent" />{META[k].starter}</button>
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </Section>
  )
}
