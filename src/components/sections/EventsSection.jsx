import { motion } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'
import { RevealGroup, revealItem } from '../ui/Reveal'
import EventCard from '../ui/EventCard'
import Button from '../ui/Button'
import { events } from '../../data'
import { isUpcoming, sortByDate } from '../../lib/format'

/** Ana səhifə üçün yaxın tədbirlərin qısa siyahısı. */
export default function EventsSection({ limit = 4 }) {
  const upcoming = sortByDate(
    events.items.filter((event) => isUpcoming(event)),
    'asc',
  ).slice(0, limit)
  const list = upcoming.length ? upcoming : sortByDate(events.items, 'desc').slice(0, limit)

  return (
    <section id="teqvim" className="bg-base relative overflow-hidden py-20 lg:py-28">
      <div className="field-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            number={events.number}
            eyebrow={events.eyebrow}
            title="Yaxın tədbirlər"
            intro={events.intro}
          />
          <Button to="/teqvim" variant="outline" className="hidden sm:inline-flex">
            Tam təqvim
          </Button>
        </div>

        <RevealGroup className="mt-12 grid gap-5 lg:grid-cols-2">
          {list.map((event) => (
            <motion.div key={event.slug} variants={revealItem}>
              <EventCard event={event} />
            </motion.div>
          ))}
        </RevealGroup>

        <div className="mt-10 flex justify-center sm:hidden">
          <Button to="/teqvim" variant="outline">
            Tam təqvim
          </Button>
        </div>
      </div>
    </section>
  )
}
