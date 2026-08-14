import { motion } from 'framer-motion'
import PageHero from '../components/PageHero'
import CtaBand from '../components/sections/CtaBand'
import PersonCard from '../components/ui/PersonCard'
import { RevealGroup, revealItem } from '../components/ui/Reveal'
import { usePageTitle } from '../hooks/usePageTitle'
import { useResource } from '../hooks/useResource'
import { committee } from '../data'

export default function CommitteePage() {
  usePageTitle('İcraiyyə Komitəsi')
  const { data } = useResource('committee')

  return (
    <>
      <PageHero
        eyebrow={committee.eyebrow}
        title={committee.title}
        intro={committee.intro}
        breadcrumbs={[
          { label: 'Assosiasiya', href: '/haqqimizda' },
          { label: 'İcraiyyə Komitəsi' },
        ]}
      />

      <section className="bg-base relative overflow-hidden py-16 lg:py-24">
        <div
          className="field-grid pointer-events-none absolute inset-0 opacity-50"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((person, i) => (
              <motion.div key={`${person.name}-${i}`} variants={revealItem}>
                <PersonCard person={person} variant="row" />
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CtaBand secondary={{ label: 'Rəhbərlik', href: '/rehberlik' }} />
    </>
  )
}
