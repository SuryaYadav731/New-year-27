import { useSyncExternalStore } from 'react'

export interface Store<T> {
  get: () => T
  set: (next: T | ((prev: T) => T)) => void
  subscribe: (fn: () => void) => () => void
}

interface Persist<T> {
  key: string
  /** Turns whatever was in storage into a valid value, or undefined to use the default. */
  parse: (raw: unknown) => T | undefined
}

/** A tiny external store, optionally persisted to localStorage and synced between tabs. */
export function createStore<T>(initial: T, persist?: Persist<T>): Store<T> {
  const listeners = new Set<() => void>()
  const emit = () => listeners.forEach((fn) => fn())

  const read = (raw: string | null): T => {
    if (raw === null || !persist) return initial
    try {
      return persist.parse(JSON.parse(raw)) ?? initial
    } catch {
      return initial
    }
  }

  let value = initial
  if (persist) {
    try {
      value = read(localStorage.getItem(persist.key))
    } catch {
      /* storage is blocked: keep working in memory */
    }
    window.addEventListener('storage', (e) => {
      if (e.key !== persist.key) return
      value = read(e.newValue)
      emit()
    })
  }

  return {
    get: () => value,
    set: (next) => {
      value = typeof next === 'function' ? (next as (prev: T) => T)(value) : next
      if (persist) {
        try {
          localStorage.setItem(persist.key, JSON.stringify(value))
        } catch {
          /* storage is full or blocked */
        }
      }
      emit()
    },
    subscribe: (fn) => {
      listeners.add(fn)
      return () => listeners.delete(fn)
    },
  }
}

export const useStore = <T,>(store: Store<T>): T => useSyncExternalStore(store.subscribe, store.get)
