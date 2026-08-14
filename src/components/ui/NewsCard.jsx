import { Link } from 'react-router-dom'
import { ArrowUpRight, Newspaper } from 'lucide-react'
import Poster from './Poster'
import Tag from './Tag'
import SpotCard from './SpotCard'
import { formatDate } from '../../lib/format'

/** Xəbər kartı — ana səhifə və xəbərlər siyahısında istifadə olunur. */
export default function NewsCard({ item, className = '' }) {
  return (
    <SpotCard
      as={Link}
      to={`/xeberler/${item.slug}`}
      className={`group border-line-subtle rounded-card bg-card hover:border-gold/50 flex h-full flex-col overflow-hidden border transition-colors ${className}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Poster
          src={item.cover}
          alt={item.title}
          seed={item.slug}
          icon={Newspaper}
          label={item.category}
        />
        <div
          className="from-card absolute inset-0 bg-gradient-to-t via-transparent to-transparent"
          aria-hidden="true"
        />
        <span className="absolute top-4 left-4">
          <Tag>{item.category}</Tag>
        </span>
      </div>

      <div className="relative z-10 flex flex-1 flex-col p-5">
        <time dateTime={item.date} className="text-fg-muted text-xs">
          {formatDate(item.date)}
        </time>
        <h3 className="text-fg group-hover:text-accent-text mt-2.5 text-base leading-snug font-semibold text-balance transition-colors">
          {item.title}
        </h3>
        <p className="text-fg-muted mt-3 line-clamp-3 flex-1 text-sm leading-relaxed">
          {item.excerpt}
        </p>
        <span className="text-accent-text mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.1em] uppercase">
          Daha ətraflı
          <ArrowUpRight
            className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </SpotCard>
  )
}
