import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { toastStore } from '../../lib/state'
import { useStore } from '../../lib/store'

export function Toaster() {
  const current = useStore(toastStore)
  useEffect(() => {
    if (!current) return
    const id = window.setTimeout(() => toastStore.set(null), current.action ? 7000 : 3800)
    return () => window.clearTimeout(id)
  }, [current])

  return (
    <div role="status" className="pointer-events-none fixed inset-x-4 bottom-5 z-[70] flex justify-center">
      <AnimatePresence mode="wait">
        {current && (
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto flex max-w-full items-center gap-1 rounded-2xl border border-line bg-solid py-1.5 pl-5 pr-1.5 text-ink shadow-2xl"
          >
            <span className="min-w-0 py-2 text-[0.95rem] [overflow-wrap:anywhere]">{current.text}</span>
            {current.action && (
              <button
                type="button"
                className="min-h-11 rounded-xl px-3 font-semibold text-accent"
                onClick={() => {
                  current.action?.run()
                  toastStore.set(null)
                }}
              >
                {current.action.label}
              </button>
            )}
            <button type="button" aria-label="Dismiss" className="grid size-11 shrink-0 place-items-center rounded-xl text-muted hover:text-ink" onClick={() => toastStore.set(null)}>
              <X size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
