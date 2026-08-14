import { motion } from 'framer-motion'
import PageHero from '../components/PageHero'
import CtaBand from '../components/sections/CtaBand'
import PersonCard from '../components/ui/PersonCard'
import { RevealGroup, revealItem } from '../components/ui/Reveal'
import { usePageTitle } from '../hooks/usePageTitle'
import { useResource } from '../hooks/useResource'
import { leadership, nationalBanner } from '../data'

export default function LeadershipPage() {
  usePageTitle('Rəhbərlik')
  const { data } = useResource('leadership')

  return (
    <>
      <PageHero
        eyebrow={leadership.eyebrow}
        title={leadership.title}
        breadcrumbs={[{ label: 'Assosiasiya', href: '/haqqimizda' }, { label: 'Rəhbərlik' }]}
      />

      {/* Dövlət rəhbərliyi bandı */}
      <section className="border-line-subtle bg-light relative overflow-hidden border-b py-14">
        <div className="field-grid-light pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-5xl gap-8 px-5 sm:grid-cols-2 lg:px-8">
          {nationalBanner.map((person, i) => (
            <motion.div
              key={person.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="text-center"
            >
              <p className="text-light-fg text-xl font-semibold">{person.name}</p>
              <p className="text-light-muted mt-1.5 text-sm">{person.role}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-base relative overflow-hidden py-16 lg:py-24">
        <div
          className="field-grid pointer-events-none absolute inset-0 opacity-50"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {data.map((person, i) => (
              <motion.div key={`${person.name}-${i}`} variants={revealItem}>
                <PersonCard person={person} />
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CtaBand
        title="Rəsmi müraciətlər"
        text="Assosiasiyanın rəhbərliyinə ünvanlanan müraciətlər üçün əlaqə formasından istifadə edin."
        secondary={{ label: 'İcraiyyə Komitəsi', href: '/icraiyye-komitesi' }}
      />
    </>
  )
}
