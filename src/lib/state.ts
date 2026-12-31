import { createStore } from './store'

/* Theme */
export type Theme = 'dark' | 'light'
export const themeStore = createStore<Theme>('dark', {
  key: 'btc27:theme',
  parse: (raw) => (raw === 'light' || raw === 'dark' ? raw : undefined),
})
export const toggleTheme = () => themeStore.set((t) => (t === 'dark' ? 'light' : 'dark'))

/* Toasts */
export interface Toast {
  id: number
  text: string
  action?: { label: string; run: () => void }
}
export const toastStore = createStore<Toast | null>(null)
let toastId = 0
export const toast = (text: string, action?: Toast['action']) =>
  toastStore.set({ id: ++toastId, text, action })

/* Profession handed from a badge to the wish generator */
export const professionStore = createStore('')

/* Command centre */
/* 'goal', 'skill' and 'project' keep their original ids so lists saved earlier still load. */
export const KINDS = ['education', 'goal', 'business', 'health', 'family', 'financial', 'personal', 'skill', 'project', 'social'] as const
export type Kind = (typeof KINDS)[number]
export interface Item {
  id: string
  kind: Kind
  title: string
  progress: number
  /** Progress before the item was ticked off, restored if it is unticked. */
  before?: number
}

const isItem = (x: unknown): x is Item => {
  if (typeof x !== 'object' || x === null) return false
  const i = x as Partial<Item>
  return (
    typeof i.id === 'string' &&
    typeof i.title === 'string' &&
    KINDS.includes(i.kind as Kind) &&
    typeof i.progress === 'number' &&
    i.progress >= 0 &&
    i.progress <= 100 &&
    (i.before === undefined || typeof i.before === 'number')
  )
}

export const itemStore = createStore<Item[]>([], {
  key: 'btc27:items',
  parse: (raw) => (Array.isArray(raw) ? raw.filter(isItem) : undefined),
})

/** Adds an item. Returns false when the same title already exists in that category. */
export function addItem(kind: Kind, title: string): boolean {
  const clean = title.trim()
  const exists = itemStore
    .get()
    .some((i) => i.kind === kind && i.title.toLowerCase() === clean.toLowerCase())
  if (!clean || exists) return false
  const id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
  itemStore.set((items) => [{ id, kind, title: clean, progress: 0 }, ...items])
  return true
}
export const patchItem = (id: string, patch: Partial<Omit<Item, 'id'>>) =>
  itemStore.set((items) => items.map((i) => (i.id === id ? { ...i, ...patch } : i)))
export function removeItem(id: string) {
  const items = itemStore.get()
  const index = items.findIndex((i) => i.id === id)
  if (index < 0) return
  const item = items[index]
  itemStore.set(items.filter((i) => i.id !== id))
  toast(`Deleted “${item.title}”`, {
    label: 'Undo',
    run: () =>
      itemStore.set((now) =>
        now.some((i) => i.id === id) ? now : [...now.slice(0, index), item, ...now.slice(index)],
      ),
  })
}
