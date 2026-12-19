import { Link } from 'react-router-dom'
import { ArrowRight, Send } from 'lucide-react'

import { PageHeader } from '@/components/PageHeader'
import { Reveal } from '@/components/Reveal'
import { ServiceStoryRow } from '@/components/ServiceStoryRow'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/contexts/LanguageContext'
import { portfolioData } from '@/data/portfolioData'
import { cn } from '@/lib/utils'

/**
 * Services — alternating speech + photo story rows.
 * Mobile stacks speech first, photo below; desktop alternates left/right in two columns.
 */
export default function Services() {
  const { lang, t } = useLanguage()
  const { cta, nav, pages, servicesPage, stories } = portfolioData
  const isMyanmar = lang === 'mm'
  const servicesLabel = nav.find((item) => item.id === 'services')?.label ?? pages.services.title

  return (
    <div className="bg-white">
      <section className="safe-x mx-auto w-full max-w-6xl pt-28 pb-10 md:pt-32 md:pb-14 lg:pt-36">
        <Reveal>
          <PageHeader
            eyebrow={t(servicesLabel)}
            title={t(pages.services.title)}
            note={t(pages.services.note)}
            isMyanmar={isMyanmar}
          />
        </Reveal>
      </section>

      <section
        aria-label={t(pages.services.title)}
        className="safe-x mx-auto w-full max-w-6xl pb-14 md:pb-20"
      >
        <div className="space-y-12 md:space-y-16 lg:space-y-20">
          {stories.map((story, index) => (
            <ServiceStoryRow
              key={story.id}
              index={index}
              title={t(story.title)}
              speech={t(story.speech)}
              image={story.image}
              imageAlt={t(story.imageAlt)}
              reverse={index % 2 === 1}
              isMyanmar={isMyanmar}
            />
          ))}
        </div>
      </section>

      <section className="safe-x mx-auto w-full max-w-6xl pb-16 md:pb-20 lg:pb-24">
        <Reveal>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 px-6 py-10 text-center md:px-10 md:py-12">
            <h2
              className={cn(
                'text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl',
                isMyanmar ? 'font-mm leading-[1.55]' : 'leading-tight',
              )}
            >
              {t(servicesPage.outroTitle)}
            </h2>

            <p
              className={cn(
                'mx-auto mt-3 max-w-xl text-sm text-slate-600 sm:text-base',
                isMyanmar ? 'font-mm leading-relaxed' : 'leading-relaxed',
              )}
            >
              {t(servicesPage.outroNote)}
            </p>

            <div className="mt-7 flex flex-col items-stretch justify-center gap-2.5 sm:flex-row sm:items-center">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a href={cta.href} target="_blank" rel="noopener noreferrer">
                  <Send aria-hidden="true" />
                  <span className={cn(isMyanmar && 'font-mm leading-relaxed')}>
                    {t(cta.labelLong)}
                  </span>
                </a>
              </Button>

              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
                <Link to="/contact">
                  <span className={cn(isMyanmar && 'font-mm leading-relaxed')}>
                    {t(servicesPage.contactLabel)}
                  </span>
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
