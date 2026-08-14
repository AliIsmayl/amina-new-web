import { motion } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'
import { RevealGroup, revealItem } from '../ui/Reveal'
import NewsCard from '../ui/NewsCard'
import Button from '../ui/Button'
import { news } from '../../data'
import { sortByDate } from '../../lib/format'

export default function NewsSection({ limit = 3 }) {
  const items = sortByDate(news.items, 'desc').slice(0, limit)

  return (
    <section id="xeberler" className="bg-base relative overflow-hidden py-20 lg:py-28">
      <div className="field-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading number={news.number} eyebrow={news.eyebrow} title={news.title} />
          <Button to="/xeberler" variant="outline" className="hidden sm:inline-flex">
            {news.allLabel}
          </Button>
        </div>

        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <motion.div key={item.slug} variants={revealItem}>
              <NewsCard item={item} />
            </motion.div>
          ))}
        </RevealGroup>

        <div className="mt-10 flex justify-center sm:hidden">
          <Button to="/xeberler" variant="outline">
            {news.allLabel}
          </Button>
        </div>
      </div>
    </section>
  )
}
