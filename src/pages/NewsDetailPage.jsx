import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Newspaper } from 'lucide-react'
import PageHero from '../components/PageHero'
import CtaBand from '../components/sections/CtaBand'
import NotFoundPage from './NotFoundPage'
import Poster from '../components/ui/Poster'
import NewsCard from '../components/ui/NewsCard'
import Reveal, { RevealGroup, revealItem } from '../components/ui/Reveal'
import { usePageTitle } from '../hooks/usePageTitle'
import { news } from '../data'
import { formatDate, sortByDate } from '../lib/format'

export default function NewsDetailPage() {
  const { slug } = useParams()
  const item = news.items.find((n) => n.slug === slug)

  usePageTitle(item?.title ?? 'Xəbər')

  if (!item) return <NotFoundPage />

  const related = sortByDate(
    news.items.filter((n) => n.slug !== slug).map((n) => ({ ...n, start: n.date })),
    'desc',
  ).slice(0, 3)

  return (
    <>
      <PageHero
        eyebrow={item.category}
        title={item.title}
        breadcrumbs={[{ label: 'Xəbərlər', href: '/xeberler' }, { label: item.category }]}
      >
        <time dateTime={item.date} className="text-fg-muted text-sm">
          {formatDate(item.date)}
        </time>
      </PageHero>

      <article className="bg-base relative overflow-hidden py-16 lg:py-20">
        <div
          className="field-grid pointer-events-none absolute inset-0 opacity-50"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-3xl px-5 lg:px-8">
          <Reveal className="group rounded-card border-line-subtle relative aspect-[16/9] overflow-hidden border">
            <Poster
              src={item.cover}
              alt={item.title}
              seed={item.slug}
              icon={Newspaper}
              label={item.category}
            />
          </Reveal>

          <div className="mt-10 space-y-5">
            {item.body.map((paragraph, i) => (
              <Reveal
                key={i}
                delay={0.05 * i}
                as="p"
                className="text-fg-muted text-base leading-[1.85] text-pretty"
              >
                {paragraph}
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2} className="border-line-subtle mt-12 border-t pt-8">
            <Link
              to="/xeberler"
              className="text-accent-text link-underline inline-flex items-center gap-2 text-sm font-semibold"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Bütün xəbərlər
            </Link>
          </Reveal>
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-section relative overflow-hidden py-16 lg:py-20">
          <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
            <Reveal>
              <h2 className="text-fg text-2xl font-semibold">Digər xəbərlər</h2>
            </Reveal>
            <RevealGroup className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((n) => (
                <motion.div key={n.slug} variants={revealItem}>
                  <NewsCard item={n} />
                </motion.div>
              ))}
            </RevealGroup>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  )
}
