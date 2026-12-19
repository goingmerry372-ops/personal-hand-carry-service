import { PagePlaceholder } from '@/components/PagePlaceholder'
import { useLanguage } from '@/contexts/LanguageContext'
import { portfolioData } from '@/data/portfolioData'

/** Services — Milestone 1 placeholder shell (story rows arrive in the next milestone). */
export default function Services() {
  const { lang, t } = useLanguage()
  const { nav, pages } = portfolioData
  const isMyanmar = lang === 'mm'
  const servicesLabel = nav.find((item) => item.id === 'services')?.label ?? pages.services.title

  return (
    <PagePlaceholder
      eyebrow={t(servicesLabel)}
      title={t(pages.services.title)}
      note={t(pages.services.note)}
      isMyanmar={isMyanmar}
    >
      {/* Skeleton hint of the upcoming speech + photo rows (mobile stack / tablet+ 2 columns) */}
      <div
        aria-hidden="true"
        className="mt-10 grid gap-4 md:mt-12 md:grid-cols-2 md:gap-8 lg:gap-12"
      >
        <div className="h-44 rounded-3xl border border-dashed border-slate-200 bg-slate-50/80 md:h-56 lg:h-64" />
        <div className="flex flex-col justify-center gap-3 rounded-3xl border border-dashed border-slate-200 bg-white p-6 md:p-8">
          <div className="h-3 w-24 rounded-full bg-orange-100" />
          <div className="h-3 w-full rounded-full bg-slate-100" />
          <div className="h-3 w-11/12 rounded-full bg-slate-100" />
          <div className="h-3 w-3/4 rounded-full bg-slate-100" />
        </div>
      </div>
    </PagePlaceholder>
  )
}
