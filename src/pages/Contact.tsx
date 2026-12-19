import { ArrowUpRight, ChevronRight, Clock, MapPin } from 'lucide-react'

import { PageHeader } from '@/components/PageHeader'
import { Reveal } from '@/components/Reveal'
import { SocialIcon } from '@/components/SocialIcon'
import { useLanguage } from '@/contexts/LanguageContext'
import { portfolioData } from '@/data/portfolioData'
import { cn } from '@/lib/utils'

/**
 * Contact — personal portrait card with direct, full-width contact buttons.
 * Mobile / tablet: portrait first, intro and buttons below.
 * Desktop: portrait left, intro + channels right.
 */
export default function Contact() {
  const { lang, t } = useLanguage()
  const { contact, nav, pages } = portfolioData
  const isMyanmar = lang === 'mm'
  const contactLabel = nav.find((item) => item.id === 'contact')?.label ?? pages.contact.title

  return (
    <section className="bg-white">
      <div className="safe-x mx-auto w-full max-w-6xl pt-28 pb-16 md:pt-32 md:pb-20 lg:pt-36 lg:pb-24">
        <div className="grid items-center gap-8 md:gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal className="order-1">
            <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-orange-100 via-slate-50 to-slate-100"
              />
              <img
                src={contact.portrait}
                alt={t(contact.portraitAlt)}
                loading="eager"
                className="relative aspect-[4/5] w-full rounded-2xl object-cover shadow-[0_30px_60px_-30px_rgba(15,23,42,0.45)] ring-1 ring-slate-900/5"
              />
            </div>
          </Reveal>

          <Reveal delay={100} className="order-2">
            <PageHeader
              eyebrow={t(contactLabel)}
              title={t(contact.heading)}
              note={t(contact.note)}
              isMyanmar={isMyanmar}
            />

            <p
              className={cn(
                'mt-7 text-[11px] font-semibold text-slate-400',
                isMyanmar
                  ? 'font-mm leading-relaxed tracking-normal'
                  : 'uppercase tracking-[0.16em]',
              )}
            >
              {t(contact.channelsTitle)}
            </p>

            <ul className="mt-3 space-y-3">
              {contact.channels.map((channel) => (
                <li key={channel.id}>
                  <a
                    href={channel.href}
                    target={channel.external ? '_blank' : undefined}
                    rel={channel.external ? 'noopener noreferrer' : undefined}
                    className={cn(
                      'group flex items-center gap-3 rounded-2xl px-4 py-3.5 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2',
                      channel.primary
                        ? 'bg-orange-600 text-white shadow-sm hover:bg-orange-700'
                        : 'border border-slate-200 bg-white text-slate-900 hover:border-orange-200 hover:bg-orange-50/60',
                    )}
                  >
                    <span
                      className={cn(
                        'flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors',
                        channel.primary
                          ? 'bg-white/15 text-white'
                          : 'bg-slate-100 text-slate-600 group-hover:bg-orange-100 group-hover:text-orange-700',
                      )}
                    >
                      <SocialIcon name={channel.icon} className="size-5" />
                    </span>

                    <span className="flex min-w-0 flex-1 flex-col">
                      <span
                        className={cn(
                          'text-sm font-semibold',
                          isMyanmar && 'font-mm leading-relaxed',
                        )}
                      >
                        {t(channel.label)}
                      </span>
                      <span
                        className={cn(
                          'truncate text-xs',
                          channel.primary ? 'text-white/75' : 'text-slate-500',
                          isMyanmar && 'font-mm leading-relaxed',
                        )}
                      >
                        {channel.value}
                      </span>
                    </span>

                    {channel.external ? (
                      <ArrowUpRight
                        aria-hidden="true"
                        className={cn(
                          'size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5',
                          channel.primary ? 'text-white/70' : 'text-slate-400',
                        )}
                      />
                    ) : (
                      <ChevronRight
                        aria-hidden="true"
                        className={cn(
                          'size-4 shrink-0 transition-transform group-hover:translate-x-0.5',
                          channel.primary ? 'text-white/70' : 'text-slate-400',
                        )}
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 space-y-2.5 border-t border-slate-100 pt-5">
              <p className="flex items-start gap-2 text-sm text-slate-500">
                <Clock className="mt-0.5 size-4 shrink-0 text-orange-500" aria-hidden="true" />
                <span className={cn(isMyanmar && 'font-mm leading-relaxed')}>
                  {t(contact.availability)}
                </span>
              </p>
              <p className="flex items-start gap-2 text-sm text-slate-500">
                <MapPin className="mt-0.5 size-4 shrink-0 text-orange-500" aria-hidden="true" />
                <span className={cn(isMyanmar && 'font-mm leading-relaxed')}>
                  {t(contact.locationNote)}
                </span>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
