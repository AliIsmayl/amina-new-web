import { motion } from 'framer-motion'
import {
  BadgeCheck,
  Globe,
  GraduationCap,
  Handshake,
  ScrollText,
  Target,
  Trophy,
  Users,
} from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import { RevealGroup, revealItem } from '../ui/Reveal'
import SpotCard from '../ui/SpotCard'
import { duties } from '../../data'

// Məzmun faylı yalnız ikonun adını saxlayır — burada komponentə çevrilir.
const ICONS = {
  Target,
  Trophy,
  ScrollText,
  BadgeCheck,
  Users,
  Globe,
  Handshake,
  GraduationCap,
}

export default function Duties() {
  return (
    <section className="bg-light relative overflow-hidden py-20 lg:py-28">
      <div
        className="field-grid-light pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          number={duties.number}
          eyebrow={duties.eyebrow}
          title={duties.title}
          tone="light"
          align="center"
        />

        <RevealGroup className="mt-14 grid gap-px sm:grid-cols-2 lg:grid-cols-4">
          {duties.items.map((item) => {
            const Icon = ICONS[item.icon] ?? Target
            return (
              <motion.div key={item.number} variants={revealItem}>
                <SpotCard className="border-light-line rounded-card hover:border-gold/50 h-full border p-6 transition-colors">
                  <div className="relative z-10">
                    <div className="flex items-center justify-between">
                      <span className="border-gold/40 grid size-11 place-items-center rounded-full border">
                        <Icon className="text-gold-deep size-5" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <span className="text-light-muted font-mono text-xs tracking-[0.2em]">
                        {item.number}
                      </span>
                    </div>
                    <p className="text-light-fg mt-5 text-sm leading-relaxed">{item.text}</p>
                  </div>
                </SpotCard>
              </motion.div>
            )
          })}
        </RevealGroup>
      </div>
    </section>
  )
}
