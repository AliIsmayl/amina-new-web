import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import PageHero from '../components/PageHero'
import CtaBand from '../components/sections/CtaBand'
import Loader from '../components/Loader'
import PersonCard from '../components/ui/PersonCard'
import FilterBar from '../components/ui/FilterBar'
import { RevealGroup, revealItem } from '../components/ui/Reveal'
import { usePageTitle } from '../hooks/usePageTitle'
import { useResource } from '../hooks/useResource'
import { athletes, coaches, referees } from '../data'

const CONFIG = {
  athletes: { meta: athletes, variant: 'portrait', crumb: 'İdmançılar' },
  coaches: { meta: coaches, variant: 'row', crumb: 'Məşqçilər' },
  referees: { meta: referees, variant: 'row', crumb: 'Hakimlər' },
}

/** İdmançılar / məşqçilər / hakimlər — eyni səhifə, fərqli resurs. */
export default function PeoplePage({ kind }) {
  const { meta, variant, crumb } = CONFIG[kind]
  const { data, loading, error } = useResource(kind)
  const [filter, setFilter] = useState('all')

  usePageTitle(crumb)

  const sports = useMemo(() => {
    const set = new Set(data.map((p) => p.sport).filter(Boolean))
    return [...set]
  }, [data])

  const visible = useMemo(
    () => (filter === 'all' ? data : data.filter((p) => p.sport === filter)),
    [data, filter],
  )

  return (
    <>
      <PageHero
        eyebrow={meta.eyebrow}
        title={meta.title}
        intro={meta.intro}
        breadcrumbs={[{ label: crumb }]}
      />

      <section className="bg-base relative overflow-hidden py-16 lg:py-20">
        <div
          className="field-grid pointer-events-none absolute inset-0 opacity-50"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          {sports.length > 1 && (
            <FilterBar
              options={[{ value: 'all', label: 'Hamısı' }, ...sports.map((s) => ({ value: s, label: s }))]}
              value={filter}
              onChange={setFilter}
              className="mb-10"
            />
          )}

          {loading && <Loader full={false} />}

          {error && (
            <p className="text-fg-muted py-16 text-center text-sm">
              Məlumatlar yüklənmədi. Bir azdan yenidən cəhd edin.
            </p>
          )}

          {!loading && !error && visible.length === 0 && (
            <p className="text-fg-muted py-16 text-center text-sm">Bu bölmə üzrə məlumat yoxdur.</p>
          )}

          <RevealGroup
            key={filter}
            className={
              variant === 'portrait'
                ? 'grid gap-5 sm:grid-cols-2 lg:grid-cols-4'
                : 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3'
            }
          >
            {visible.map((person, i) => (
              <motion.div key={`${person.name}-${i}`} variants={revealItem}>
                <PersonCard person={person} variant={variant} />
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CtaBand
        title="Komandamıza qoşulun"
        text="Seçmə mərhələləri, məşq qrafiki və qeydiyyat barədə məlumat üçün bizimlə əlaqə saxlayın."
        secondary={{ label: 'Yarış təqvimi', href: '/teqvim' }}
      />
    </>
  )
}
