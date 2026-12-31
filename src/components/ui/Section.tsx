import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface Props {
  id: string
  title: string
  intro?: string
  /** 1 when this section opens its page. */
  level?: 1 | 2
  className?: string
  children: ReactNode
}

export function Section({ id, title, intro, level = 2, className = '', children }: Props) {
  const Heading = level === 1 ? 'h1' : 'h2'
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative ${level === 1 ? 'pb-20 pt-32 md:pb-32 md:pt-40' : 'py-20 md:py-32'} ${className}`}>
      <div className="wrap">
        <Reveal className="mb-10 grid gap-5 md:mb-16 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-16">
          <Heading id={`${id}-title`} className="display text-[clamp(1.75rem,4.6vw,4rem)]">
            {title}
          </Heading>
          {intro && <p className="max-w-[52ch] text-lg text-muted">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}
