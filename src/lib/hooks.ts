import { useEffect, useState, type RefObject } from 'react'

export function useOnScreen(ref: RefObject<Element | null>, margin = '0px') {
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: margin })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [ref, margin])
  return on
}

/** Midnight on 1 January 2027 in the visitor's own time zone. */
const MIDNIGHT = new Date(2027, 0, 1).getTime()

export function useCountdown(onZero?: () => void) {
  const [left, setLeft] = useState(() => Math.max(0, MIDNIGHT - Date.now()))
  const running = left > 0
  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      const next = Math.max(0, MIDNIGHT - Date.now())
      setLeft(next)
      if (next === 0) onZero?.()
    }, 1000)
    return () => window.clearInterval(id)
  }, [running, onZero])
  const s = Math.ceil(left / 1000)
  return {
    arrived: !running,
    parts: [
      { label: 'days', value: Math.floor(s / 86400) },
      { label: 'hours', value: Math.floor(s / 3600) % 24 },
      { label: 'minutes', value: Math.floor(s / 60) % 60 },
      { label: 'seconds', value: s % 60 },
    ],
  }
}

/** Feeds the pointer position to the .lit card glow. */
export function trackLight(e: React.PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export const scrollToId = (id: string) => 
  document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
