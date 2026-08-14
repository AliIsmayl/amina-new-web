import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { CalendarDays, MapPin } from 'lucide-react'
import PageHero from '../components/PageHero'
import CtaBand from '../components/sections/CtaBand'
import EventCard from '../components/ui/EventCard'
import Countdown from '../components/ui/Countdown'
import FilterBar from '../components/ui/FilterBar'
import Reveal, { RevealGroup, revealItem } from '../components/ui/Reveal'
import Tag from '../components/ui/Tag'
import { usePageTitle } from '../hooks/usePageTitle'
import { useResource } from '../hooks/useResource'
import { eventLevels, events } from '../data'
import { formatRange, isUpcoming, nextEvent, sortByDate } from '../lib/format'

export default function CalendarPage() {
  usePageTitle('Yarış təqvimi')
  const { data } = useResource('events')
  const [tab, setTab] = useState('upcoming')

  const featured = useMemo(() => nextEvent(data), [data])

  const { upcoming, past } = useMemo(
    () => ({
      upcoming: sortByDate(data.filter((e) => isUpcoming(e)), 'asc'),
      past: sortByDate(data.filter((e) => !isUpcoming(e)), 'desc'),
    }),
    [data],
  )

  const visible = tab === 'upcoming' ? upcoming : past

  return (
    <>
      <PageHero
        eyebrow={events.eyebrow}
        title={events.title}
        intro="Respublika və beynəlxalq yarışların cari təqvimi. Keçirilmiş tədbirlərin nəticələri də burada saxlanılır."
        breadcrumbs={[{ label: 'Təqvim' }]}
      />

      {/* Ən yaxın tədbir */}
      {featured && (
        <section className="border-line-subtle bg-section relative overflow-hidden border-b py-14">
          <div className="gold-glow pointer-events-none absolute inset-0" aria-hidden="true" />

          <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
            <Reveal className="border-line rounded-card bg-card/60 flex flex-wrap items-center justify-between gap-8 border p-7 backdrop-blur-sm lg:p-9">
              <div className="min-w-0">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex size-2">
                    <span className="bg-gold live-ping absolute inline-flex size-full rounded-full" />
                    <span className="bg-gold relative inline-flex size-2 rounded-full" />
                  </span>
                  <span className="text-accent-text text-[11px] font-semibold tracking-[0.2em] uppercase">
                    Ən yaxın tədbir
                  </span>
                </div>

                <h2 className="text-fg mt-4 text-2xl font-semibold text-balance lg:text-3xl">
                  {featured.title}
                </h2>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <Tag>{eventLevels[featured.level] ?? featured.level}</Tag>
                  <Tag tone="muted">{featured.sport}</Tag>
                </div>

                <dl className="text-fg-muted mt-5 flex flex-wrap gap-x-8 gap-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="text-gold size-4" aria-hidden="true" />
                    <dd>{formatRange(featured.start, featured.end)}</dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="text-gold size-4" aria-hidden="true" />
                    <dd>
                      {featured.venue}, {featured.city}
                    </dd>
                  </div>
                </dl>
              </div>

              <Countdown target={featured.start} />
            </Reveal>
          </div>
        </section>
      )}

      <section className="bg-base relative overflow-hidden py-16 lg:py-20">
        <div
          className="field-grid pointer-events-none absolute inset-0 opacity-50"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <FilterBar
            label="Tədbir dövrü"
            value={tab}
            onChange={setTab}
            className="mb-10"
            options={[
              { value: 'upcoming', label: 'Yaxın tədbirlər', count: upcoming.length },
              { value: 'past', label: 'Keçirilmiş', count: past.length },
            ]}
          />

          {visible.length === 0 ? (
            <p className="text-fg-muted py-16 text-center text-sm">
              Bu bölmədə hazırda tədbir yoxdur.
            </p>
          ) : (
            <RevealGroup key={tab} className="grid gap-5 lg:grid-cols-2">
              {visible.map((event) => (
                <motion.div key={event.slug} variants={revealItem}>
                  <EventCard event={event} />
                </motion.div>
              ))}
            </RevealGroup>
          )}
        </div>
      </section>

      <CtaBand
        title="Yarışda iştirak etmək istəyirsiniz?"
        text="Qeydiyyat, əsasnamə və iştirak şərtləri barədə məlumat üçün bizimlə əlaqə saxlayın."
        secondary={{ label: 'Mükafatlar', href: '/mukafatlar' }}
      />
    </>
  )
}
