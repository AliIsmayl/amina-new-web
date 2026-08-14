import { Link } from 'react-router-dom'
import { Facebook, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react'
import Logo from './Logo'
import Reveal from './ui/Reveal'
import { footer, site } from '../data'

const SOCIALS = [
  { key: 'facebook', icon: Facebook, label: 'Facebook' },
  { key: 'instagram', icon: Instagram, label: 'Instagram' },
  { key: 'youtube', icon: Youtube, label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer className="border-line-subtle bg-section relative overflow-hidden border-t">
      <div className="field-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="gold-glow pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          {/* Brend */}
          <Reveal>
            <Link to="/" className="group inline-flex items-center gap-3">
              <Logo className="size-12 transition-transform duration-300 group-hover:scale-105" />
              <span className="leading-tight">
                <span className="text-fg block text-lg font-bold tracking-[0.14em]">
                  {site.short}
                </span>
                <span className="text-fg-muted block text-[11px]">{site.name}</span>
              </span>
            </Link>
            <p className="text-fg-muted mt-6 max-w-md text-sm leading-relaxed">
              {footer.description}
            </p>

            <div className="mt-8">
              <h3 className="text-fg text-xs font-semibold tracking-[0.2em] uppercase">
                {footer.socialTitle}
              </h3>
              <div className="mt-4 flex gap-3">
                {SOCIALS.map(({ key, icon: Icon, label }) => (
                  <a
                    key={key}
                    href={site.social[key]}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={label}
                    className="rounded-soft border-line-subtle text-fg-muted hover:border-gold hover:text-accent-text grid size-10 place-items-center border transition-colors"
                  >
                    <Icon className="size-4" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Menyular */}
          <div className="grid gap-10 sm:grid-cols-3">
            {footer.columns.map((col, i) => (
              <Reveal key={col.title} delay={0.06 * i}>
                <h3 className="text-fg text-xs font-semibold tracking-[0.2em] uppercase">
                  {col.title}
                </h3>
                <span className="bg-line-strong mt-3 block h-px w-8" aria-hidden="true" />
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        to={link.href}
                        className="text-fg-muted hover:text-accent-text text-sm transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Əlaqə sətri */}
        <Reveal delay={0.1} className="border-line-subtle mt-14 grid gap-5 border-t pt-8 sm:grid-cols-3">
          <a
            href={`mailto:${site.email}`}
            className="text-fg-muted hover:text-accent-text flex items-center gap-3 text-sm transition-colors"
          >
            <Mail className="text-gold size-4 shrink-0" aria-hidden="true" />
            {site.email}
          </a>
          <a
            href={`tel:${site.phone.replace(/\s/g, '')}`}
            className="text-fg-muted hover:text-accent-text flex items-center gap-3 text-sm transition-colors"
          >
            <Phone className="text-gold size-4 shrink-0" aria-hidden="true" />
            {site.phone}
          </a>
          <p className="text-fg-muted flex items-center gap-3 text-sm">
            <MapPin className="text-gold size-4 shrink-0" aria-hidden="true" />
            {site.address}
          </p>
        </Reveal>

        <div className="border-line-subtle mt-8 border-t pt-6">
          <p className="text-fg-muted text-center text-xs">{footer.copyright}</p>
        </div>
      </div>
    </footer>
  )
}
