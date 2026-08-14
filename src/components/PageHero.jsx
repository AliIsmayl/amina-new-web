import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import Reveal from './ui/Reveal'

/**
 * Daxili səhifələrin başlıq bloku: naviqasiya izi + başlıq + izah.
 */
export default function PageHero({ eyebrow, title, intro, breadcrumbs = [], children }) {
  return (
    <section className="border-line-subtle bg-section relative overflow-hidden border-b">
      <div className="field-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="navy-glow pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 pt-32 pb-16 lg:px-8 lg:pt-40 lg:pb-20">
        {breadcrumbs.length > 0 && (
          <Reveal>
            <nav aria-label="Naviqasiya izi">
              <ol className="text-fg-muted flex flex-wrap items-center gap-1.5 text-xs">
                <li>
                  <Link to="/" className="hover:text-accent-text transition-colors">
                    Ana səhifə
                  </Link>
                </li>
                {breadcrumbs.map((crumb, i) => (
                  <li key={crumb.label} className="flex items-center gap-1.5">
                    <ChevronRight className="size-3 opacity-50" aria-hidden="true" />
                    {crumb.href && i < breadcrumbs.length - 1 ? (
                      <Link to={crumb.href} className="hover:text-accent-text transition-colors">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className="text-accent-text">{crumb.label}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          </Reveal>
        )}

        <Reveal delay={0.06} className="mt-6 flex items-center gap-3">
          <span className="bg-line-strong h-px w-8" aria-hidden="true" />
          <span className="text-accent-text text-xs font-semibold tracking-[0.24em] uppercase">
            {eyebrow}
          </span>
        </Reveal>

        <Reveal delay={0.12}>
          <h1 className="text-fg mt-4 max-w-4xl text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {title}
          </h1>
        </Reveal>

        {intro && (
          <Reveal delay={0.18}>
            <p className="text-fg-muted mt-6 max-w-2xl text-base leading-relaxed text-pretty sm:text-lg">
              {intro}
            </p>
          </Reveal>
        )}

        {children && (
          <Reveal delay={0.24} className="mt-8">
            {children}
          </Reveal>
        )}
      </div>
    </section>
  )
}
