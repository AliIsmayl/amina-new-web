import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, CalendarDays, MapPin, MoveDown } from 'lucide-react'
import Button from '../ui/Button'
import Counter from '../ui/Counter'
import Countdown from '../ui/Countdown'
import Marquee from '../ui/Marquee'
import Poster from '../ui/Poster'
import { events, hero, sports } from '../../data'
import { formatRange, nextEvent } from '../../lib/format'

export default function Hero() {
  const reduced = useReducedMotion()
  const featured = nextEvent(events.items)

  const lineVariants = {
    hidden: { opacity: 0, y: reduced ? 0 : 40 },
    show: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.15 + i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    }),
  }

  return (
    <section className="relative isolate overflow-hidden">
      {/* Fon */}
      <div className="absolute inset-0 -z-20">
        <Poster
          src="/images/hero.jpg"
          alt=""
          seed="amina-hero"
          imgClassName="kenburns"
          className="kenburns"
          showGlyph={false}
        />
      </div>
      <div className="hero-scrim absolute inset-0 -z-10" aria-hidden="true" />
      <div className="field-grid absolute inset-0 -z-10 opacity-70" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-5 pt-36 pb-20 lg:px-8 lg:pt-44 lg:pb-24">
        <div className="grid items-end gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Sol tərəf — başlıq */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: reduced ? 0 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="flex items-center gap-3"
            >
              <span className="bg-gold h-px w-10" aria-hidden="true" />
              <span className="text-accent-text text-[11px] font-semibold tracking-[0.22em] uppercase sm:text-xs">
                {hero.eyebrow}
              </span>
            </motion.div>

            <h1 className="mt-7 text-4xl leading-[1.04] font-bold tracking-tight sm:text-5xl lg:text-7xl">
              {hero.titleLines.map((line, i) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    custom={i}
                    variants={lineVariants}
                    initial="hidden"
                    animate="show"
                    className={`block ${i === 1 ? 'gold-text' : 'text-fg'}`}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: reduced ? 0 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="text-fg-muted mt-7 max-w-xl text-base leading-relaxed text-pretty sm:text-lg"
            >
              {hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: reduced ? 0 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.7 }}
              className="mt-9 flex flex-wrap gap-3"
            >
              <Button to={hero.primaryCta.href} size="lg" icon={ArrowRight}>
                {hero.primaryCta.label}
              </Button>
              <Button to={hero.secondaryCta.href} variant="outline" size="lg">
                {hero.secondaryCta.label}
              </Button>
            </motion.div>

            {/* Statistika */}
            <motion.dl
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.7 }}
              className="border-line-subtle mt-12 grid max-w-lg grid-cols-3 gap-6 border-t pt-8"
            >
              {hero.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="text-accent-text text-3xl font-bold sm:text-4xl">
                      <Counter to={stat.value} raw={stat.raw} suffix={stat.suffix} />
                    </span>
                    <span className="text-fg-muted mt-1.5 block text-xs leading-snug">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Sağ tərəf — yaxın tədbir kartı */}
          {featured && (
            <motion.aside
              initial={{ opacity: 0, y: reduced ? 0 : 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="border-line rounded-card bg-card/70 relative overflow-hidden border p-6 backdrop-blur-xl sm:p-7"
            >
              <div className="gold-glow pointer-events-none absolute inset-0" aria-hidden="true" />

              <div className="relative">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex size-2">
                    <span className="bg-gold live-ping absolute inline-flex size-full rounded-full" />
                    <span className="bg-gold relative inline-flex size-2 rounded-full" />
                  </span>
                  <span className="text-accent-text text-[11px] font-semibold tracking-[0.2em] uppercase">
                    Yaxın tədbir
                  </span>
                </div>

                <h2 className="text-fg mt-4 text-xl leading-snug font-semibold text-balance">
                  {featured.title}
                </h2>

                <dl className="text-fg-muted mt-5 space-y-2.5 text-sm">
                  <div className="flex items-start gap-2.5">
                    <CalendarDays className="text-gold mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    <dd>{formatRange(featured.start, featured.end)}</dd>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="text-gold mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    <dd>
                      {featured.venue}, {featured.city}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6">
                  <Countdown target={featured.start} />
                </div>

                <Link
                  to="/teqvim"
                  className="text-accent-text link-underline mt-7 inline-flex items-center gap-2 text-sm font-semibold"
                >
                  Təqvimə bax
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </motion.aside>
          )}
        </div>
      </div>

      {/* Sürüşən idman növləri lenti */}
      <div className="border-line-subtle bg-section/60 relative border-y py-4 backdrop-blur-sm">
        <Marquee items={sports.items.map((s) => s.name)} duration={42} />
      </div>

      {/* Aşağı sürüşmə işarəsi */}
      {!reduced && (
        <motion.a
          href="#haqqimizda"
          aria-label="Aşağı sürüşdür"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{
            opacity: { delay: 1.2, duration: 0.6 },
            y: { delay: 1.2, duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="text-fg-muted hover:text-accent-text absolute bottom-24 left-1/2 hidden -translate-x-1/2 transition-colors lg:block"
        >
          <MoveDown className="size-5" />
        </motion.a>
      )}
    </section>
  )
}
