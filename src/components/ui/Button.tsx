import type { ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'glass' | 'white' | 'outline'

const LOOK: Record<Variant, string> = {
  primary:
    'text-white bg-[linear-gradient(100deg,#1f63ff,#7a3cff)] shadow-[0_10px_36px_-10px_#5a4bff] hover:shadow-[0_14px_46px_-8px_#5a4bff] hover:brightness-110',
  glass: 'glass text-ink hover:border-accent',
  white: 'bg-white text-[#15126b] hover:bg-[#dfe6ff]',
  outline: 'border border-white/50 text-white hover:bg-white/15',
}

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
}

export function Button({ variant = 'primary', className = '', type = 'button', ...rest }: Props) {
  return (
    <button
      type={type}
      className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-3 text-base font-semibold leading-tight transition duration-200 active:scale-[.97] disabled:opacity-50 ${LOOK[variant]} ${className}`}
      {...rest}
    />
  )
}
