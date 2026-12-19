import { useLanguage } from '@/contexts/LanguageContext'
import { portfolioData } from '@/data/portfolioData'
import { cn } from '@/lib/utils'

/**
 * Home — Milestone 1 placeholder.
 * Renders the full-bleed hero photo with readability gradients so the transparent overlay
 * navbar can be verified on `/`. Full hero content (intro, trust badges, CTAs) comes next.
 */
export default function Home() {
  const { lang, t } = useLanguage()
  const { hero, pages } = portfolioData
  const isMyanmar = lang === 'mm'

  return (
    <section className="relative flex min-h-[100dvh] items-end overflow-hidden bg-slate-900">
      <img
        src={hero.image}
        alt={t(hero.imageAlt)}
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover"
      />

      {/* Subtle top dark gradient keeps the transparent white navbar crisp over the Hero photo */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-black/50 to-transparent"
      />
      {/* Bottom gradient anchors the placeholder copy over bright cloud areas */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent"
      />

      <div className="safe-x relative mx-auto w-full max-w-6xl pt-32 pb-14 md:pb-18 lg:pb-24">
        <p
          className={cn(
            'inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/90 ring-1 ring-white/25 backdrop-blur-sm sm:text-xs',
            isMyanmar
              ? 'font-mm leading-relaxed tracking-normal'
              : 'uppercase tracking-[0.16em]',
          )}
        >
          <span className="size-1.5 rounded-full bg-orange-400" aria-hidden="true" />
          {t(pages.home.title)}
        </p>

        <h1
          className={cn(
            'mt-5 max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl',
            isMyanmar ? 'font-mm leading-[1.55]' : 'leading-[1.08]',
          )}
        >
          {t(hero.title)}
        </h1>

        <p
          className={cn(
            'mt-4 max-w-2xl text-sm text-white/80 sm:text-base md:text-lg',
            isMyanmar ? 'font-mm leading-relaxed' : 'leading-relaxed',
          )}
        >
          {t(pages.home.note)}
        </p>
      </div>
    </section>
  )
}
