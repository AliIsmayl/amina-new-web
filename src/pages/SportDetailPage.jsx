import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import PageHero from '../components/PageHero'
import CtaBand from '../components/sections/CtaBand'
import NotFoundPage from './NotFoundPage'
import Poster from '../components/ui/Poster'
import Reveal, { RevealGroup, revealItem } from '../components/ui/Reveal'
import EventCard from '../components/ui/EventCard'
import Tag from '../components/ui/Tag'
import { usePageTitle } from '../hooks/usePageTitle'
import { events, sports } from '../data'
import { sortByDate } from '../lib/format'
import { icon } from '../lib/icons'

export default function SportDetailPage() {
  const { slug } = useParams()
  const sport = sports.items.find((s) => s.slug === slug)

  usePageTitle(sport?.name ?? 'İdman növü')

  if (!sport) return <NotFoundPage />

  const related = sortByDate(
    events.items.filter((e) => e.sport === sport.name),
    'asc',
  )
  const others = sports.items.filter((s) => s.slug !== slug).slice(0, 5)

  return (
    <>
      <PageHero
        eyebrow={sports.groups[sport.group]}
        title={sport.name}
        intro={sport.description}
        breadcrumbs={[{ label: 'İdman növləri', href: '/idman-novleri' }, { label: sport.name }]}
      />

      <section className="bg-base relative overflow-hidden py-16 lg:py-24">
        <div
          className="field-grid pointer-events-none absolute inset-0 opacity-50"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
            <div>
              <Reveal className="group rounded-card border-line-subtle relative aspect-[16/9] overflow-hidden border">
                <Poster
                  src={`/images/sports/${sport.slug}.jpg`}
                  alt={sport.name}
                  seed={sport.slug}
                  icon={icon(sport.icon)}
                  label={sport.short}
                />
              </Reveal>

              <Reveal delay={0.1} className="mt-10">
                <h2 className="text-fg text-2xl font-semibold">{sport.short}</h2>
                <p className="text-fg-muted mt-4 leading-relaxed text-pretty">{sport.description}</p>
              </Reveal>

              {related.length > 0 && (
                <div className="mt-14">
                  <Reveal>
                    <h2 className="text-fg text-xl font-semibold">Bu növ üzrə yarışlar</h2>
                  </Reveal>
                  <RevealGroup className="mt-6 grid gap-4">
                    {related.map((event) => (
                      <motion.div key={event.slug} variants={revealItem}>
                        <EventCard event={event} />
                      </motion.div>
                    ))}
                  </RevealGroup>
                </div>
              )}
            </div>

            {/* Yan panel */}
            <aside className="lg:sticky lg:top-28 lg:self-start">
              {sport.facts?.length > 0 && (
                <Reveal className="border-line rounded-card bg-card/60 border p-6">
                  <h2 className="text-fg text-sm font-semibold tracking-[0.16em] uppercase">
                    Qısa məlumat
                  </h2>
                  <dl className="mt-5 space-y-4">
                    {sport.facts.map((fact) => (
                      <div
                        key={fact.label}
                        className="border-line-subtle flex items-center justify-between gap-4 border-b pb-3 last:border-0 last:pb-0"
                      >
                        <dt className="text-fg-muted text-sm">{fact.label}</dt>
                        <dd className="text-accent-text text-sm font-semibold">{fact.value}</dd>
                      </div>
                    ))}
                  </dl>
                </Reveal>
              )}

              <Reveal delay={0.1} className="border-line-subtle rounded-card bg-card/40 mt-5 border p-6">
                <h2 className="text-fg text-sm font-semibold tracking-[0.16em] uppercase">
                  Digər növlər
                </h2>
                <ul className="mt-5 space-y-2.5">
                  {others.map((item) => (
                    <li key={item.slug}>
                      <Link
                        to={`/idman-novleri/${item.slug}`}
                        className="text-fg-muted hover:text-accent-text flex items-center justify-between gap-3 text-sm transition-colors"
                      >
                        <span>{item.name}</span>
                        <Tag tone="muted">{sports.groupsShort[item.group]}</Tag>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/idman-novleri"
                  className="text-accent-text link-underline mt-6 inline-flex items-center gap-2 text-sm font-semibold"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  Bütün idman növləri
                </Link>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      <CtaBand
        title={`${sport.name} ilə maraqlanırsınız?`}
        text="Məşq qrupları, seçmə mərhələləri və bölmələr barədə məlumat üçün yazın."
        secondary={{ label: 'İdmançılar', href: '/idmancilar' }}
      />
    </>
  )
}
