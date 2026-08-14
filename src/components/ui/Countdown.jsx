import { useEffect, useState } from 'react'
import { timeLeft } from '../../lib/format'

const UNITS = [
  ['days', 'Gün'],
  ['hours', 'Saat'],
  ['minutes', 'Dəq'],
  ['seconds', 'San'],
]

/** Tədbirə qalan vaxtın geri sayımı. */
export default function Countdown({ target, tone = 'base' }) {
  const [left, setLeft] = useState(() => timeLeft(target))

  useEffect(() => {
    setLeft(timeLeft(target))
    const id = setInterval(() => setLeft(timeLeft(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  const box =
    tone === 'light'
      ? 'border-light-line text-light-fg'
      : 'border-line-subtle bg-card/60 text-fg'
  const label = tone === 'light' ? 'text-light-muted' : 'text-fg-muted'

  if (left.done) {
    return (
      <p className="text-accent-text inline-flex items-center gap-2 text-sm font-semibold">
        <span className="relative flex size-2">
          <span className="bg-gold live-ping absolute inline-flex size-full rounded-full" />
          <span className="bg-gold relative inline-flex size-2 rounded-full" />
        </span>
        Tədbir başlayıb
      </p>
    )
  }

  return (
    <div className="flex gap-2.5" role="timer" aria-label="Tədbirə qalan vaxt">
      {UNITS.map(([key, name]) => (
        <div
          key={key}
          className={`rounded-soft min-w-16 border px-3 py-2.5 text-center backdrop-blur-sm ${box}`}
        >
          <div className="text-2xl leading-none font-bold tabular-nums">
            {String(left[key]).padStart(2, '0')}
          </div>
          <div className={`mt-1.5 text-[10px] font-medium tracking-[0.14em] uppercase ${label}`}>
            {name}
          </div>
        </div>
      ))}
    </div>
  )
}
