import { motion } from 'framer-motion'
import { Medal } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import { RevealGroup, revealItem } from '../ui/Reveal'
import Counter from '../ui/Counter'
import Button from '../ui/Button'
import { awards } from '../../data'

const MEDAL_META = [
  { key: 'gold', label: 'Qızıl medal', color: 'var(--color-chart-gold)' },
  { key: 'silver', label: 'Gümüş medal', color: 'var(--color-chart-silver)' },
  { key: 'bronze', label: 'Bürünc medal', color: 'var(--color-chart-bronze)' },
]

/**
 * `showHeading={false}` — mükafatlar səhifəsində istifadə olunur:
 * başlıq artıq PageHero-da var, təkrarlanmasın.
 */
export default function AwardsSection({ showCta = true, showHeading = true }) {
  return (
    <section id="mukafatlar" className="bg-section relative overflow-hidden py-20 lg:py-28">
      <div className="gold-glow pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        {showHeading && (
          <SectionHeading
            number={awards.number}
            eyebrow={awards.eyebrow}
            title={awards.title}
            intro={awards.intro}
            align="center"
          />
        )}

        {/* Cəmi medallar */}
        <RevealGroup className={`grid gap-5 sm:grid-cols-3 ${showHeading ? 'mt-14' : ''}`}>
          {MEDAL_META.map((meta) => (
            <motion.div
              key={meta.key}
              variants={revealItem}
              className="border-line-subtle rounded-card bg-card/60 flex items-center gap-5 border p-6"
            >
              <span
                className="grid size-14 shrink-0 place-items-center rounded-full"
                style={{ background: `color-mix(in oklab, ${meta.color} 18%, transparent)` }}
              >
                <Medal className="size-7" style={{ color: meta.color }} aria-hidden="true" />
              </span>
              <div>
                <span className="text-fg block text-4xl leading-none font-bold">
                  <Counter to={awards.totals[meta.key]} />
                </span>
                <span className="text-fg-muted mt-2 block text-xs font-medium tracking-[0.12em] uppercase">
                  {meta.label}
                </span>
              </div>
            </motion.div>
          ))}
        </RevealGroup>

        {/* Seçilmiş nailiyyətlər */}
        <RevealGroup className="mt-8 grid gap-5 lg:grid-cols-3">
          {awards.highlights.map((item, i) => {
            const meta = MEDAL_META.find((m) => m.key === item.medal) ?? MEDAL_META[0]
            return (
              <motion.article
                key={`${item.event}-${i}`}
                variants={revealItem}
                className="border-line-subtle rounded-card bg-card/60 hover:border-gold/40 border p-6 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <Medal className="size-4" style={{ color: meta.color }} aria-hidden="true" />
                  <span className="text-fg-muted text-[11px] font-semibold tracking-[0.14em] uppercase">
                    {meta.label} · {item.year}
                  </span>
                </div>
                <h3 className="text-fg mt-4 text-base leading-snug font-semibold">
                  {item.athlete}
                </h3>
                <p className="text-accent-text mt-1 text-sm">{item.sport}</p>
                <p className="text-fg-muted mt-3 text-sm leading-relaxed">{item.event}</p>
                {item.note && (
                  <p className="border-line-subtle text-fg-muted mt-4 border-t pt-4 text-xs">
                    {item.note}
                  </p>
                )}
              </motion.article>
            )
          })}
        </RevealGroup>

        {showCta && (
          <div className="mt-12 flex justify-center">
            <Button to="/mukafatlar" variant="outline">
              Bütün mükafatlar
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
