import { useState, type ReactNode } from 'react'
import { Plus } from 'lucide-react'
import { trackLight } from '../../lib/hooks'

interface Props {
  front: ReactNode
  back: ReactNode
  /** The line beside the close mark on the open side. */
  footer?: ReactNode
  className?: string
}

/** A card whose hidden message opens as a circle from the point that was clicked. */
export function RevealCard({ front, back, footer, className = 'min-h-[23rem] p-6 md:p-8' }: Props) {
  const [open, setOpen] = useState(false)
  const [origin, setOrigin] = useState('50% 50%')

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (e.detail > 0) {
      const r = e.currentTarget.getBoundingClientRect()
      setOrigin(`${e.clientX - r.left}px ${e.clientY - r.top}px`)
    } else setOrigin('50% 50%')
    setOpen(!open)
  }

  return (
    <button type="button" aria-expanded={open} onClick={toggle} onPointerMove={trackLight} className="glass lit group grid h-full w-full overflow-hidden rounded-[28px] text-left">
      <span aria-hidden={open} className={`relative flex flex-col [grid-area:1/1] ${className}`}>
        {front}
      </span>
      <span
        aria-hidden={!open}
        style={{ clipPath: `circle(${open ? '150%' : '0%'} at ${origin})` }}
        className={`relative flex flex-col bg-[linear-gradient(135deg,#1746d8,#5a22c8)] text-white transition-[clip-path] duration-700 ease-out [grid-area:1/1] ${className}`}
      >
        {back}
        <span className={`mt-auto flex items-end justify-between gap-4 pt-5 ${footer ? 'border-t border-white/30' : ''}`}>
          <span className="font-semibold">{footer}</span>
          <Plus size={24} className="shrink-0 rotate-45" />
        </span>
      </span>
    </button>
  )
}

export const PlusMark = () => (
  <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line transition duration-300 group-hover:rotate-90 group-hover:border-accent group-hover:text-accent"><Plus size={20} /></span>
)
