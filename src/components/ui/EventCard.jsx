import { CalendarDays, MapPin, Trophy } from 'lucide-react'
import SpotCard from './SpotCard'
import Tag from './Tag'
import { eventLevels } from '../../data'
import { MONTHS_SHORT, formatRange, isUpcoming, toDate } from '../../lib/format'

/**
 * Yarış kartı — həm ana səhifədə, həm təqvim səhifəsində istifadə olunur.
 * Keçmiş tədbirlər solğunlaşır və nəticə etiketi ilə göstərilir.
 */
export default function EventCard({ event, className = '' }) {
  const upcoming = isUpcoming(event)
  const date = toDate(event.start)

  return (
    <SpotCard
      className={`group border-line-subtle rounded-card bg-card hover:border-gold/50 relative overflow-hidden border transition-colors ${
        upcoming ? '' : 'opacity-80 hover:opacity-100'
      } ${className}`}
    >
      <div className="relative z-10 flex gap-5 p-5 sm:p-6">
        {/* Tarix bloku */}
        <div
          className={`rounded-soft flex size-16 shrink-0 flex-col items-center justify-center border ${
            upcoming ? 'border-gold/40 bg-gold/10' : 'border-line-subtle bg-elevated'
          }`}
        >
          <span
            className={`text-2xl leading-none font-bold ${upcoming ? 'text-accent-text' : 'text-fg-muted'}`}
          >
            {date.getDate()}
          </span>
          <span className="text-fg-muted mt-1 text-[10px] font-semibold tracking-[0.1em] uppercase">
            {MONTHS_SHORT[date.getMonth()]}
          </span>
        </div>

        {/* Məzmun */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Tag tone={upcoming ? 'gold' : 'muted'}>{eventLevels[event.level] ?? event.level}</Tag>
            <Tag tone="muted">{event.sport}</Tag>
            {!upcoming && (
              <span className="text-fg-muted text-[11px] font-medium tracking-[0.1em] uppercase">
                Keçirilib
              </span>
            )}
          </div>

          <h3 className="text-fg group-hover:text-accent-text mt-3 text-lg leading-snug font-semibold text-balance transition-colors">
            {event.title}
          </h3>

          {event.description && (
            <p className="text-fg-muted mt-2 line-clamp-2 text-sm leading-relaxed">
              {event.description}
            </p>
          )}

          <dl className="text-fg-muted mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs">
            <div className="flex items-center gap-2">
              <CalendarDays className="text-gold size-3.5 shrink-0" aria-hidden="true" />
              <dd>{formatRange(event.start, event.end)}</dd>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="text-gold size-3.5 shrink-0" aria-hidden="true" />
              <dd>
                {event.venue}, {event.city}
              </dd>
            </div>
            {event.result && (
              <div className="flex items-center gap-2">
                <Trophy className="text-gold size-3.5 shrink-0" aria-hidden="true" />
                <dd className="text-accent-text font-semibold">{event.result}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </SpotCard>
  )
}
