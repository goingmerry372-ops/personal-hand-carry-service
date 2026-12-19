import { Reveal } from '@/components/Reveal'
import { cn } from '@/lib/utils'

interface ServiceStoryRowProps {
  /** Position in the story list, rendered as a small "01 / 04" style marker. */
  index: number
  title: string
  speech: string
  image: string
  imageAlt: string
  /** Desktop only: place the photo on the left and the speech on the right. */
  reverse?: boolean
  isMyanmar: boolean
}

/**
 * Reusable speech + photo pair.
 * Mobile / small tablet: speech first, photo below (DOM order).
 * Desktop: two columns, alternating left/right via `lg:order-*` so mobile stays speech-first.
 */
export function ServiceStoryRow({
  index,
  title,
  speech,
  image,
  imageAlt,
  reverse = false,
  isMyanmar,
}: ServiceStoryRowProps) {
  return (
    <article className="grid items-center gap-6 md:gap-8 lg:grid-cols-2 lg:gap-14">
      <Reveal className={cn('flex flex-col', reverse && 'lg:order-2')}>
        <span
          aria-hidden="true"
          className={cn(
            'inline-flex w-fit items-center gap-2 text-xs font-semibold text-orange-600',
            isMyanmar ? 'font-mm leading-relaxed' : 'uppercase tracking-[0.2em]',
          )}
        >
          <span className="h-px w-6 bg-orange-300" />
          {String(index + 1).padStart(2, '0')}
        </span>

        <h2
          className={cn(
            'mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl',
            isMyanmar ? 'font-mm leading-[1.55]' : 'leading-snug',
          )}
        >
          {title}
        </h2>

        <p
          className={cn(
            'mt-3 max-w-xl text-sm text-slate-600 sm:text-base md:text-lg',
            isMyanmar ? 'font-mm leading-relaxed' : 'leading-relaxed',
          )}
        >
          {speech}
        </p>
      </Reveal>

      <Reveal delay={120} className={cn(reverse && 'lg:order-1')}>
        <div className="overflow-hidden rounded-3xl bg-slate-100 shadow-[0_24px_60px_-32px_rgba(15,23,42,0.45)] ring-1 ring-slate-900/5">
          <img
            src={image}
            alt={imageAlt}
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
          />
        </div>
      </Reveal>
    </article>
  )
}
