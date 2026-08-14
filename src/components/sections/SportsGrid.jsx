import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'
import { RevealGroup, revealItem } from '../ui/Reveal'
import SpotCard from '../ui/SpotCard'
import Poster from '../ui/Poster'
import Tag from '../ui/Tag'
import Button from '../ui/Button'
import { sports } from '../../data'
import { icon } from '../../lib/icons'

/**
 * İdman növləri şəbəkəsi.
 * `featured` növlər böyük kart, qalanları kompakt sətir kimi göstərilir.
 */
export default function SportsGrid({ items = sports.items, showHeading = true, limit }) {
  const list = limit ? items.slice(0, limit) : items
  const featured = list.filter((s) => s.featured)
  const rest = list.filter((s) => !s.featured)

  return (
    <section id="idman-novleri" className="bg-section relative overflow-hidden py-20 lg:py-28">
      <div className="navy-glow pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        {showHeading && (
          <SectionHeading
            number={sports.number}
            eyebrow={sports.eyebrow}
            title={sports.title}
            intro={sports.intro}
          />
        )}

        {/* Böyük kartlar */}
        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((sport) => (
            <motion.div key={sport.slug} variants={revealItem}>
              <SpotCard
                as={Link}
                to={`/idman-novleri/${sport.slug}`}
                className="group border-line-subtle rounded-card bg-card hover:border-gold/50 relative block h-full overflow-hidden border transition-colors"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Poster
                    src={`/images/sports/${sport.slug}.jpg`}
                    alt={sport.name}
                    seed={sport.slug}
                    icon={icon(sport.icon)}
                    label={sport.short}
                  />
                  <div
                    className="from-card absolute inset-0 bg-gradient-to-t via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute top-4 left-4">
                    <Tag tone="overlay">{sports.groupsShort[sport.group]}</Tag>
                  </span>
                </div>

                <div className="relative z-10 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-fg group-hover:text-accent-text text-lg font-semibold transition-colors">
                      {sport.name}
                    </h3>
                    <ArrowUpRight
                      className="text-fg-muted group-hover:text-accent-text mt-1 size-4 shrink-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-fg-muted mt-2 line-clamp-3 text-sm leading-relaxed">
                    {sport.description}
                  </p>
                </div>
              </SpotCard>
            </motion.div>
          ))}
        </RevealGroup>

        {/* Kompakt sətirlər */}
        <RevealGroup className="border-line-subtle mt-5 grid gap-px overflow-hidden sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((sport) => (
            <motion.div key={sport.slug} variants={revealItem}>
              <SpotCard
                as={Link}
                to={`/idman-novleri/${sport.slug}`}
                className="group border-line-subtle rounded-card bg-card/50 hover:border-gold/50 hover:bg-card flex h-full items-center justify-between gap-3 border p-4 transition-colors"
              >
                <div className="relative z-10 min-w-0">
                  <h3 className="text-fg group-hover:text-accent-text truncate text-sm font-semibold transition-colors">
                    {sport.name}
                  </h3>
                  <p className="text-fg-muted mt-0.5 truncate text-xs">{sport.short}</p>
                </div>
                <ArrowUpRight
                  className="text-fg-muted group-hover:text-accent-text relative z-10 size-4 shrink-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </SpotCard>
            </motion.div>
          ))}
        </RevealGroup>

        {limit && (
          <div className="mt-10 flex justify-center">
            <Button to="/idman-novleri" variant="outline">
              Bütün idman növləri
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
