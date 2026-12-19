import { type ReactNode } from 'react'

import { cn } from '@/lib/utils'

interface PagePlaceholderProps {
  eyebrow: string
  title: string
  note: string
  isMyanmar: boolean
  /** Optional placeholder skeleton that hints at the upcoming page layout. */
  children?: ReactNode
}

/**
 * Clean Milestone 1 placeholder shell for inner pages (`/services`, `/contact`).
 * Provides the top offset needed under the fixed frosted navbar on mobile, tablet and desktop.
 */
export function PagePlaceholder({
  eyebrow,
  title,
  note,
  isMyanmar,
  children,
}: PagePlaceholderProps) {
  return (
    <section className="bg-white">
      <div className="safe-x mx-auto flex min-h-[78dvh] w-full max-w-6xl flex-col justify-center pt-28 pb-16 md:min-h-[76dvh] md:pt-32 lg:min-h-[80dvh] lg:pt-36 lg:pb-20">
        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-[11px] font-semibold text-orange-700 ring-1 ring-orange-100 sm:text-xs">
          <span className="size-1.5 rounded-full bg-orange-500" aria-hidden="true" />
          <span
            className={cn(
              isMyanmar
                ? 'font-mm leading-relaxed tracking-normal normal-case'
                : 'uppercase tracking-[0.16em]',
            )}
          >
            {eyebrow}
          </span>
        </span>

        <h1
          className={cn(
            'mt-5 max-w-3xl text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl md:text-5xl',
            isMyanmar ? 'font-mm leading-[1.6]' : 'leading-tight',
          )}
        >
          {title}
        </h1>

        <p
          className={cn(
            'mt-4 max-w-xl text-base text-slate-500 md:text-lg',
            isMyanmar ? 'font-mm leading-relaxed' : 'leading-relaxed',
          )}
        >
          {note}
        </p>

        {children}
      </div>
    </section>
  )
}
