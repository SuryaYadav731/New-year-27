import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Menu, Moon, Music, Sun, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router'
import { audio, musicStore } from '../lib/audio'
import { NAV, ROUTES } from '../lib/routes'
import { scrollToId } from '../lib/hooks'
import { themeStore, toggleTheme } from '../lib/state'
import { useStore } from '../lib/store'

const ICON_BUTTON = 'grid size-11 place-items-center rounded-full text-ink transition hover:bg-panel'

export function Nav() {
  const theme = useStore(themeStore)
  const music = useStore(musicStore)
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 34 })

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const main = document.getElementById('main')
    main?.setAttribute('inert', '')
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      menuButton.current?.focus()
    }
    const wide = window.matchMedia('(min-width: 1100px)')
    const onWide = () => wide.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      document.body.style.overflow = ''
      main?.removeAttribute('inert')
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-[max(0.75rem,2vw)] pt-3">
      <motion.div aria-hidden style={{ scaleX: progress }} className="absolute inset-x-0 top-0 h-[3px] origin-left bg-[linear-gradient(90deg,#22d3ee,#3b6cff,#8b4dff)]" />
      <nav aria-label="Main" className="glass nav-bar relative z-10 mx-auto flex max-w-[1320px] items-center justify-between gap-2 rounded-full py-1.5 pl-5 pr-1.5">
        <Link to="/" aria-label="2027, home" onClick={() => {
          setOpen(false)
          if (pathname === '/') scrollToId('top')
        }} className="display flex min-h-11 items-center whitespace-nowrap text-lg">
          <span className="grad-text">2027</span>
        </Link>
        <ul className="hidden items-center min-[1100px]:flex">
          {NAV.map(({ path, label }) => (
            <li key={path}>
              <NavLink
                to={path}
                className={({ isActive }) => `relative flex min-h-11 items-center rounded-full px-3.5 text-[0.95rem] font-medium transition-colors hover:text-ink ${isActive ? 'text-ink' : 'text-muted'}`}
              >
                {({ isActive }) => <>{isActive && (
                  <motion.span layoutId="nav-active" className="absolute inset-0 rounded-full border border-line bg-panel" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />
                )}
                <span className="relative">{label}</span></>}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="flex">
          <button type="button" className={`${ICON_BUTTON} ${music ? 'text-accent' : ''}`} aria-pressed={music} aria-label="Background music" title={music ? 'Stop music' : 'Play music'} onClick={() => audio.toggleMusic()}>
            {music ? <Equaliser /> : <Music size={19} />}
          </button>
          <button type="button" className={ICON_BUTTON} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} title="Change theme" onClick={toggleTheme}>
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <button ref={menuButton} type="button" className={`${ICON_BUTTON} min-[1100px]:hidden`} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 overflow-y-auto bg-bg px-6 pb-8 pt-24"
          >
            <ul>
              {ROUTES.map(({ path, label }, i) => (
                <motion.li key={path} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                  <NavLink to={path} end onClick={() => setOpen(false)} className={({ isActive }) => `display flex min-h-14 items-center border-b border-line py-3 text-[clamp(1.35rem,7vw,2.1rem)] ${isActive ? 'text-accent' : ''}`}>
                    {label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export function Equaliser() {
  return (
    <span aria-hidden className="flex h-4 items-end gap-[3px]">
      {[0.5, 1, 0.65, 0.85].map((h, i) => (
        <motion.span key={i} className="w-[3px] origin-bottom rounded bg-current" style={{ height: '100%', scaleY: h }} animate={{ scaleY: [h, 0.25, 1, h] }} transition={{ duration: 1.1 + i * 0.17, repeat: Infinity }} />
      ))}
    </span>
  )
}
