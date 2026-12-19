import { PagePlaceholder } from '@/components/PagePlaceholder'
import { useLanguage } from '@/contexts/LanguageContext'
import { portfolioData } from '@/data/portfolioData'

/** Contact — Milestone 1 placeholder shell (portrait card and direct buttons arrive next). */
export default function Contact() {
  const { lang, t } = useLanguage()
  const { nav, pages } = portfolioData
  const isMyanmar = lang === 'mm'
  const contactLabel = nav.find((item) => item.id === 'contact')?.label ?? pages.contact.title

  return (
    <PagePlaceholder
      eyebrow={t(contactLabel)}
      title={t(pages.contact.title)}
      note={t(pages.contact.note)}
      isMyanmar={isMyanmar}
    >
      {/* Skeleton hint of the upcoming portrait + intro layout (mobile stack / desktop 2 columns) */}
      <div
        aria-hidden="true"
        className="mt-10 grid gap-6 md:mt-12 md:grid-cols-2 md:items-center md:gap-8 lg:gap-12"
      >
        <div className="mx-auto aspect-[4/5] w-full max-w-[15rem] rounded-3xl border border-dashed border-slate-200 bg-slate-50/80 md:max-w-[17rem] lg:max-w-[19rem]" />
        <div className="space-y-3.5">
          <div className="h-11 w-full rounded-full bg-slate-900/90" />
          <div className="h-11 w-full rounded-full border border-slate-200 bg-white" />
          <div className="h-11 w-full rounded-full border border-slate-200 bg-white" />
        </div>
      </div>
    </PagePlaceholder>
  )
}
