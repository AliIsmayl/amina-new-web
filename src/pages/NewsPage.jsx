import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import PageHero from '../components/PageHero'
import CtaBand from '../components/sections/CtaBand'
import NewsCard from '../components/ui/NewsCard'
import FilterBar from '../components/ui/FilterBar'
import { RevealGroup, revealItem } from '../components/ui/Reveal'
import { usePageTitle } from '../hooks/usePageTitle'
import { useResource } from '../hooks/useResource'
import { news } from '../data'
import { sortByDate } from '../lib/format'

export default function NewsPage() {
  usePageTitle('Xəbərlər')
  const { data } = useResource('news')
  const [category, setCategory] = useState('all')

  const categories = useMemo(() => [...new Set(data.map((n) => n.category))], [data])

  const visible = useMemo(() => {
    const list = category === 'all' ? data : data.filter((n) => n.category === category)
    return sortByDate(list.map((n) => ({ ...n, start: n.date })), 'desc')
  }, [data, category])

  return (
    <>
      <PageHero
        eyebrow={news.eyebrow}
        title="Assosiasiyanın xəbərləri"
        intro="Yarış nəticələri, elanlar və assosiasiyanın fəaliyyəti barədə son məlumatlar."
        breadcrumbs={[{ label: 'Xəbərlər' }]}
      >
        <FilterBar
          label="Kateqoriya"
          value={category}
          onChange={setCategory}
          options={[
            { value: 'all', label: 'Hamısı', count: data.length },
            ...categories.map((c) => ({
              value: c,
              label: c,
              count: data.filter((n) => n.category === c).length,
            })),
          ]}
        />
      </PageHero>

      <section className="bg-base relative overflow-hidden py-16 lg:py-20">
        <div
          className="field-grid pointer-events-none absolute inset-0 opacity-50"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          {visible.length === 0 ? (
            <p className="text-fg-muted py-16 text-center text-sm">Bu kateqoriyada xəbər yoxdur.</p>
          ) : (
            <RevealGroup key={category} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((item) => (
                <motion.div key={item.slug} variants={revealItem}>
                  <NewsCard item={item} />
                </motion.div>
              ))}
            </RevealGroup>
          )}
        </div>
      </section>

      <CtaBand secondary={{ label: 'Qalereya', href: '/qalereya' }} />
    </>
  )
}
