import Reveal from './Reveal'

/**
 * Bölmə başlığı: nömrə + eyebrow + başlıq + izah.
 * `tone="light"` kontrast panelin üzərində istifadə olunur.
 */
export default function SectionHeading({
  number,
  eyebrow,
  title,
  intro,
  align = 'left',
  tone = 'base',
  className = '',
}) {
  const centered = align === 'center'
  const muted = tone === 'light' ? 'text-light-muted' : 'text-fg-muted'
  const fg = tone === 'light' ? 'text-light-fg' : 'text-fg'
  const line = tone === 'light' ? 'bg-light-line' : 'bg-line-strong'

  return (
    <div className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      <Reveal className={`flex items-center gap-3 ${centered ? 'justify-center' : ''}`}>
        {number && (
          <span className="text-accent-text font-mono text-xs tracking-[0.3em]">{number}</span>
        )}
        <span className={`h-px w-8 ${line}`} aria-hidden="true" />
        <span className={`text-xs font-semibold tracking-[0.24em] uppercase ${muted}`}>
          {eyebrow}
        </span>
      </Reveal>

      <Reveal delay={0.08}>
        <h2
          className={`mt-5 text-3xl leading-[1.12] font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] ${fg}`}
        >
          {title}
        </h2>
      </Reveal>

      {intro && (
        <Reveal delay={0.16}>
          <p className={`mt-5 text-base leading-relaxed text-pretty sm:text-lg ${muted}`}>{intro}</p>
        </Reveal>
      )}
    </div>
  )
}
