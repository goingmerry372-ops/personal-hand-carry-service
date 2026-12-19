import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck, Send } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useLanguage } from '@/contexts/LanguageContext'
import { portfolioData } from '@/data/portfolioData'
import { cn } from '@/lib/utils'

/**
 * Home — full-bleed hero with the personal intro, trust stats and direct CTAs.
 * The transparent overlay navbar sits on top of this photo, so the top gradient
 * keeps the white nav text crisp while the bottom gradient anchors the copy.
 */
export default function Home() {
  const { lang, t } = useLanguage()
  const { brand, cta, hero, home, trustStats } = portfolioData
  const isMyanmar = lang === 'mm'

  return (
    <section className="relative flex min-h-[100dvh] items-end overflow-hidden bg-slate-950">
      <img
        src={hero.image}
        alt={t(hero.imageAlt)}
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover"
      />

      {/* Subtle top dark gradient keeps the transparent white navbar crisp over the Hero photo */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-black/60 via-black/25 to-transparent"
      />
      {/* Bottom + left gradients anchor the hero copy over bright cloud areas */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-slate-950/10 to-transparent md:from-slate-950/45"
      />

      <div className="safe-x relative mx-auto w-full max-w-6xl pt-28 pb-[max(2rem,env(safe-area-inset-bottom))] md:pb-16 lg:pb-20">
        <div className="max-w-3xl">
          <p
            className={cn(
              'inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/90 ring-1 ring-white/25 backdrop-blur-sm sm:text-xs',
              isMyanmar
                ? 'font-mm leading-relaxed tracking-normal'
                : 'uppercase tracking-[0.16em]',
            )}
          >
            <span className="size-1.5 rounded-full bg-orange-400" aria-hidden="true" />
            {t(hero.eyebrow)}
          </p>

          <h1
            className={cn(
              'mt-5 text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl',
              isMyanmar ? 'font-mm leading-[1.5]' : 'leading-[1.08]',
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
            {t(hero.intro)}
          </p>
        </div>

        <div className="mt-8 max-w-md">
          <p
            className={cn(
              'flex items-center gap-2 text-[11px] font-semibold text-white/65 sm:text-xs',
              isMyanmar
                ? 'font-mm leading-relaxed tracking-normal'
                : 'uppercase tracking-[0.16em]',
            )}
          >
            <span className="h-px w-5 bg-orange-400/70" aria-hidden="true" />
            {t(home.trustLabel)}
          </p>

          <dl className="mt-3 grid grid-cols-2 gap-3">
            {trustStats.map((stat) => (
              <div
                key={stat.id}
                className="rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-md sm:p-4"
              >
                <dt
                  className={cn(
                    'text-[10px] font-semibold text-white/60',
                    isMyanmar
                      ? 'font-mm leading-relaxed tracking-normal normal-case'
                      : 'uppercase tracking-[0.16em]',
                  )}
                >
                  {t(stat.location)}
                </dt>
                <dd
                  className={cn(
                    'mt-1 text-2xl font-semibold text-white sm:text-3xl',
                    isMyanmar && 'font-mm leading-snug',
                  )}
                >
                  {t(stat.value)}
                </dd>
                <dd
                  className={cn(
                    'text-[11px] text-white/65',
                    isMyanmar && 'font-mm leading-relaxed',
                  )}
                >
                  {t(stat.detail)}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <a href={cta.href} target="_blank" rel="noopener noreferrer">
              <Send aria-hidden="true" />
              <span className={cn(isMyanmar && 'font-mm leading-relaxed')}>
                {t(cta.labelLong)}
              </span>
            </a>
          </Button>

          <Button
            asChild
            size="lg"
            variant="outline"
            className="w-full border-white/30 bg-white/10 text-white backdrop-blur-sm hover:border-white/50 hover:bg-white/20 hover:text-white sm:w-auto"
          >
            <Link to={home.secondaryCta.to}>
              <span className={cn(isMyanmar && 'font-mm leading-relaxed')}>
                {t(home.secondaryCta.label)}
              </span>
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>

          <Button
            asChild
            size="lg"
            variant="ghost"
            className="w-full text-white/80 hover:bg-white/10 hover:text-white sm:w-auto"
          >
            <Link to={home.contactCta.to}>
              <span className={cn(isMyanmar && 'font-mm leading-relaxed')}>
                {t(home.contactCta.label)}
              </span>
            </Link>
          </Button>
        </div>

        <p className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-white/60">
          <span className="inline-flex items-center gap-1.5 font-medium text-white/85">
            <BadgeCheck className="size-4 text-orange-300" aria-hidden="true" />
            <span className={cn(isMyanmar && 'font-mm leading-relaxed')}>
              {t(home.missionLabel)}
            </span>
          </span>
          <span aria-hidden="true" className="hidden h-3 w-px bg-white/20 sm:block" />
          <span className={cn(isMyanmar && 'font-mm leading-relaxed')}>{brand.routeLine}</span>
        </p>
      </div>
    </section>
  )
}
