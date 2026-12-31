import { Link } from 'react-router'
import portrait from '../assets/surya-yadav.webp'
import { trackLight } from '../lib/hooks'
import { Reveal } from './ui/Reveal'

/* Lucide no longer ships brand marks, so these two are drawn here. */
const LinkedInIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M20.450 20.450h-3.560v-5.570c0-1.330-.020-3.040-1.850-3.040-1.850 0-2.140 1.450-2.140 2.940v5.670H9.350V9h3.410v1.560h.050c.480-.900 1.640-1.850 3.370-1.850 3.600 0 4.270 2.370 4.270 5.460zM5.340 7.430a2.060 2.060 0 1 1 0-4.130 2.060 2.060 0 0 1 0 4.130M7.120 20.450H3.560V9h3.560z" /></svg>
)
const InstagramIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="2.500" y="2.500" width="19" height="19" rx="5.500" /><circle cx="12" cy="12" r="4.300" /><path d="M17.500 6.500h.010" strokeWidth="2.600" /></svg>
)

const SOCIALS = [
  { name: 'LinkedIn', handle: 'Surya Yadav', href: 'https://www.linkedin.com/in/surya-y-b51007218/', Icon: LinkedInIcon, colour: '#0a66c2' },
  { name: 'Instagram', handle: 'sparks__surya731', href: 'https://www.instagram.com/sparks__surya731?bqrl=cnA3OGNubWdscDAz', Icon: InstagramIcon, colour: 'linear-gradient(45deg,#e0672a,#d62976 48%,#8a2fc0)' },
]

export function Creator() {
  return (
    <section id="creator" aria-labelledby="creator-title" className="py-20 md:py-32">
      <div className="wrap">
        <Reveal><h2 id="creator-title" className="text-[clamp(1.3rem,2.6vw,2.1rem)] font-semibold leading-tight">THE PERSON BEHIND THIS EXPERIENCE</h2></Reveal>
        <Reveal className="mt-8 md:mt-12">
          <article onPointerMove={trackLight} className="glass lit grid overflow-hidden rounded-[32px] lg:grid-cols-[minmax(0,26rem)_1fr]">
            <div className="relative grid min-h-[17rem] place-items-center overflow-hidden bg-[linear-gradient(150deg,#0b8fd0,#3340e0_55%,#7a2bd0)] text-white">
              <svg aria-hidden viewBox="0 0 400 400" className="absolute h-[135%] w-[135%] opacity-70" fill="none" stroke="#fff">
                {[110, 145, 182].map((r, i) => <g key={r} className="a-spin" style={{ animationDuration: `${24 + i * 14}s`, animationDirection: i % 2 ? 'reverse' : 'normal' }}><circle cx="200" cy="200" r={r} strokeOpacity=".4" strokeDasharray={i === 1 ? '3 11' : undefined} /><circle cx={200 + r} cy="200" r={7 - i} fill="#9ff1ff" stroke="none" /><circle cx={200 - r} cy="200" r="3" fill="#fff" stroke="none" /></g>)}
              </svg>
              <img src={portrait} alt="Surya Yadav" width={460} height={460} loading="lazy" decoding="async" className="relative size-[11.25rem] rounded-full border-4 border-white/90 object-cover shadow-[0_24px_60px_-12px_rgb(5_5_50/.7)] lg:size-[17rem]" />
            </div>
            <div className="relative p-6 sm:p-10 lg:p-12">
              <h3 className="display text-[clamp(2rem,5.4vw,4.600rem)]">SURYA YADAV</h3>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-lg font-semibold text-accent">
                {['Software Developer', 'Technology Enthusiast', 'Lifelong Learner', 'Dreamer'].map((r) => <li key={r}>{r}</li>)}
              </ul>
              <div className="mt-7 max-w-[60ch] space-y-4 text-lg text-muted">
                <p>I believe that technology, education and opportunities can help people create a better future.</p>
                <p>I created this 2027 experience to celebrate everyone: students, professionals, village communities, city communities, entrepreneurs and dreamers.</p>
                <p className="font-semibold text-ink">Because every person has a story, every dream deserves respect, and every new year brings another opportunity.</p>
              </div>
              <ul className="mt-9 grid gap-3 sm:grid-cols-2">
                {SOCIALS.map(({ name, handle, href, Icon, colour }) => (
                  <li key={name}>
                    <a href={href} target="_blank" rel="noopener noreferrer" className="group flex min-h-16 items-center gap-4 rounded-2xl border border-line bg-solid p-3 transition duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-[0_18px_40px_-18px_#5a4bff]">
                      <span className="grid size-12 shrink-0 place-items-center rounded-xl text-white transition duration-300 group-hover:-rotate-6 group-hover:scale-110" style={{ background: colour }}><Icon /></span>
                      <span className="min-w-0"><span className="block font-bold leading-tight">{name}</span><span className="block text-[0.95rem] text-muted [overflow-wrap:anywhere]">{handle}</span></span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </Reveal>
        <Reveal><p className="mt-12 max-w-[32ch] text-[clamp(1.3rem,2.6vw,2.1rem)] font-semibold leading-snug">Created with passion for everyone who believes in a better tomorrow.</p></Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-6 text-[0.98rem] text-muted">
        <p>© 2027 Surya Yadav. All Rights Reserved.</p>
        <div className="flex items-center gap-1">
          <Link to="/" className="flex min-h-11 items-center px-3 font-medium hover:text-ink">Home</Link>
          {SOCIALS.map(({ name, href, Icon }) => <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${name} (opens in a new tab)`} className="grid size-11 place-items-center rounded-full transition hover:-translate-y-0.5 hover:text-accent"><Icon size={21} /></a>)}
        </div>
      </div>
    </footer>
  )
}
