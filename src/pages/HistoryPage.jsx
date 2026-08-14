import { motion } from 'framer-motion'
import PageHero from '../components/PageHero'
import CtaBand from '../components/sections/CtaBand'
import { RevealGroup, revealItem } from '../components/ui/Reveal'
import { usePageTitle } from '../hooks/usePageTitle'
import { history } from '../data'

export default function HistoryPage() {
  usePageTitle('Tariximiz')

  return (
    <>
      <PageHero
        eyebrow={history.eyebrow}
        title={history.title}
        intro={history.intro}
        breadcrumbs={[{ label: 'Tariximiz' }]}
      />

      <section className="bg-base relative overflow-hidden py-20 lg:py-28">
        <div
          className="field-grid pointer-events-none absolute inset-0 opacity-50"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-4xl px-5 lg:px-8">
          <RevealGroup className="relative" stagger={0.1}>
            {/* Şaquli zaman xətti */}
            <span
              className="via-gold/40 absolute top-2 bottom-2 left-[7px] w-px bg-gradient-to-b from-transparent to-transparent sm:left-[11px]"
              aria-hidden="true"
            />

            {history.milestones.map((item) => (
              <motion.article
                key={item.year}
                variants={revealItem}
                className="relative pb-12 pl-8 last:pb-0 sm:pl-12"
              >
                {/* Nöqtə */}
                <span
                  className="border-gold bg-base absolute top-1.5 left-0 size-4 rounded-full border-2 sm:size-6"
                  aria-hidden="true"
                >
                  <span className="bg-gold absolute inset-1 rounded-full sm:inset-1.5" />
                </span>

                <span className="text-accent-text text-xs font-semibold tracking-[0.2em] uppercase">
                  {item.year}
                </span>
                <h2 className="text-fg mt-2.5 text-xl font-semibold text-balance sm:text-2xl">
                  {item.title}
                </h2>
                <p className="text-fg-muted mt-3 leading-relaxed text-pretty">{item.text}</p>
              </motion.article>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CtaBand
        title="İrsimizi birlikdə yaşadaq"
        text="Milli idman növlərinin inkişafına dəstək olmaq üçün bizimlə əlaqə saxlayın."
      />
    </>
  )
}
