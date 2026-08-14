import { Medal } from 'lucide-react'
import Poster from './Poster'
import SpotCard from './SpotCard'

const MEDAL_COLORS = {
  gold: 'var(--color-chart-gold)',
  silver: 'var(--color-chart-silver)',
  bronze: 'var(--color-chart-bronze)',
}

/**
 * Şəxs kartı — idmançı, məşqçi, hakim, rəhbərlik üçün eyni forma.
 * `variant="portrait"` şəkilli böyük kart, `variant="row"` kompakt sətir.
 */
export default function PersonCard({ person, variant = 'portrait' }) {
  const meta = [person.role, person.category, person.sport, person.weight, person.region].filter(
    Boolean,
  )

  if (variant === 'row') {
    return (
      <SpotCard className="group border-line-subtle rounded-card bg-card/50 hover:border-gold/40 h-full border p-5 transition-colors">
        <div className="relative z-10 flex items-center gap-4">
          <div className="size-12 shrink-0 overflow-hidden rounded-full">
            <Poster src={person.photo} alt={person.name} seed={person.name} />
          </div>
          <div className="min-w-0">
            <h3 className="text-fg group-hover:text-accent-text truncate font-semibold transition-colors">
              {person.name}
            </h3>
            <p className="text-fg-muted mt-0.5 truncate text-sm">
              {person.role ?? person.category ?? person.sport}
            </p>
            {person.region && (
              <p className="text-fg-muted mt-0.5 truncate text-xs opacity-70">{person.region}</p>
            )}
          </div>
        </div>
      </SpotCard>
    )
  }

  return (
    <SpotCard className="group border-line-subtle rounded-card bg-card hover:border-gold/50 flex h-full flex-col overflow-hidden border transition-colors">
      <div className="relative aspect-[3/4] overflow-hidden">
        <Poster
          src={person.photo}
          alt={person.name}
          seed={person.name}
          imgClassName="photo-portrait"
        />
        <div
          className="from-card absolute inset-0 bg-gradient-to-t via-transparent to-transparent"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 flex flex-1 flex-col p-5">
        <h3 className="text-fg group-hover:text-accent-text text-base font-semibold transition-colors">
          {person.name}
        </h3>
        <p className="text-accent-text mt-1 text-sm">{person.role ?? person.category}</p>

        {meta.length > 0 && (
          <p className="text-fg-muted mt-2 text-xs">
            {[person.sport, person.weight, person.region].filter(Boolean).join(' · ')}
          </p>
        )}

        {person.bio && (
          <p className="text-fg-muted mt-3 flex-1 text-sm leading-relaxed">{person.bio}</p>
        )}

        {person.medals && (
          <dl className="border-line-subtle mt-4 flex gap-4 border-t pt-4">
            {Object.entries(person.medals).map(([key, value]) => (
              <div key={key} className="flex items-center gap-1.5">
                <Medal
                  className="size-3.5"
                  style={{ color: MEDAL_COLORS[key] }}
                  aria-hidden="true"
                />
                <dt className="sr-only">{key}</dt>
                <dd className="text-fg text-sm font-semibold tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </SpotCard>
  )
}
