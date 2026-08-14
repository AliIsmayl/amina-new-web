import { motion } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'
import { RevealGroup, revealItem } from '../ui/Reveal'
import { partners } from '../../data'

export default function Partners() {
  return (
    <section className="bg-section relative overflow-hidden py-16 lg:py-20">
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow={partners.eyebrow} title={partners.title} align="center" />

        <RevealGroup className="mt-12 grid gap-px sm:grid-cols-2 lg:grid-cols-4">
          {partners.items.map((item) => (
            <motion.div
              key={item.name}
              variants={revealItem}
              className="border-line-subtle rounded-card bg-card/40 hover:border-gold/40 group flex h-full flex-col items-center justify-center border p-8 text-center transition-colors"
            >
              <span className="text-fg group-hover:text-accent-text text-base font-semibold text-balance transition-colors">
                {item.name}
              </span>
              {item.note && (
                <span className="text-fg-muted mt-2 text-xs tracking-[0.08em] uppercase">
                  {item.note}
                </span>
              )}
            </motion.div>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
