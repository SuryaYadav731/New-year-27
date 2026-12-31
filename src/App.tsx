import { useEffect, useRef } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link, Outlet, ScrollRestoration, useLocation, useNavigationType } from 'react-router'
import { Footer } from './components/Creator'
import { Nav } from './components/Nav'
import { Toaster } from './components/ui/Toaster'
import { fx } from './lib/fx'
import { ROUTES } from './lib/routes'
import { themeStore } from './lib/state'
import { useStore } from './lib/store'

/** The shell around every page: navigation, effects canvas, footer and notifications. */
export default function App() {
  const theme = useStore(themeStore)
  const { pathname } = useLocation()
  const action = useNavigationType()
  const canvas = useRef<HTMLCanvasElement>(null)
  const main = useRef<HTMLElement>(null)
  const index = ROUTES.findIndex((r) => r.path === pathname.replace(/(.)\/+$/, '$1'))
  const route = ROUTES[index] ?? ROUTES[0]
  const next = ROUTES[index + 1]

  useEffect(() => fx.attach(canvas.current!), [])
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#05060f' : '#f7f8ff')
  }, [theme])
  useEffect(() => {
    document.title = route.path === '/' ? route.title : `${route.title} | 2027`
    document.querySelector('meta[name="description"]')?.setAttribute('content', route.description)
    // After a link is followed, keyboard and screen reader users start at the new page.
    if (action === 'PUSH') main.current?.focus({ preventScroll: true })
  }, [route, action])

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="fixed left-4 top-4 z-[80] -translate-y-24 rounded-full bg-white px-5 py-3 font-semibold text-[#15126b] focus:translate-y-0">Skip to content</a>
      <Nav />
      <main id="main" ref={main} tabIndex={-1} className="min-h-svh outline-none">
        <motion.div key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
          <Outlet />
        </motion.div>
      </main>
      {index > 0 && (
        <nav aria-label="Next page" className="border-t border-line">
          <Link to={next?.path ?? '/'} className="wrap group flex items-center justify-between gap-6 py-10 md:py-14">
            <span className="min-w-0"><span className="block text-muted">{next ? 'Next' : 'Back to the start'}</span><span className="display mt-1 block text-[clamp(1.4rem,4vw,3.2rem)] transition-colors group-hover:text-accent">{next?.title ?? 'Home'}</span></span>
            <ArrowRight className="size-9 shrink-0 text-accent transition duration-300 group-hover:translate-x-2 md:size-14" />
          </Link>
        </nav>
      )}
      <Footer />
      <canvas ref={canvas} aria-hidden className="pointer-events-none fixed inset-0 z-[60] h-full w-full" />
      <Toaster />
      {/* The first entry of every page load shares one key, so tell those apart by path. */}
      <ScrollRestoration getKey={(l) => (l.key === 'default' ? l.pathname : l.key)} />
    </MotionConfig>
  )
}
